# skashyapsri.github.io

Source for https://skashyapsri.github.io, built with Astro, React and Motion.

- `main` holds this source. `gh-pages` holds the built site that GitHub Pages serves.
- Every claim and link lives in `src/data/` or `src/pages/index.astro`. Photos are in `src/assets/photos/`, certificates and papers in `public/docs/`.
- `public/static/` serves the solar-galactic-motion demo, whose page loads its files from this site's root.
- `npm run dev` starts a local copy.
- `npm run build && npm run preview`, then `npm run check` and `node scripts/interact.mjs`, tests the built site.
- `node scripts/resume.mjs` reprints the resume PDF from the same data. Run it after editing `src/data/content.ts`, then build again.
- `node scripts/art.mjs` redraws the social card. Run it while the preview is up.
- `npm run deploy` publishes.
