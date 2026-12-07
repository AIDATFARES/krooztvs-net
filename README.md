# Krooz TV website

Next.js 16 (App Router, JavaScript) site for **Krooz TV**: https://www.krooztvs.net (www is the canonical host).

- `npm run dev` / `npm run build` / `npm start`
- `npm run assets` rebuilds brand files and blog figures (`scripts/generate-assets.mjs`); `node scripts/prepare-images.mjs` rebuilds the photos from the image pool.
- Central config: `src/config/site.js`, `src/config/pricing.js`. Content: `src/data/*`.
- Add `www.krooztvs.net` as the production domain (no redirect) and redirect the apex to it with a 308.
