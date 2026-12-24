# Interim hero film: source

A 12 second film of a plywood model house, drawn in 3D with Three.js. No paid tools, no stock footage, no real project shown. The category pictures are close-ups of the same model. The product pictures come from `product.html`.

To render it again, copy this folder somewhere outside the project and run:

```bash
npm init -y && npm install three playwright ffmpeg-static
node render.mjs 1920 1080 master.mp4
node render.mjs 720 1280 master-m.mp4
node category-pictures.mjs
node product-pictures.mjs
node banner.mjs
node making.mjs
```

Google Chrome must be installed. Then export the files with the settings in section 9 of `docs/hero-video.md`.

`making.mjs` draws the About page film, "How plywood is made" (12 seconds, scene in `product.html`). It explains plywood in general and does not show the store's own workshop. It is exported at 960x720 to `public/video/plywood-making.webm` (VP9, crf 34) and `.mp4` (H.264, crf 24). The poster `public/images/plywood-making.webp` is the frame at 4.2 seconds.
