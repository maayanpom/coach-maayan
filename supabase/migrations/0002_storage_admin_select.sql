-- Lets admins delete and replace post images through the Storage API.
-- The bucket is public for viewing, but Storage requires a SELECT policy before it
-- will update or remove an object; without it, removals silently delete nothing.
-- (Already included in 0001 for new installs. Safe to re-run.)
drop policy if exists "admins read post images" on storage.objects;
create policy "admins read post images" on storage.objects
  for select to authenticated using (bucket_id = 'post-images' and public.is_admin());
