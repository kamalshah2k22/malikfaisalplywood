# Malik Faisal Plywood — website

Next.js 16 (App Router, Cache Components) · Tailwind CSS 4 · Supabase · Vercel.

Project status, decisions and the list of facts awaiting confirmation live in [PROJECT_STATE.md](PROJECT_STATE.md).

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values (optional for a preview)
npm run dev
```

Without Supabase variables the site runs in **preview mode**:
- the catalogue is a clearly labelled provisional structure
- the inquiry form explains that online inquiries aren't connected yet
- the admin panel shows setup instructions

## Connect Supabase

1. Create a Supabase project.
2. In the SQL editor, run `supabase/migrations/0001_initial_schema.sql`.
3. Optionally, run `supabase/seed.sql`. This adds provisional categories only; review and rename them.
4. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `NEXT_PUBLIC_SITE_URL` in `.env.local` and in Vercel.
5. Create the owner's login under Authentication → Users. Then grant admin rights; signing in alone is not enough:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'owner@example.com';
   ```

6. Sign in at `/admin`.

## Where content lives

| Content | Edited in |
|---|---|
| Products, categories, testimonials, inquiries | Admin panel (`/admin`) → Supabase |
| Phone, WhatsApp, email, address, map, hours | `lib/site.ts` |
| Home/About copy, values, certifications | `lib/content.ts` |
| Logo | `components/site/logo.tsx` |
| Colours & fonts | `app/globals.css` (`@theme`), `app/layout.tsx` |

Leave any value that the business has not confirmed as `null`/empty. The site shows a "To be confirmed" marker, or hides the section, rather than display invented details.

## Scripts

- `npm run dev`: development server
- `npm run build`: production build
- `npm run lint`: ESLint
