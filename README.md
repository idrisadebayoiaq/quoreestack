# QuoreeStack 3D Portfolio — production

Next.js 15 port of the 16-page 3D preview. Deployed to quoreestack.online via Vercel from main (approved by Dreamtide 2026-12-17). Rollback: previous main 4a1afb2f66c13e1c02cd8daae9b4eb07780ab221.

## Run
```bash
cp .env.example .env.local   # publishable key already filled (public); never add service_role to client env
npm install
npm run dev
npm run build   # verified 2026-12-17, 27 static pages, First Load JS ~109 kB
```

## Routes
/ /projects /projects/[slug] (pinned slide-right gallery) /services /about /reviews
/pricing (+budget) /start (brief) /contact /faq /blog /apps (CampusOS) /stack
/privacy /terms /login (honest phase-2 placeholder) /sitemap.xml /robots.txt

## Data
Supabase Myportfolio (org PORTFOLIO) https://aztmrbygerrqkragsncz.supabase.co
- Published projects (6) + testimonials (2 published) fetched server-side via
  publishable key, merged over curated fallback in src/lib/data.ts so count
  never drops. Draft testimonials never shown (status filter).
- site_settings has no status column; not wired yet (keys: hero, about, social,
  stats, engagement_terms, packages, contact, availability).
- Brief form wired 2026-12-17 night: name + reply email (required by schema),
  insert into contact_submissions, mailto fallback if insert is blocked so no
  lead is lost. Build verified. Still needs one real test submit on the preview
  deploy to confirm the RLS insert policy allows anon inserts.
- Auth/portal/messages/admin: keep existing repo implementations, integrate on
  same Supabase project in phase 2; not faked here.

## Deploy checklist (Vercel, after approval)
1. Push to a branch / new repo, import to Vercel as preview first.
2. Env: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
   NEXT_PUBLIC_SITE_URL. Service role only server-side if admin needs it.
3. Check Supabase health (was Unhealthy, no backups) + export backup.
4. Brief insert is wired (mailto fallback included); send one test brief on
   preview to confirm RLS allows it, then delete the test row.
5. Carry final privacy/terms legal text; confirm pricing $75/$180/$350+.
6. Preview URL check mobile + project detail scroll; then domain switch
   quoreestack.online, keep old deployment for rollback.
