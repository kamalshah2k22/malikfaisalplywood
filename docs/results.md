# Results: before and after

Before: live site, 23 December 2026, before any changes. After: the new build tested on a local computer the same day. Live numbers should be measured again after publishing, because a local server and the live host differ.

| Check | Before | After |
|---|---|---|
| Ways for a customer to make contact | None | WhatsApp on every public page, and a quotation form |
| Web address given to search engines | `localhost` | The real address |
| Pages in the sitemap | 4 | 10 |
| Products page on phones | 1132 px wide, scrolls sideways | Fits the screen |
| "To be confirmed" labels, Products page | 16 | 0 |
| Automated accessibility problems | 0 | 0, with a stricter set of rules |
| Content Security Policy | Missing | In place |
| Automated browser tests | None | 14 |

## Mobile speed, home page (Lighthouse, middle of 3 runs)

| | Before (live) | After (local) |
|---|---|---|
| Score | 94 | 91 |
| Largest content shown | 2.6 s | 3.2 s |
| Layout shift | 0 | 0 |

The home page now has a full-width hero image, which is the largest item to load. The score is still above the target of 90, but single runs ranged from 84 to 92. The film will not change the first paint, because it is requested only after the page has loaded. Measure again when the real film and photos are added.

## Hero film player, checked with a temporary clip

- The film is requested only after the page has loaded.
- Phones request the small file, laptops the large one.
- The pause and play button works.
- Nothing is downloaded when reduced motion or data saver is on.
- The text stays readable over a pure white film, which is the worst case.

## Not tested

Real phones, Safari and Firefox, a screen reader, a real WhatsApp message, and the admin panel with a database.

## Running the tests

`npm run build`, then `npm test`. Google Chrome must be installed.
