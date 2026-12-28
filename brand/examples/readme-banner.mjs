// A banner for the top of the README, 1632 x 576. The README shows it at half size, so its smallest pixel is 3 on screen.
import * as B from '../tools/lib/index.mjs';

export const meta = {
  title: 'README banner',
  use: 'The top of the repository README: the widescreen lockup carries the name, with the tagline under it. Show it at half size, 816 pixels wide, so its pixels stay whole.',
  theme: 'base',
};

export default () => {
  const P = B.PALETTE, W = 1632, H = 576;
  const ws = B.widescreen({ u: 12 });
  const tagline = B.pixelText('The OG Operating System', { face: 'label', px: 6, x: 0, y: 0, fill: P.cream });
  const gap = 48, snap = (n) => Math.round(n / 6) * 6;
  const y = snap((H - ws.h - gap - tagline.h) / 2);
  const sun = B.sun({ x: 0, y: H - 288, w: 480, h: 288, px: 12, r: 20, cx: 4 });
  return B.svgDoc(W, H,
    sun + B.group(ws.svg, `transform="translate(${snap((W - ws.w) / 2)} ${y})"`)
      + B.group(tagline.svg, `transform="translate(${snap((W - tagline.w) / 2)} ${y + ws.h + gap})"`),
    { bg: P.blue, crisp: true, title: 'OgOs: The OG Operating System' });
};
