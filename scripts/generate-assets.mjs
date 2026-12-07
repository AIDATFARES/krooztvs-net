/**
 * Builds the Krooz TV brand files and the flat blog illustrations.
 *   npm run assets
 * Mark: a white "K" with a small crimson square on a solid teal tile.
 * Outputs: public/brand/*, src/app/icon.svg, apple-icon.png, favicon.ico, public/og/krooz-share.png,
 *          public/images/blog/kz-*.webp
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);
const C = { teal: '#0f766e', deep: '#115e59', red: '#be123c', ink: '#10201e', muted: '#3d5551', line: '#c5d8d4', page: '#f7fbfa', soft: '#dcebe8' };
const FONT = 'Segoe UI, Arial, sans-serif';

const markInner = () => `<rect width="64" height="64" rx="14" fill="${C.teal}"/>
  <path d="M16 13h9v15l16-15h12L35 30l20 21H42L25 37v14h-9z" fill="#ffffff"/>
  <rect x="44" y="40" width="9" height="9" rx="2" fill="#fb7185"/>`;
const markSvg = (s = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 64 64">${markInner()}</svg>`;
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="64" viewBox="0 0 260 64"><g>${markInner()}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="31" font-weight="700" fill="${C.ink}">Krooz TV</text></svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const t = (x, y, s, size = 26, fill = C.ink, weight = 700, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
const frame = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${C.page}"/>${body}</svg>`;
const bar = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}"/>`;

/* ---- OG share image ---- */
const heroBuf = await sharp(out('public', 'images', 'player', 'kz-series-netflix-4k.webp')).resize(544, 270, { fit: 'cover' }).png().toBuffer();
const og = frame(1200, 630, `
  <g transform="translate(70 60) scale(1.1)">${markInner()}</g>
  ${t(155, 108, 'Krooz TV', 52, C.ink, 700)}
  ${t(70, 250, 'The best IPTV subscription', 50, C.ink, 700)}
  ${t(70, 312, 'in 4K, USA, Canada &amp; Europe', 46, C.teal, 700)}
  ${t(70, 390, '50,000+ live channels · 200,000+ VOD', 26, C.muted, 600)}
  ${t(70, 430, 'Free trial · 1 to 3 screens · 24/7 support', 26, C.muted, 600)}
  <rect x="70" y="480" width="250" height="60" rx="12" fill="${C.teal}"/>${t(195, 519, 'Plans from $35', 26, '#ffffff', 700, 'middle')}
  <rect x="590" y="190" width="544" height="270" rx="12" fill="${C.line}"/>`);

/* ---- Blog illustrations (flat) ---- */
const checks = ['Channels I watch, confirmed by name', '4K and Full HD sections labelled', 'A setup guide for every device I own', 'Screens counted: how many play at once', 'Tested on my own screen at a busy hour', 'Refund terms read, a person reachable', 'Price per month fits the plan length'];
const figs = {
  'blog/kz-cover-choose': frame(1200, 800, `
    <rect x="260" y="110" width="680" height="580" rx="20" fill="#fff" stroke="${C.line}" stroke-width="3"/>
    ${t(320, 190, 'Before you subscribe', 44, C.ink, 700)}
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="320" y="${240 + i * 80}" width="44" height="44" rx="10" fill="${i < 3 ? C.teal : '#fff'}" stroke="${C.teal}" stroke-width="4"/>${i < 3 ? `<path d="M331 ${262 + i * 80}l9 10 15-18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${bar(390, 252 + i * 80, 400 - (i % 3) * 60, 20, C.soft)}`).join('')}
    <circle cx="880" cy="640" r="46" fill="${C.red}"/><path d="M866 616l36 24-36 24z" fill="#fff"/>`),
  'blog/kz-fig-checklist': frame(1200, 800, `
    ${t(80, 100, 'Seven things to confirm before you pay', 42, C.ink, 700)}
    ${checks.map((s, i) => `<rect x="80" y="${150 + i * 85}" width="40" height="40" rx="9" fill="${C.teal}"/><path d="M90 ${171 + i * 85}l8 9 14-17" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${t(145, 181 + i * 85, s, 30, C.ink, 600)}`).join('')}`),
  'blog/kz-fig-screens': frame(1200, 800, `
    ${t(80, 100, '12-month plan: total by number of screens', 42, C.ink, 700)}
    ${t(80, 146, 'Two screens cost twice the single price, minus 10%', 24, C.muted, 500)}
    ${[['1 screen', 69.99, '$69.99'], ['2 screens', 125.98, '$125.98'], ['3 screens', 209.97, '$209.97']].map(([s, v, l], i) => `
      ${bar(170 + i * 320, 700 - v * 2.4, 180, v * 2.4, i === 1 ? C.teal : C.line)}
      ${t(260 + i * 320, 684 - v * 2.4, l, 32, i === 1 ? C.teal : C.ink, 700, 'middle')}
      ${t(260 + i * 320, 750, s, 28, C.muted, 600, 'middle')}`).join('')}`),
  'blog/kz-cover-buffering': frame(1200, 800, `
    <rect x="170" y="120" width="860" height="500" rx="18" fill="${C.ink}"/>
    <circle cx="600" cy="360" r="100" fill="none" stroke="#2f4743" stroke-width="20"/>
    <path d="M600 260A100 100 0 0 1 700 360" fill="none" stroke="#fb7185" stroke-width="20" stroke-linecap="round"/>
    ${bar(430, 530, 340, 14, '#2f4743')}${bar(430, 530, 120, 14, '#2dd4bf')}
    <rect x="540" y="620" width="120" height="44" fill="#9bb5b0"/><rect x="450" y="664" width="300" height="20" rx="10" fill="#9bb5b0"/>
    ${t(600, 745, 'Stream stalling? Test one link at a time', 34, C.ink, 700, 'middle')}`),
  'blog/kz-fig-chain': frame(1200, 800, `
    ${t(80, 100, 'Where a stream can slow down', 42, C.ink, 700)}
    ${[['Provider servers', C.teal], ['Broadband line', '#0e7490'], ['Router &amp; Wi-Fi', C.red], ['Device &amp; app', C.deep]].map(([s, col], i) => `
      <g transform="translate(${70 + i * 280} 290)"><rect width="240" height="230" rx="16" fill="#fff" stroke="${C.line}" stroke-width="2"/>
      <circle cx="120" cy="82" r="42" fill="${col}"/>${t(120, 170, s, 24, C.ink, 700, 'middle')}</g>
      ${i < 3 ? `<path d="M${312 + i * 280} 405h34" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M${342 + i * 280} 393l14 12-14 12z" fill="${C.ink}"/>` : ''}`).join('')}
    ${t(600, 640, 'Test from right to left: device, Wi-Fi, line, then ask support', 26, C.muted, 600, 'middle')}`),
  'blog/kz-fig-speed': frame(1200, 800, `
    ${t(80, 100, 'Download speed to plan for, per screen', 42, C.ink, 700)}
    ${t(80, 146, 'A guide only: real needs depend on the stream and the app', 24, C.muted, 500)}
    ${[['SD', 3, '~3 Mbps'], ['HD 720p', 6, '5-8 Mbps'], ['Full HD', 12, '10-15 Mbps'], ['4K UHD', 25, '25+ Mbps']].map(([s, v, l], i) => `
      ${bar(130 + i * 265, 700 - v * 18, 170, v * 18, i === 3 ? C.red : i === 2 ? C.teal : C.line)}
      ${t(215 + i * 265, 688 - v * 18, l, 26, C.ink, 700, 'middle')}
      ${t(215 + i * 265, 750, s, 28, C.muted, 600, 'middle')}`).join('')}`),
};

await mkdir(out('public', 'brand'), { recursive: true });
await mkdir(out('public', 'og'), { recursive: true });
await mkdir(out('public', 'images', 'blog'), { recursive: true });
await writeFile(out('public', 'brand', 'krooz-mark.svg'), markSvg());
await writeFile(out('public', 'brand', 'krooz-logo.svg'), logoSvg);
await writeFile(out('src', 'app', 'icon.svg'), markSvg());
const png = (size) => sharp(Buffer.from(markSvg(size))).resize(size, size).png().toBuffer();
await sharp(await png(180)).toFile(out('src', 'app', 'apple-icon.png'));
await sharp(await png(192)).toFile(out('public', 'brand', 'krooz-icon-192.png'));
await sharp(await png(512)).toFile(out('public', 'brand', 'krooz-icon-512.png'));
await writeFile(out('src', 'app', 'favicon.ico'), pngToIco(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(size) })))));
await sharp(Buffer.from(og)).composite([{ input: heroBuf, left: 592, top: 192 }]).png({ compressionLevel: 9 }).toFile(out('public', 'og', 'krooz-share.png'));
for (const [name, svg] of Object.entries(figs)) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(2400, 1600).webp({ quality: 90 }).toFile(out('public', 'images', `${name}.webp`));
}
console.log('Assets written');
