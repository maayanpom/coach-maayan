-- Community feed: posts, optional polls, anonymous votes, admin allowlist, image storage.
-- Run once in the Supabase SQL Editor (or with `supabase db push`). Safe to re-run.

-- ---------------------------------------------------------------------------
-- Admin allowlist
-- ---------------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "admins can see admin list" on public.admins;
create policy "admins can see admin list" on public.admins
  for select to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Posts
-- ---------------------------------------------------------------------------
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text check (title is null or char_length(title) <= 200),
  body text not null default '' check (char_length(body) <= 10000),
  image_path text,
  image_alt text check (image_alt is null or char_length(image_alt) <= 300),
  image_width integer check (image_width is null or image_width > 0),
  image_height integer check (image_height is null or image_height > 0),
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists posts_published_idx on public.posts (status, published_at desc);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists posts_touch_updated_at on public.posts;
create trigger posts_touch_updated_at
  before update on public.posts
  for each row execute function public.touch_updated_at();

alter table public.posts enable row level security;

drop policy if exists "published posts are public" on public.posts;
create policy "published posts are public" on public.posts
  for select using (status = 'published' and published_at <= now());

drop policy if exists "admins manage posts" on public.posts;
create policy "admins manage posts" on public.posts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Polls
-- ---------------------------------------------------------------------------
create table if not exists public.polls (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null unique references public.posts (id) on delete cascade,
  question text not null check (char_length(question) between 1 and 300),
  closes_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.poll_options (
  id uuid primary key default gen_random_uuid(),
  poll_id uuid not null references public.polls (id) on delete cascade,
  label text not null check (char_length(label) between 1 and 120),
  position smallint not null default 0
);

create index if not exists poll_options_poll_idx on public.poll_options (poll_id, position);

create table if not exists public.poll_votes (
  id bigint generated always as identity primary key,
  poll_id uuid not null references public.polls (id) on delete cascade,
  option_id uuid not null references public.poll_options (id) on delete cascade,
  voter_hash text not null,
  created_at timestamptz not null default now(),
  unique (poll_id, voter_hash)
);

alter table public.polls enable row level security;
alter table public.poll_options enable row level security;
alter table public.poll_votes enable row level security;

-- Polls and options are readable when their post is publicly readable (RLS on posts applies inside the subquery).
drop policy if exists "polls of visible posts are public" on public.polls;
create policy "polls of visible posts are public" on public.polls
  for select using (exists (select 1 from public.posts p where p.id = post_id));

drop policy if exists "admins manage polls" on public.polls;
create policy "admins manage polls" on public.polls
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "options of visible polls are public" on public.poll_options;
create policy "options of visible polls are public" on public.poll_options
  for select using (exists (select 1 from public.polls pl where pl.id = poll_id));

drop policy if exists "admins manage poll options" on public.poll_options;
create policy "admins manage poll options" on public.poll_options
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Votes: no public policies at all. Votes are written by the server (service role)
-- and only aggregated counts are exposed through poll_results.
drop policy if exists "admins read votes" on public.poll_votes;
create policy "admins read votes" on public.poll_votes
  for select to authenticated using (public.is_admin());

-- Aggregated, anonymous results. security_invoker = false so anyone can read counts
-- without access to individual vote rows.
create or replace view public.poll_results
with (security_invoker = false) as
  select o.poll_id, o.id as option_id, count(v.id)::int as votes
  from public.poll_options o
  left join public.poll_votes v on v.option_id = o.id
  group by o.poll_id, o.id;

revoke all on public.poll_results from anon, authenticated;
grant select on public.poll_results to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Image storage
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('post-images', 'post-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- The bucket is public for viewing, but the Storage API still needs a SELECT policy
-- for admins to update or delete objects (otherwise removals silently do nothing).
drop policy if exists "admins read post images" on storage.objects;
create policy "admins read post images" on storage.objects
  for select to authenticated using (bucket_id = 'post-images' and public.is_admin());

drop policy if exists "admins upload post images" on storage.objects;
create policy "admins upload post images" on storage.objects
  for insert to authenticated with check (bucket_id = 'post-images' and public.is_admin());

drop policy if exists "admins update post images" on storage.objects;
create policy "admins update post images" on storage.objects
  for update to authenticated using (bucket_id = 'post-images' and public.is_admin());

drop policy if exists "admins delete post images" on storage.objects;
create policy "admins delete post images" on storage.objects
  for delete to authenticated using (bucket_id = 'post-images' and public.is_admin());
