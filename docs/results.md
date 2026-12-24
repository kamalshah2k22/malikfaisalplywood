# Results: before and after

Before: live site, 23 December 2026, before any changes. After: the new build tested on a local computer the same day. Live numbers should be measured again after publishing, because a local server and the live host differ.

| Check | Before | After |
|---|---|---|
| Ways for a customer to make contact | None | WhatsApp on every public page, and a quotation form |
| Web address given to search engines | `localhost` | The real address |
| Pages in the sitemap | 4 | 24 |
| Products page on phones | 1132 px wide, scrolls sideways | Fits the screen |
| "To be confirmed" labels, Products page | 16 | 0 |
| Automated accessibility problems | 0 | 0, with a stricter set of rules |
| Content Security Policy | Missing | In place |
| Automated browser tests | None | 50 |

## Mobile speed, home page (Lighthouse, middle of 3 runs)

| | Before (live) | After (live, new design) |
|---|---|---|
| Score | 94 | 91 |
| Largest content shown | 2.6 s | 2.9 s |
| Layout shift | 0 | 0 |

The three runs scored 91, 91 and 88, against a target of 90. The home page now has a full-width picture and a film, which the old page did not. The film is requested only after the page has loaded.

## Hero film

An interim 3D film of a plywood model house is in place: 12 seconds, silent, looping.

- File sizes: 1.8 to 2.7 MB on laptops, 0.8 to 0.9 MB on phones.
- Phones get the small file, laptops the large one.
- The pause and play button works.
- Nothing is downloaded when reduced motion or data saver is on.
- Text contrast was measured over 6 moments of the film at 11 screen sizes, from 360x640 to 1920x1080. The lowest result was 6.5 for the heading and 8.2 for the text. The minimum is 3 for large headings and 4.5 for text.

## QA round, 24 December 2026 (local build)

- 16 pages at 10 widths from 320 to 2560 px: no sideways scroll, no cut-off text, all links at least 24 px tall.
- Firefox and WebKit (the engine in Safari) as Mac, iPhone and iPad: pages, menu, picture slider, full-screen view and quotation form work.
- The hero film did not start in WebKit because the muted attribute was missing from the page. Fixed.
- Heading font reduced from 118 KB to 67 KB.
- Lighthouse mobile, local: 87 to 92 for performance, 100 for the rest.
- Reading ease of the page text rose from 79 to 90 (about school grade 3).

## Board helper and About film

- "What are you building?" keeps one height on desktop whichever option is picked, checked from 1024 to 1920 px. No sideways scroll from 320 to 1920 px.
- About page film: 12 seconds, silent, 525 KB (VP9) or 688 KB (H.264). It loads only when it is about to be seen, stops when off screen, and does not start by itself with reduced motion or data saver. Plays in Chrome, Firefox and WebKit (Mac and iPhone).

## Not tested

Real phones, a screen reader, a real WhatsApp message, and the admin panel with a database.

## Running the tests

`npm run build`, then `npm test`. Google Chrome must be installed.
