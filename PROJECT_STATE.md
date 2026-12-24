# PROJECT_STATE — Malik Faisal Plywood Website

_Last updated: 2026-12-24. The redesign plan is in docs/diagnosis.md, the film brief in docs/hero-video.md, design options in docs/design-options.md and test results in docs/results.md._

## Current phase
**Phases 1–13 built and checked locally.** The site can't go live until two outside dependencies are in place:
1. **Business facts from the owner.** Anything unconfirmed is hidden, or reads "Ask for current availability".
2. **A Supabase project.** Until it's connected, the site shows six categories without products, the quotation form hands over to WhatsApp, and the admin login shows setup instructions.

## Scope (this phase)
- Pages: **Home, Products** (overview → category → product detail), **About, Contact**.
- Built: Send Inquiry form (writes to `inquiries`, shown in admin), floating WhatsApp button (hidden until the number is set), admin CMS for products, categories, inquiries and testimonials.
- Deferred, not built or linked: Gallery, Downloads/PDF spec sheets, Blog, Dealer Locator, payments, cart, checkout, invoicing.

## Confirmed facts
- Business name: **Malik Faisal Plywood and Hardware Store** (owner, 2026-12-23).
- It both manufactures and supplies (owner, 2026-12-23).
- WhatsApp: 0313 5577597 (owner, 2026-12-23).
- Address: Shop 1, Block 94, I&T Centre, G-9/1, Islamabad (owner, 2026-12-23).

## Published but not yet confirmed by the owner
- The six product categories.
- The 12 board types in `lib/starter-products.ts`, their common thicknesses and uses. Each page says they are common market sizes, not stock. They are replaced by the admin panel list as soon as Supabase is connected, so enter the real products there first.
- The four points under "What you can expect from us" (`home.whyChooseUs` in `lib/content.ts`). They are based on facts the owner gave, but the owner has not approved the wording.

## Awaiting confirmation from the business owner
Where each item goes once confirmed:

| # | Item | Where to put it | Status |
|---|------|-----------------|--------|
| 1 | Logo | `components/site/logo.tsx`, source files in `docs/logo/` (an M made of three ply layers, designed 2026-12-23) | Live on the site; owner to confirm, or send an existing logo |
| 2 | Brand colours/fonts | `app/globals.css` `@theme`, `app/layout.tsx` | Done: Option B, dark walnut |
| 3 | Phone | `lib/site.ts` → `phone` | Pending |
| 4 | WhatsApp number (digits, international) | `lib/site.ts` → `whatsapp` (turns on the floating button and WhatsApp CTAs) | Done |
| 5 | Inquiry email | `lib/site.ts` → `email` | Skipped for now |
| 5b | Real email and social links (Facebook, Instagram, LinkedIn). A dummy `info@example.com` and unlinked icons are showing | `lib/site.ts` → `email`, `social` | Pending |
| 5c | Read and approve the privacy and terms pages; give delivery, return and payment rules if they should be stated. Update the privacy page if a database, email or analytics is added | `app/(site)/privacy`, `app/(site)/terms` | Pending |
| 6 | Address, map embed/link, hours | `lib/site.ts` → `address`, `mapEmbedUrl`, `mapLink`, `hours` | Address and map are live. Hours pending. Google lists "Shop 1-3, Plot 95, Street 31", the site says "Shop 1, Block 94": owner to confirm which is right |
| 7 | Real product categories | Admin → Categories (the seeded categories are provisional) | Pending |
| 8 | Per-product grades, thicknesses, sizes, core/face, glue type, finishes, applications | Admin → Products | Pending |
| 9 | Veneer species actually supplied | Admin → Products | Pending |
| 10 | Certifications (real only) | `lib/content.ts` → `about.certifications` (section hidden while empty) | Pending |
| 11 | Company story / founding facts | `lib/content.ts` → `about.story`, `about.facts` | Pending |
| 12 | Vision, Mission, Values | `lib/content.ts` → `about.vision`, `about.mission`, `about.values` | Pending |
| 13 | "Why choose us" differentiators | `lib/content.ts` → `home.whyChooseUs` | Draft live, wording to approve |
| 14 | Testimonials with permission | Admin → Testimonials (section hidden while none are published) | Pending |
| 15 | Real product/factory photos | Admin → Products → Images (illustrative textures are shown until then) | Pending |
| 16 | Inquiry email notifications wanted? | Not built (see "Unresolved") | Pending |
| 17 | Domain; Supabase/Vercel/GitHub accounts | `.env.local` / Vercel env | Pending |
| 18 | English only, or English + Urdu? | — | Pending |
| 19 | Approval of draft copy | Hero headline/intro, the three inquiry steps, the grade guide (`lib/content.ts`), and category descriptions (general industry definitions) | Pending |

## Decisions made
- **Reference sites** (sadiqwood.com, patex.com.pk) were used only for structural patterns. No copy, claims, colours or content were taken.
- **No fabricated content.** Unknown values are `null`/empty, and the UI hides the row or section.
- **No stock photography.** Product imagery falls back to procedural SVG wood-grain textures that are labelled as illustrations. This avoids mismatched stock photos.
- **Products page structure:** an overview with a sticky category index, plus a page per category (`/products/[category]`) and per product (`/products/[category]/[product]`). This is better for SEO and stays within the four-section navigation.
- **Quotation form:** name and phone are required, plus a product or a message. The form prepares a WhatsApp message for the visitor to send, and never says it was sent. Once Supabase is connected it also stores the request. Spam: a honeypot field and a per-instance rate limit (`lib/rate-limit.ts`).
- **Admin access** = Supabase Auth sign-in **and** a row in `admin_users`. This is checked by the proxy (sign-in only, optimistic), by `requireAdmin()` in every admin page and Server Action, and by RLS in Postgres.
- **Grade guide** (MR / BWR / BWP) is general buyer education, explicitly not a claim about stocked grades.

## Design decisions
- Palette (Option B, chosen by the owner 2026-12-23): walnut `#4a2f1c` for cards, `#1c130c` for the hero, `#241810` for the header; brass `#c9984f` buttons (text variant `#80551f` on cream, `#e0b36c` on walnut); cream `#f6f0e6`; ink `#221c16`.
- Type: Fraunces (headings, variable opsz) + Inter (body), via `next/font`.
- Signature motifs: a **ply-edge** graphic (laminated plies seen from the panel edge) used as section dividers, the **three-ply eyebrow rule**, and 3D close-ups per category (`categoryImages` in `lib/content.ts`), with grain textures as the fallback.
- Header: a cream topbar (address, WhatsApp; no "manufacture and supply" line, at the owner's request), a Products dropdown, with a transparent header over the dark banner every page starts with (`components/site/page-header.tsx`). It scrolls away; a back to top button appears after the first screen.
- Icons: Lucide (`lucide-react`, free ISC licence) plus the WhatsApp mark.
- Desktop scale: the root font size is 90% on mouse-driven screens from 1024 to 1791 px wide (owner preferred the 90% browser zoom look). Use rem for all sizes so everything follows.
- Hero: Title Case headline with a gold middle line, and quick links by use along the bottom on wide screens (`home.heroTitle`, `home.heroLinks`). The "3D illustration" label was removed from product pictures at the owner's request; the Terms page carries that information.
- Wording: short, simple English for customers in Pakistan (about 10 words a sentence). Prefer everyday words: pillar, not column; damp, not humid; shuttering, not formwork; "make", not "manufacture".
- Page banner titles use Title Case with the closing words in gold (`components/site/page-header.tsx`).
- Small radii (6 to 8px), hairline borders, no glassmorphism, gradients or floating decoration.
- Each section is laid out for its content: walnut picture cards (categories), a comparison grid on a moisture-exposure scale (grade guide), a printed data-sheet table (specs), a long-form reading column (story), a facing pair on dark (vision/mission), and a step band (inquiry process).
- Motion: interim 3D hero film (`heroVideo` in `lib/content.ts`, source in `docs/hero-film/`), About page film "How plywood is made" (`components/ui/loop-video.tsx`, a general illustration, not the store's workshop), content that eases in on scroll (`components/ui/reveal.tsx`), plywood edges laid ply by ply, slow picture zoom, underline/arrow transitions. All disabled under `prefers-reduced-motion`.

## Architecture
- Next.js 16.5 App Router, TypeScript, Tailwind CSS 4, **Cache Components + Partial Prefetching** enabled.
- `app/(site)/…` holds the public pages (shared header/footer/WhatsApp). `app/admin/login` is the login page, and `app/admin/(panel)/…` holds the gated admin (`instant = false`).
- `lib/catalog.ts`: one `'use cache'` read of the whole public catalogue (tag `catalog`, `cacheLife('hours')`) feeds every page. Admin actions call `updateTag('catalog')` so changes show immediately. Testimonials use tag `testimonials`.
- `lib/supabase/public.ts`: cookie-less anon client (safe inside `use cache`). `lib/supabase/server.ts`: cookie-bound client for admin only.
- `proxy.ts` (Next 16's replacement for middleware) runs on `/admin/*` only: it refreshes the session and redirects signed-out visitors.
- Dynamic routes use `generateStaticParams`, with a `__none__` placeholder param when the DB is empty (required by Cache Components).
- `/contact?product=…` prefill is read inside `<Suspense>`, so the page shell stays static.
- Product images: Supabase Storage bucket `product-images` (public read, admin write), served through `next/image`. The Server Action body limit is raised to 8 MB.

## Database (`supabase/migrations/0001_initial_schema.sql`)
- `admin_users`, `product_categories`, `products` (specs as JSONB `[{label,value}]`, `finish_options[]`, `applications[]`, `images[]`, `status` draft/published, `is_featured`), `testimonials` (unpublished by default), `inquiries` (status new/contacted/closed; DB check requires phone or email).
- RLS on all tables. Public can read categories, published products and published testimonials, and can **insert** inquiries. Everything else is admin-only via `is_admin()`.
- `supabase/seed.sql`: provisional categories only, no products.
- Not created (deferred): dealers, blog_posts, orders, payments.

## SEO
- Per-page metadata and canonicals, title template, Open Graph (generated `opengraph-image`), `sitemap.xml` (all pages and categories), `robots.txt` (disallows `/admin`), admin `noindex`.
- JSON-LD: HardwareStore (layout), BreadcrumbList (all inner pages), CollectionPage/ItemList (category), Product (only for real data).
- Redirects: `/home`, `/index` → `/`; `/product` → `/products`; `/about-us` → `/about`; `/contact-us`, `/inquiry` → `/contact`.
- Security headers: Content-Security-Policy, nosniff, Referrer-Policy, X-Frame-Options DENY, Permissions-Policy.

## QA status (2026-12-05, production build, Supabase not connected)
- `next build` ✅, `eslint` ✅, `tsc --noEmit` ✅.
- axe-core WCAG 2 A/AA: **0 violations** on all public pages + admin login at 1440px and 390px (after raising footer label contrast).
- No horizontal overflow at 390px. The mobile menu works. No console errors.
- The inquiry form submits and correctly reports "not connected" while Supabase is absent.
- **Not yet tested (needs a Supabase project):** a real inquiry insert, admin sign-in, product CRUD, image upload, cache refresh after edits, RLS policies end-to-end.

## Unresolved / next steps
1. Create the Supabase project, run the migration and seed, set the env vars (see README), and create the first admin user.
2. Run the "not yet tested" checks above against the real project.
3. Replace placeholders as the owner confirms facts (table above), then delete or rename the provisional categories.
4. Optional, owner to decide: email notification on new inquiry (e.g. Supabase Database Webhook or a Resend call in `app/actions/inquiry.ts`), and rate limiting beyond the honeypot.
5. Deploy to Vercel. Set `NEXT_PUBLIC_SITE_URL` to the real domain.
