/**
 * Prepares every photo for Krooz TV (run: node scripts/prepare-images.mjs).
 * Player captures: top 58px (app title bar) cropped, upscaled to 1920px wide (lanczos3 + light sharpen), WebP q92.
 * Posters: cover-cropped to 2:3 at 240x360, WebP q90. Section photos: 1200x800 WebP q90.
 * Pixel sizes of the player images go to src/data/screen-sizes.json for next/image.
 */
import sharp from 'sharp';
import { mkdir, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, 'public', 'images', ...p);
const POOL = 'D:/iptv img';
const TV = `${POOL}/tv`;
const names = [
  'series-netflix-4k', 'series-anime', 'series-disney', 'football-live', 'nba-package', 'mlb-package', 'news-general',
  'news-world', 'sports-studio', 'f1-paddock', 'ucl-night', 'ucl-replay', 'hbo-drama', 'morning-show', 'craft-shop',
  'hockey-night', 'news-network',
];
const files = (await readdir(TV)).filter((f) => f.endsWith('.png')).sort();
if (files.length !== names.length) throw new Error('tv folder changed');

for (const d of ['player', 'posters', 'sections', 'blog']) await mkdir(out(d), { recursive: true });
const sizes = {};
for (let i = 0; i < files.length; i++) {
  const src = `${TV}/${files[i]}`;
  const meta = await sharp(src).metadata();
  const cropped = await sharp(src).extract({ left: 0, top: 58, width: meta.width, height: meta.height - 58 }).toBuffer();
  const name = `kz-${names[i]}`;
  const info = await sharp(cropped).resize({ width: 1920, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 92 }).toFile(out('player', `${name}.webp`));
  sizes[name] = [info.width, info.height];
}
await writeFile(path.join(root, 'src', 'data', 'screen-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);

// Posters: portrait covers from the pool
const D = `${POOL}/dawryate`;
const D2 = `${POOL}/dawryate 2`;
const CH = `${POOL}/channel`;
const M = `${POOL}/movie`;
const SP = `${POOL}/sport`;
const list = async (dir, filter = /\.(webp|jpe?g|png)$/i) => (await readdir(dir)).filter((f) => filter.test(f)).sort().map((f) => `${dir}/${f}`);
const movieAll = await list(M);
const posterSources = [
  ...movieAll.slice(0, 9),
  ...(await list(CH)),
  ...(await list(D)),
  ...movieAll.slice(9),
  ...(await list(SP)),
];
let n = 0;
for (const src of posterSources) {
  n += 1;
  await sharp(src).resize(240, 360, { fit: 'cover', position: 'centre', kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }).webp({ quality: 90 }).toFile(out('posters', `kzp-${String(n).padStart(2, '0')}.webp`));
}
console.log('posters', n);

// Section photos
const photo = async (src, name, w = 1200, h = 800, pos = 'centre') =>
  sharp(src).resize(w, h, { fit: 'cover', position: pos, kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }).webp({ quality: 90 }).toFile(out(...name.split('/')));
await photo(`${POOL}/ChatGPT-Image-Oct-8-2025-06_17_55-PM-1024x683.png`, 'sections/kz-iptv-screen.webp', 1200, 800);
await photo(`${POOL}/ChatGPT Image Aug 13, 2026, 02_37_36 PM.png`, 'sections/kz-screens-collage.webp', 1200, 800);
console.log('done');
