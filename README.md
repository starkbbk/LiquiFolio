# Shivanand Verma

[Portfolio](https://portfolio.starkbbk.com/) built with React and Vite.

The rooftop, studio and train station are original AI-generated illustrations. The monitor graphics use animated SVG, and the optional soundtrack is synthesized with Web Audio. Native scroll position drives the transitions. Visitors can reduce motion or turn on sound independently.

## Local development

Use Node 22.12 or newer. Install dependencies with `npm ci`, then run `npm run dev`. Run `npm run lint` and `npm run build` before publishing. Use `npm run preview` to check the production build.

## Content

The three featured projects are in `src/Story.jsx` with matching screen graphics in `src/Monitor.jsx`. The iMac frame in `src/Mac.jsx` is shared with the project studio at `/studio`. The bio is in `src/App.jsx`. The illustrations and short coding video are served from `public/`.

## Interactive scenes

The walking pose follows scroll distance using a two-link leg solver. The coding scene scrubs a muted MP4. Motion reduction skips both transitions. The contribution sculpture at `/github` uses a fixed 52-week snapshot in `src/year.json` ending on 15 December 2026. Each entry is a daily contribution count, oldest first. The graphic encodes heights with a square-root scale.

The [project gallery](https://portfolio.starkbbk.com/#more) also appears below the city on `/github`. Project links and copy live in `src/Gallery.jsx`. The Three.js models in `src/objects.js` share one WebGL canvas. The renderer loads near the gallery and pauses outside the viewport. With reduced motion or without WebGL, each project uses a still from `public/models/`.
