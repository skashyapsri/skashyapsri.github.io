# skashyapsri.github.io

Source for https://skashyapsri.github.io, built with Astro, React and Motion.

- `main` holds this source. `gh-pages` holds the built site that GitHub Pages serves.
- Every claim and link lives in `src/data/content.ts` or `src/pages/index.astro`.
- `npm run dev` starts a local copy.
- `npm run build && npm run preview`, then `npm run check` and `node scripts/interact.mjs`, tests the built site.
- `node scripts/art.mjs` redraws the social card and the static sky image. Run it while the preview is up.
- `npm run deploy` publishes.
