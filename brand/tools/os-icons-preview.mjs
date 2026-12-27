/*
 * Shows the OS's icons, from os-icons/icons.mjs, in a PNG: each enlarged, with
 * its pixels marked, and at its real size beside that. Look at both before
 * writing them with os-icons.mjs. Enlarged, a gap in an outline shows; at its
 * real size, whether the icon reads.
 *
 *   node tools/os-icons-preview.mjs out.png                     # every icon
 *   node tools/os-icons-preview.mjs out.png calc_24 folder_16   # only these, in this order
 *   node tools/os-icons-preview.mjs out.png calc_24 --zoom 16 --on blue
 *
 * --zoom is how many times to enlarge them, 8 unless given. --on is what
 * they're on: cream (the interface), paper (Finder and the file trees) or blue
 * (the desktop). Checked squares are transparent.
 */
import fs from 'node:fs';
import { parseArgs } from 'node:util';
import { encodePng } from './lib/png.mjs';
import { ICONS } from '../os-icons/icons.mjs';
import { COLORS } from '../os-icons/lib.mjs';

const GROUNDS = { cream: 'c', paper: 'p', blue: 'b' };
const MARGIN = 8, WIDEST = 1400;

const { values, positionals: [file, ...names] } = parseArgs({ allowPositionals: true, options: { zoom: { type: 'string', default: '8' }, on: { type: 'string', default: 'cream' } } });
const zoom = Number(values.zoom), ground = GROUNDS[values.on], unknown = names.filter((n) => !ICONS.some((i) => i.name === n));
const fail = (why) => { console.error(why); process.exit(1); };
if (!file || !/\.png$/i.test(file)) fail('usage: os-icons-preview.mjs OUT.png [ICON...] [--zoom N] [--on cream|paper|blue]');
if (!Number.isInteger(zoom) || zoom < 1) fail('--zoom takes a whole number');
if (!ground) fail(`--on takes ${Object.keys(GROUNDS).join(', ')}`);
if (unknown.length) fail(`unknown icon: ${unknown.join(', ')} (there's ${ICONS.map((i) => i.name).join(', ')})`);

const rgb = (key) => [1, 3, 5].map((i) => parseInt(COLORS[key].hex.slice(i, i + 2), 16));
const shade = (color, by) => color.map((v) => Math.max(0, Math.min(255, v + by)));
const light = ([r, g, b]) => r + g + b > 384;

// Left to right, in rows as wide as fit
const icons = names.length ? names.map((n) => ICONS.find((i) => i.name === n)) : ICONS;
let x = MARGIN, y = MARGIN, tall = 0, W = 0;
const placed = icons.map((icon) => {
  const w = icon.w * zoom + MARGIN + icon.w;
  if (x > MARGIN && x + w + MARGIN > WIDEST) { x = MARGIN; y += tall + MARGIN; tall = 0; }
  const at = { icon, x, y };
  x += w + 2 * MARGIN;
  tall = Math.max(tall, icon.h * zoom);
  W = Math.max(W, x - MARGIN);
  return at;
});
const H = y + tall + MARGIN, rgba = Buffer.alloc(W * H * 4), back = rgb(ground);
const fill = (x0, y0, w, h, color) => { for (let j = y0; j < y0 + h; j++) for (let i = x0; i < x0 + w; i++) rgba.set([...color, 255], (j * W + i) * 4); };

fill(0, 0, W, H, back);
for (const { icon, x: left, y: top } of placed) {
  icon.rows.forEach((row, j) => [...row].forEach((key, i) => {
    const px = left + i * zoom, py = top + j * zoom;
    const color = key === '.' ? shade(back, (light(back) ? -1 : 1) * ((i + j) % 2 ? 8 : 16)) : rgb(key);
    fill(px, py, zoom, zoom, color);
    if (zoom >= 6) { const line = shade(color, light(color) ? -14 : 14); fill(px, py, zoom, 1, line); fill(px, py, 1, zoom, line); }
    if (key !== '.') fill(left + icon.w * zoom + MARGIN + i, top + j, 1, 1, color);
  }));
}
fs.writeFileSync(file, encodePng({ w: W, h: H, rgba }));
console.log(`${file}: ${icons.map((i) => i.name).join(', ')}, at ${zoom}x and real size`);
