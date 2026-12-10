# מעיין פאר — Maayan Peer website

Hebrew (RTL) website for Maayan Peer, a healthy lifestyle coach: personal coaching, a free WhatsApp community, recipes and tips, and transparently disclosed product recommendations.

**Stack:** Next.js 16 (App Router, fully static), React 19, TypeScript, Tailwind CSS v4, shadcn-style components on Radix primitives, Lucide icons. Fonts: Assistant (body) and Frank Ruhl Libre (headings), self-hosted via `next/font`.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # production build (also type-checks)
npm start          # serve the production build
```

Copy `.env.example` to `.env.local` and fill in values as they become available.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical links, sitemap, robots and Open Graph. |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Endpoint that receives the inquiry form as JSON `POST` and returns 2xx. Currently `https://formsubmit.co/ajax/maayanpom@gmail.com`; the first submission sends Maayan a one-time activation email, and until she confirms it the form reports that the message was not sent. |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project for the community feed. These are public by design, because row-level security protects the data. |
| `SUPABASE_SERVICE_ROLE_KEY` | **Secret.** Server-only; used just to record poll votes. Never expose it or commit it. |
| `VOTE_HASH_SECRET` | **Secret.** Any long random string; only an HMAC of each voter's anonymous ID is stored. |

`NEXT_PUBLIC_*` values are baked in at build time, so rebuild after changing them.

## Community feed & admin

`/community` is a chronological feed (newest first) of updates from the WhatsApp group: text, an optional image, and an optional poll. Maayan manages it at `/admin` without touching code. Saving or publishing a post refreshes `/community` and the homepage teaser immediately.

### One-time Supabase setup (about 10 minutes)

1. Create a free project at [supabase.com](https://supabase.com) (a nearby region, e.g. Frankfurt).
2. **SQL Editor → New query:** paste the contents of `supabase/migrations/0001_community_feed.sql` and click **Run**. This creates the tables, security rules and the `post-images` storage bucket.
3. **Authentication → Sign In / Providers:** turn **off** "Allow new users to sign up".
4. **Authentication → Users → Add user:** create Maayan's user with her email and a strong password (tick "Auto confirm").
5. **SQL Editor:** grant that user admin rights:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'MAAYAN_EMAIL_HERE';
   ```
6. **Project Settings → API:** copy the project URL, the `anon` public key and the `service_role` secret key into `.env.local`. Add the same variables, plus `VOTE_HASH_SECRET`, in Vercel → Project → Settings → Environment Variables, then redeploy.

### How it works

- **Data:** `posts`, `polls`, `poll_options`, `poll_votes` and `admins` tables. Row-level security lets anyone read published posts, lets only users listed in `admins` write, and gives no public access to individual votes. Vote counts are exposed only through the `poll_results` view.
- **Admin:** email and password sign-in (no public sign-up). The pages are `src/app/admin/*`, and the actions in `src/app/admin/actions.ts` run as the signed-in user, so the database enforces permissions as well. Images are resized in the browser (longest side 1600px, JPEG) and uploaded straight to Storage. Deleting a post or replacing its image also removes the old file.
- **Polls:** a visitor votes once per browser, using an anonymous random ID in an httpOnly cookie. Only a hashed version of that ID is stored. Results are shown after voting, or to everyone once the poll closes. This prevents casual double voting, but it isn't fraud-proof: clearing cookies allows another vote.
- **Publish date:** can be set in the past (to backfill older WhatsApp posts) or in the future (the post appears at that time, within about 5 minutes).
- **Without Supabase configured:** `/community` shows a "coming soon" state, `/admin` shows a setup notice, and the rest of the site works normally.

### Known limitations

- Post text is plain text: line breaks and links are kept, but there's no bold or italic formatting.
- If the editor is closed after uploading an image without saving, the uploaded file stays in Storage. It's harmless and can be deleted from the Supabase dashboard.
- Free Supabase projects are paused after about a week without database activity (this happened during development). `vercel.json` schedules a daily Vercel Cron call to `/api/keepalive`, which runs one small read. Set `CRON_SECRET` in Vercel so only Vercel Cron can call it. If the project is paused anyway, restore it from the Supabase dashboard; data is kept.

## Where to edit things

| What | File |
| --- | --- |
| Business details: WhatsApp links, email, discount code, retailer URL, social links, navigation | `src/config/site.ts` |
| Recipes and tips (cards, `/recipes`, detail pages, sitemap) | `src/content/articles.ts` (images in `public/images`) |
| FAQ | `src/content/faq.ts` |
| Coaching audience, challenges, process steps and principles | `src/content/coaching.ts` |
| Recommended products | `src/content/products.ts` |
| Testimonials (real ones only, with permission) | `src/content/testimonials.ts` |
| Healthy-lifestyle tools (`/tools`): step ladder, balanced plate builder, weekly habit tracker | `src/app/(site)/tools/page.tsx`, `src/components/tools/*`. The habit tracker stores progress only in the visitor's browser (`localStorage`). |
| Colours, radii, spacing utilities | `src/app/globals.css` (`:root` tokens) |
| Privacy policy / accessibility statement drafts | `src/app/(site)/privacy/page.tsx`, `src/app/(site)/accessibility/page.tsx` |

### "Not configured yet" behaviour

Empty values in `src/config/site.ts` never turn into fake links:

- **Community URL empty:** header and hero buttons scroll to the community section, which shows a "coming soon" notice instead of a dead button. The mobile floating community button is hidden.
- **WhatsApp number or email empty:** those contact options are hidden.
- **Discount code empty:** a "coming soon" notice replaces the code and copy button.
- **Retailer URL empty:** no purchase button is shown.
- **Products with `isPlaceholder: true`:** shown as neutral, labelled placeholders without links.
- **Form endpoint empty:** the form still validates, shows a notice that it isn't connected, and after a valid submit says clearly that the message was **not** sent. Success is shown only after the endpoint returns a 2xx response.

## Project structure

```
src/
  app/(site)/          public routes: / /about /coaching /recipes /recipes/[slug] /tools /community /contact /privacy /accessibility
  app/admin/           admin area: /admin /admin/login /admin/new /admin/[id]/edit
  app/                 root layout, sitemap.ts, robots.ts, not-found.tsx, icon.svg
  components/
    tools/             StepPlanner, PlateBuilder, HabitTracker
    feed/              FeedPostCard, PostBody, PollWidget, LoadOlderPosts
    admin/             PostEditor, PostRowActions, LoginForm, SetupNotice
    layout/            Header, MobileNavigation, NavLinks, Footer, FloatingCommunityButton
    sections/          Hero, About, Coaching, Community, Recipes, ProductRecommendation, Testimonial, FAQAccordion
    content/           ContentCard, ContentGrid, FilterableContentGrid
    contact/           ContactForm, ContactSection
    shared/            SectionHeading, PageIntro, CtaBand, CommunityButton, CopyCodeButton, DemoBadge, LegalPage
    ui/                button, accordion, field (shadcn-style; components.json is set up for `npx shadcn add`)
  config/site.ts       central business configuration
  content/             editable structured content
  lib/                 links, analytics, feed data access, admin session, supabase clients, cn()
  proxy.ts             refreshes the admin session (Next 16 "proxy", formerly middleware)
supabase/migrations/   database schema, security rules and storage bucket
```

## Notes

- **Images:** food photos come from Unsplash (free to use under the Unsplash License) and are stored locally in `public/images`. Maayan's own photos (`maayan-*.jpg`) were cropped, lightly colour-corrected and saved without EXIF metadata, so no camera or location data is published.
- **Hero video:** a ~21s montage of free Mixkit stock clips of balanced plates (fish, chicken, salmon and an egg with vegetables) ending on ready smoothies (Mixkit License: free for commercial use, no attribution required; credited in the footer anyway). It shows only food and hands, so nobody can mistake it for Maayan. To use her own clip:
  1. Put it in `public/videos`.
  2. Update `heroMedia` in `src/config/site.ts`.
  3. Encode it like the current one, no audio and about 10 to 25 seconds:
     ```bash
     ffmpeg -i input.mov -an -vf "scale=1280:-2,fps=24" -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart hero.mp4
     ffmpeg -i input.mov -an -vf "scale=1280:-2,fps=24" -c:v libvpx-vp9 -b:v 0 -crf 40 -row-mt 1 hero.webm
     ffmpeg -ss 3 -i input.mov -frames:v 1 -vf scale=1280:-2 -q:v 4 poster.jpg
     ```

  The video only autoplays when the visitor hasn't asked for reduced motion or data saving. Otherwise the poster is shown. It always has a pause/play button.
- **Motion:** add `data-reveal` to any element to fade it in on scroll. Add `style={{ "--reveal-delay": "120ms" }}` to stagger several elements. The `RevealOnScroll` component in `src/app/(site)/layout.tsx` handles it. Elements already on screen at load are never hidden, and everything is disabled under `prefers-reduced-motion`. Don't put `data-reveal` on an element that has its own `transition`, because the reveal overrides it. Wrap it instead. The `can-hover:` variant (defined in `globals.css`) limits hover-only effects to mouse and trackpad devices. On touch screens, content that would be revealed on hover is shown from the start.
- **Demo content:** items marked `isDemo: true` show a "תוכן לדוגמה" label. Maayan kept the two tips now in `articles.ts` and approved them, so none are marked.
- **Wording guardrails:** titles and service names that contain "תזונה" are reserved by law for licensed professionals in Israel. The copy therefore describes the service through habits, routine and balance, and avoids weight-loss promises and medical claims.
- **Analytics:** none is loaded. `src/lib/analytics.ts` pushes events (`contact_form_submitted`, `discount_code_copied`) to `window.dataLayer` if one exists. Add an analytics tool only together with a cookie-consent mechanism, and update the privacy policy.
- Cache Components is intentionally disabled in `next.config.ts`, so unknown recipe URLs return a real 404 (`dynamicParams = false`).
