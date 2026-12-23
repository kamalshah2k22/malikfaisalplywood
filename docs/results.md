# Results: before and after

Before: live site, 23 December 2026, before any changes. After: the new build tested on a local computer the same day. Live numbers should be measured again after publishing, because a local server and the live host differ.

| Check | Before | After |
|---|---|---|
| Ways for a customer to make contact | None | WhatsApp on every public page, and a quotation form |
| Web address given to search engines | `localhost` | The real address |
| Pages in the sitemap | 4 | 22 |
| Products page on phones | 1132 px wide, scrolls sideways | Fits the screen |
| "To be confirmed" labels, Products page | 16 | 0 |
| Automated accessibility problems | 0 | 0, with a stricter set of rules |
| Content Security Policy | Missing | In place |
| Automated browser tests | None | 18 |

## Mobile speed, home page (Lighthouse, middle of 3 runs)

| | Before (live) | After (local) |
|---|---|---|
| Score | 94 | 89 (94 when measured live on 23 December, before the products were added) |
| Largest content shown | 2.6 s | 3.5 s |
| Layout shift | 0 | 0 |

The three runs scored 86, 89 and 89, just under the target of 90. The home page now has a full-width picture and a film, which the old page did not. The film is requested only after the page has loaded.

## Hero film

An interim 3D film of a plywood model house is in place: 12 seconds, silent, looping.

- File sizes: 1.8 to 2.7 MB on laptops, 0.8 to 0.9 MB on phones.
- Phones get the small file, laptops the large one.
- The pause and play button works.
- Nothing is downloaded when reduced motion or data saver is on.
- Text contrast was measured over 6 moments of the film at 11 screen sizes, from 360x640 to 1920x1080. The lowest result was 6.5 for the heading and 8.2 for the text. The minimum is 3 for large headings and 4.5 for text.

## Not tested

Real phones, Safari and Firefox, a screen reader, a real WhatsApp message, and the admin panel with a database.

## Running the tests

`npm run build`, then `npm test`. Google Chrome must be installed.
