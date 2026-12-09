# Plot & Pitch

A responsive single-page animated advertising portfolio based on the selected Story World mockup. HTML, CSS and vanilla JavaScript; Node.js renders the full page and streams the films. The same renderer also produces a static build. No npm dependencies, runtime server, tracking or third-party font requests are required on GitHub Pages.

## Run locally

Requires Node.js 22 or later. Run `npm start` and open http://127.0.0.1:3000 for the Node.js app. No dependency installation is required. Edit `app/page.mjs` for page layout and `app/films.mjs` for film content. The build regenerates `public/index.html` and `dist/index.html`.

For development with automatic server restarts:

```sh
npm run dev
```

Open http://127.0.0.1:4173. The development server supports byte-range requests for seeking through the videos. Stop it with Ctrl+C. Set `PORT` to use another port.

```sh
npm run check
npm run build
npm run preview
```

The finished static website is in `dist/`. `npm run preview` serves that output on the same port; stop the development server first. With either server running, `node scripts/smoke.mjs` checks HTTP assets and byte-range streaming. Set `PREVIEW_URL` for a different server URL.

## GitHub Pages

The [Plot & Pitch portfolio](https://piyush-120898.github.io/piyush-story-world/) is hosted on GitHub Pages. The [source repository](https://github.com/Piyush-120898/piyush-story-world) builds and deploys the site.

Push to `main` to publish an update. GitHub Actions checks the source, runs the Node.js static build and deploys `dist/` to Pages. The Node.js HTTP server is available for local use; Pages serves the generated HTML, JavaScript and assets.

## Contact destination

“Start a conversation” opens a dialog with a WhatsApp chat and an email link to plotandpitch@gmail.com. Edit the email link in `app/page.mjs`. To change the WhatsApp destination, edit `public/site-config.js`:

```js
window.STUDIO_CONFIG = Object.freeze({ contactUrl: 'YOUR_REAL_CONTACT_URL' });
```

The WhatsApp link includes an editable inquiry. The email link opens the visitor’s email app.

## Assets and playback

- `public/assets/the-smile-story.mp4`: supplied orthodontic film, 480 × 848, 78.42 seconds.
- `public/assets/comfort-at-home.mp4`: supplied HVAC film, 480 × 848, 59.79 seconds.
- `public/assets/find-your-balance.mp4`: web-optimized Pilates film, 720 × 1280, approximately 73 seconds.
- `public/assets/rockys-next-chapter.mp4`: supplied dog-training film, 480 × 848, 69.04 seconds.
- The opening artwork in `public/assets/wellness-street.webp` pairs Radiant Medical Spa with Pilates Journey Studio.
- Posters are extracted from the corresponding real films.
- `public/assets/story-world.webp`: dental and HVAC neighborhood artwork for the second section, about 277 KB.
- `public/assets/story-world-small.webp`: mobile artwork, about 101 KB.
- `public/assets/fonts/`: self-hosted DM Serif Display fonts and their SIL Open Font License.

Videos retain the supplied encoding, load on demand, and play inline with native controls. Starting a film pauses any other player. Direct download links are available without JavaScript.

The generated background is artwork only. All typography, navigation, sections, buttons, icons and video controls are real HTML/CSS/JavaScript. The full-page reference mockup is not used as a flat website image. The hero prompt and provenance are in `ASSETS.md`.

## Scroll journey

One continuous SVG thread starts beside the Pilates characters at the curved hero boundary. Scrolling draws it through the medical spa and six-hour cancellation films, behind the neighborhood illustration, through the dental and HVAC films, across the process icons and to the conversation button. Scrolling upward retraces the line and clears the highlights.

Each desktop pair activates sequentially. On mobile the path winds between stacked films. Masks keep the thread behind text, controls and icons. Reduced-motion mode follows the scroll position directly without a moving arrowhead.

## Verification

Source checks cover four players, section order, and local asset references. The smoke test checks byte-range streaming. The scroll test checks eight ordered activations, reverse scrolling, CTA completion, resizing and reduced motion across widths from 320 to 1920 pixels. Chrome playback was verified at 390px and 1440px, with additional overflow checks at 320px and 768px.

