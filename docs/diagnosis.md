# Diagnosis report: Malik Faisal Plywood website

Date: 23 December 2026. Site tested: https://malikfaisalplywood.vercel.app/ (live preview) and the code on branch `main`.
No code was changed for this report. Only this file and the screenshots beside it were added.

## 1. Summary

The site is well built underneath, and its walnut and cream look is already close to the brief. It is not ready for customers, for four reasons:

1. **A customer cannot reach the business.** The form rejects every inquiry with "Online inquiries are not connected yet. Please contact us by phone or WhatsApp". No phone number, WhatsApp number or email is shown anywhere.
2. **Search engines are told the site lives at `http://localhost:3000`.** This affects every public page, not only the sitemap.
3. **The products page is broken on phones and tablets.** It is 1132 px wide on a 360 px screen, so visitors must scroll sideways.
4. **Almost all business content is placeholder.** There is no real product, photo, specification or company fact on the site.

Items 2 and 3 are quick fixes. Items 1 and 4 depend on the owner (section 9).

## 2. Current structure

**Technology:** Next.js 16.5.0 (App Router), React 19.3.1, TypeScript, Tailwind CSS 4.3.3, Supabase for database and login, hosted on Vercel. Lint and type checks pass. `npm audit` reports 0 known vulnerabilities.

| Page | Address | State |
|---|---|---|
| Home | `/` | Hero, range, featured products, grade guide, "why us", call to action |
| Products | `/products` | All categories and listings on one long page |
| Category (6) | `/products/[category]` | Works, placeholder listing in each |
| Product (6) | `/products/[category]/[product]` | "Sample listing" pages |
| About | `/about` | Story, vision, mission and values all unconfirmed |
| Contact | `/contact` | Details unconfirmed, form not connected |
| Admin | `/admin` | Login and panel, not yet usable |

**Where content is stored**

| Content | Place |
|---|---|
| Phone, WhatsApp, email, address, hours, map | `lib/site.ts` (all empty) |
| Home and About copy, grade guide | `lib/content.ts` |
| Products, categories, testimonials, inquiries | Supabase, edited in `/admin` |
| Stand-in products while Supabase is not connected | `lib/placeholder-catalog.ts` (this is what the live site shows) |

**Components:** `components/home`, `components/catalog`, `components/site`, `components/admin` and `components/ui`. The plywood-edge motif already exists as `PlyEdge` in `components/ui/grain.tsx` and can be reused.

**Gaps against the new brief**
- Finishes and applications exist per product, not per category. Specifications are free-form rows. The planned category pages need structured fields at category level.
- Categories have an image field in the database, but the admin panel cannot set it and no page shows it.

**Contact form:** `components/site/inquiry-form.tsx` sends to `app/actions/inquiry.ts`, which saves to the Supabase `inquiries` table. Supabase is not connected, so nothing is saved. There is no email notification in the code. The form does not falsely claim success to a normal visitor.

**Admin:** a panel for products, categories, inquiries and testimonials. See section 7.

## 3. Issues you listed

| Issue | Result | Detail |
|---|---|---|
| Logo reads "FaisalPlywood" | Confirmed, partly | It looks correct on screen because "Plywood" is on its own line. The space is missing in the underlying text, which affects copying and search. Lighthouse also flags the mismatch with the logo's accessible name. |
| Missing space after "To be confirmed:" | Confirmed, partly | The gap is visual only. The text has no space in the shared notice box. The vision and mission boxes are correct. |
| sitemap.xml and robots.txt use localhost | Confirmed, and wider | Canonical links, social sharing images and structured data also use localhost. Cause: `NEXT_PUBLIC_SITE_URL` was not set for the build, and the code falls back to localhost (`lib/site.ts`). |
| Categories missing from sitemap | Confirmed | Deliberate in the code: they are left out while the catalogue is placeholder data. |
| Placeholder content everywhere | Confirmed | "To be confirmed" appears 16 times on Products, 13 on a product page, 10 on Contact, 8 on About and 5 on Home. |
| Finishes promised but not shown | Confirmed | Promised on Home, Products and in the search description. Product pages have a finishes heading with only "To be confirmed" under it. |
| "Send an inquiry" repeated 5+ times | Partly | At most 3 visible on one page at desktop size, plus one in the phone menu. It repeats across every page, with "Ask for a quote" as a second wording. |

## 4. Further issues found

**High**
- `/products` scrolls sideways at 360, 390 and 768 px. The category strip does not shrink and stretches the whole column (`app/(site)/products/page.tsx`).
- The favicon is the default Next.js logo.
- The site says the business "manufactures" plywood in the browser title, hero, search description and sharing image. "Own manufacturing" is on your list of facts still to confirm.
- Sample listings can be indexed by search engines.

**Medium**
- The page description for Contact says "reach us on WhatsApp", but no number is shown.
- The hidden spam field is named `company_website`. If a browser fills it in for a real person, they are told the inquiry was sent when it was discarded. This must change before launch.
- On phones, keyboard focus leaves the open menu and moves to hidden content behind it.
- The arrow on the "Product of interest" list does not appear, so it looks like a text box.
- Home is about 8,800 px tall on a phone. Featured products repeat the category list directly above them.
- Product pages have no sharing image.
- Page copy uses em dashes and decorative dots, which the copy rules exclude.

**Grade guide wording**
- MR, BWR and BWP are terms from Indian standards. Confirm that your products are sold or tested on these terms.
- "Boiling-water proof (marine)" treats BWP and marine plywood as the same thing. They should be described separately, and "marine" used only for a product that meets a named standard.
- The category name "Waterproof & Marine Plywood" carries the same risk.

## 5. Layout, accessibility and speed

**Layout.** Eight addresses were loaded at five widths (40 checks). No console errors, and all 17 internal links work.

| Page | 360 | 390 | 768 | 1024 | 1440 |
|---|---|---|---|---|---|
| Home, category, product, about, contact, admin login | OK | OK | OK | OK | OK |
| Products | Sideways scroll | Sideways scroll | Sideways scroll | OK | OK |

Screenshots are in [diagnosis-screenshots](diagnosis-screenshots/), named by page and width. Key ones: [products on a phone](diagnosis-screenshots/products-390.jpg), [form failure](diagnosis-screenshots/form-error-390.jpg), [home on a laptop](diagnosis-screenshots/home-1440.jpg), [home on a phone](diagnosis-screenshots/home-390.jpg).

**Accessibility.** Automated axe checks found 0 violations at 390 and 1440 px. Lighthouse accessibility is 100 on all six public page types. Automated tools miss some problems, including the menu focus issue in section 4. No screen reader test was done.

**Lighthouse, other categories.** Best practices 100 and SEO 100 on all six page types (mobile). The SEO score does not detect the localhost problem, so it should not be taken as reassurance.

**Lighthouse, performance**

| Page | Device | Score | Largest content shown | Blocking time | Layout shift | Page weight |
|---|---|---|---|---|---|---|
| Home (middle of 3 runs) | Mobile | 94 | 2.6 s | 180 ms | 0 | 339 KB |
| Products | Mobile | 95 | 2.6 s | 160 ms | 0 | 350 KB |
| Contact | Mobile | 99 | 1.9 s | 70 ms | 0 | 332 KB |
| Home | Desktop | 100 | 0.6 s | 0 ms | 0 | 344 KB |
| Products | Desktop | 100 | 0.6 s | 0 ms | 0 | 360 KB |

Speed is already good, partly because the site has no photos or video. The target is to stay at 90 or above on mobile once they are added. Mobile largest content is just over Google's 2.5 s "good" limit. Category, product and about pages were not speed-tested.

## 6. SEO gaps

| Item | State |
|---|---|
| Titles and descriptions | Unique on the main pages. The description on sample products reads "Placeholder listing". |
| Canonical links | Present, but all point to localhost |
| Social sharing image | One generic image, broken because its address is localhost. Missing on product pages. |
| Sharing title | The home page title is reused on Products, categories, About and Contact |
| Structured data | Organization, breadcrumbs and category lists exist, with localhost addresses. LocalBusiness needs the address and phone. Product data is switched off for samples, which is right. |
| Sitemap | 4 pages, localhost, categories missing |
| Favicon | Default Next.js logo |

## 7. Security basics

| Check | Result |
|---|---|
| Secrets in the repo or git history | None found by pattern search. Only `.env.example` with dummy values is committed. |
| Existing headers | nosniff, referrer policy, X-Frame-Options, permissions policy and HSTS are present |
| Missing header | No Content Security Policy, so no `frame-ancestors` rule either |
| Form validation | Done on the server |
| Form spam protection | Hidden field only. No rate limiting. |
| Database rules | Written so the public sees only published items and can only add inquiries. Not tested against a real database. |

**Is `/admin` protected?** By design, yes. Opening `/admin` leads to the login page. The code checks both a valid login and membership of an admin list, on every admin page and action, and the database rules repeat the check. None of this has been tested live because Supabase is not connected.

Two points for the build:
- The database accepts inquiries directly from anyone holding the public key, which would bypass the form's checks. Rate limiting needs to account for that.
- The admin login has no rate limit of its own beyond what Supabase applies.

## 8. Fix plan, in order

| Batch | Work | Needs from owner |
|---|---|---|
| 1. Urgent repairs | Real web address everywhere, sideways scroll, logo and notice spacing, favicon, list arrow, menu focus, keep sample pages out of search | Web address to use |
| 2. Clean public content | Replace visible placeholders with "Ask for current availability" or hide the section, remove unconfirmed claims, tidy buttons, remove em dashes | Whether you manufacture |
| 3. Working contact | Phone, WhatsApp and email, new quotation form, email delivery, rate limiting, safer spam field | Contact details, accounts |
| 4. Design direction | Two options with screenshots and tokens, for approval | Choice of option |
| 5. Hero and video | `docs/hero-video.md`, then the hero with a still image until the video exists | Video approval |
| 6. Home page | "What are you building?" helper, visual grade guide, FAQs, trust strip | Confirmed facts |
| 7. Product pages | Structured category fields, specification tables, care tips | Specifications, photos |
| 8. About and gallery | Real story and photos | Story, photos, permissions |
| 9. SEO, security, tests | Structured data, security policy, browser tests, `docs/results.md` | None |

Batches 1 to 3 give the most value. Your brief puts design approval first; batches 1 to 3 do not depend on it.

**Palette note for batch 4** (contrast on the cream background; normal text needs 4.5)

| Colour | Contrast | Use |
|---|---|---|
| Walnut | 10.8 | Text and dark areas |
| Forest green | 8.6 | Text, links and buttons |
| Oak | 3.5 | Decoration or large text only, or darken it |
| Brass | 2.8 | Decoration only |

Forest green is the stronger button colour on cream. It is too close to walnut (1.3) to sit on walnut areas, so buttons there need a light style.

**Possible costs, to check before use**
- Vercel's free plan is for non-commercial use, so a business site may need a paid plan. Which plan this project uses is not known.
- Supabase's free plan can pause inactive projects.
- A custom domain has a yearly fee.
- AI video tools often charge for watermark-free or HD output.

## 9. Owner inputs needed

**Needed first**
- [ ] Phone number and WhatsApp number
- [ ] Email address that should receive inquiries
- [ ] Web address: keep the Vercel address for now, or a domain you own
- [ ] Do you manufacture your own plywood, supply it, or both?
- [ ] Are the six categories correct? Commercial, shuttering, waterproof and marine, flexible, block board and particle board, veneers

**Business details**
- [ ] Legal name, address and map pin, opening hours, social links
- [ ] Logo files (SVG or a large PNG)
- [ ] Year started, cities served, delivery terms
- [ ] Certifications, with proof
- [ ] Company story, vision and mission in your own words

**Products, for each category**
- [ ] Thicknesses, sheet sizes, grades, glue type, finishes and brands
- [ ] Any standard each product is tested to, especially marine or waterproof items
- [ ] Show prices, or "on request"?

**Photos**
- [ ] Products, stacked sheets, edges and grain
- [ ] Factory, warehouse, loading and delivery
- [ ] Finished projects and team, with permission

**Decisions**
- [ ] English only, or English and Urdu?
- [ ] Do you want the sheet quantity helper?
- [ ] Who will create the Supabase and email accounts? Keys go into the Vercel dashboard only.
- [ ] Approval of the design option, then the hero video

## 10. Claims on the site that need confirmation

| Claim | Where |
|---|---|
| "Plywood Manufacturer & Supplier", "manufactures and supplies" | Browser title, hero, search description, sharing image |
| "What we make and supply" | Home, range heading |
| The six product categories | Whole site |
| "Waterproof & Marine Plywood", and its suggested uses | Home, Products, category page |
| MR, BWR and BWP guidance | Home, grade guide |
| "Delivery or collection" | Home, step 3 |
| "Reach us on WhatsApp" | Contact page search description |
| Replies include suitable grades and a quotation | Home and closing banner |

## 11. How this was tested

Playwright with Chrome and axe at 360, 390, 768, 1024 and 1440 px, with reduced motion on. Lighthouse against the live site from one computer, so scores will vary a little between runs. The form was tested once empty and once with dummy details; the site rejected both, so nothing was stored. Real phones, Safari and Firefox were not tested.
