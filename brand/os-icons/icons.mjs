/*
 * The OS's icons, each drawn a pixel at a time at its real size, in the OS's own colors. lib.mjs has the colors and
 * the shapes. An icon's name is its image's: tools/os-icons.mjs writes it as NAME.bmp, in rootfs/sysutil/icons/ at
 * the repository's root, or in images/ for one built into the kernel.
 */
import { COLORS, chevron, folder, gear, grid, iso, lens, lines, loop, monitor, page, pencil, power, sun } from './lib.mjs';

/* Every icon: { name, w, h, rows, builtIn }, each row a string of color keys, with '.' where it's transparent */
export const ICONS = [];
function icon(name, size, draw, { builtIn = false } = {}) {
  const [w, h = w] = [].concat(size), g = grid(w, h);
  draw(g);
  const rows = g.rows(), unknown = [...new Set(rows.join(''))].filter((k) => k !== '.' && !COLORS[k]);
  if (unknown.length) throw new Error(`${name}: no color ${unknown.join(', ')}`);
  if (ICONS.some((other) => other.name === name)) throw new Error(`${name} is drawn twice`);
  ICONS.push({ name, w, h, rows, builtIn });
}
const BUILT_IN = { builtIn: true };

/* Rows of colored squares, each n by m, gap apart */
const squares = (g, rows, x, y, n, m, gap = 1) => {
  rows.forEach((row, j) => [...row].forEach((k, i) => { if (k !== '.') g.rect(x + i * (n + gap), y + j * (m + gap), n, m, k); }));
  return g;
};

/* ------------------------------------------------------------- the Start menu's programs, 24 x 24 */

icon('terminal_24', 24, (g) => {
  g.box(1, 3, 22, 18, 'k', 'T').box(2, 4, 20, 16, 'T', 'n');
  chevron(g, 5, 8, 4, 2, 'c').rect(12, 13, 6, 2, 'o');
});

icon('finder_24', 24, (g) => { folder(g, 0, 3, 20, 16, 3, 11); lens(g, 15, 13.5, 5, 4); });

/* A panel meter */
icon('sysinfo_24', 24, (g) => {
  g.box(1, 3, 22, 18, 'k', 't').box(3, 5, 18, 11, 'k', 'p');
  g.path([[5, 10], [8, 8], [15, 8], [18, 10]], 'k').line(16, 8, 18, 10, 'r').line(16, 9, 18, 11, 'r');
  for (const [x, y] of [[5, 11], [9, 9], [12, 9]]) g.set(x, y, 'k');
  g.line(12, 14, 15, 10, 'b').rect(10, 14, 4, 1, 'k').rect(5, 18, 6, 1, 'T').rect(18, 18, 2, 1, 'o');
});

icon('editor_24', 24, (g) => {
  page(g, 1, 1, 17, 22, { fold: 5 }).rect(4, 5, 6, 1, 'b');
  lines(g, 4, 9, [11, 9, 11, 6], 'Z', 3);
  pencil(g, 10, 20, 12);
});

icon('cube_24', 24, (g) => iso(g, 1, 0, 10, 10, 12, { front: 'b', side: 'n', top: 's' }));

/* Color chips */
icon('colors_24', 24, (g) => {
  for (const [k, x, y] of [['Q', 0, 1], ['y', 5, 4], ['r', 10, 7]]) g.box(x, y, 13, 16, 'k', 'w').rect(x + 1, y + 1, 11, 9, k).rect(x + 2, y + 12, 6, 1, 'Z');
});

/* A wall clock, at ten past ten */
icon('clock_24', 24, (g) => {
  g.disc(12.5, 12.5, 11.4, 'k').disc(12.5, 12.5, 10.4, 'x').disc(12.5, 12.5, 9.2, 'w');
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, r = 8; g.set(Math.floor(12.5 + r * Math.sin(a)), Math.floor(12.5 - r * Math.cos(a)), i % 3 ? 'X' : 'k'); }
  g.rect(12, 5, 1, 2, 'k').rect(12, 18, 1, 2, 'k').rect(5, 12, 2, 1, 'k').rect(18, 12, 2, 1, 'k');
  g.line(12, 12, 9, 9, 'k').line(12, 13, 9, 10, 'k').line(12, 12, 16, 8, 'k').line(12, 12, 14, 17, 'r').set(12, 12, 'r');
});

/* After the HP-12C: wide, with a gold face over dark rows of keys, a tall Enter, and an orange and a blue shift key */
icon('calc_24', 24, (g) => {
  g.box(0, 3, 24, 18, 'k', 'z', true).rect(1, 4, 22, 7, 'Y').rect(1, 4, 22, 1, 'L').rect(1, 10, 22, 1, 'd');
  g.box(3, 5, 14, 5, 'k', 'E').rect(9, 6, 1, 3, 'g').rect(11, 6, 1, 3, 'g').rect(13, 6, 1, 3, 'g').rect(19, 6, 2, 2, 'k');
  squares(g, ['XXXXXXX', 'XXXXXXX', 'XXXX.XX', 'XoaX.XX'], 2, 12, 2, 1).rect(14, 16, 2, 3, 'X');
});

/* A stone castle */
icon('wolf3d_24', 24, (g) => {
  const wall = (x, y, w, h) => {
    g.box(x, y, w, h, 'z', 'Z').rect(x + w - 2, y + 1, 1, h - 2, 'x');
    for (let i = 2; i < w - 1; i += 3) g.rect(x + i, y, 1, 1, '.').set(x + i, y + 1, 'z');
  };
  wall(7, 9, 10, 14);
  wall(1, 6, 7, 17); wall(16, 6, 7, 17);
  for (const [x, y] of [[2, 14], [4, 17], [3, 20], [17, 13], [19, 16], [18, 19], [9, 13], [13, 12]]) g.rect(x, y, 2, 1, 'X');
  g.rect(4, 10, 1, 3, 'k').rect(19, 10, 1, 3, 'k').box(9, 16, 6, 7, 'z', 'h').set(9, 16, 'Z').set(14, 16, 'Z').rect(11, 17, 1, 6, 'z').set(13, 19, 'y');
  g.rect(11, 1, 1, 9, 'z').poly([[12, 1], [18, 3], [12, 5]], 'r').rect(12, 1, 3, 1, 'r');
});

icon('breakout_24', 24, (g) => {
  squares(g, ['rrrrr', 'ooooo', 'yyyyy', 'GG.GG', 'a...a'], 0, 1, 4, 2);
  g.disc(12.5, 16.5, 2.4, 'k').disc(12.5, 16.5, 1.5, 'w').box(6, 20, 13, 3, 'k', 't');
});

/* A program with no object of its own */
icon('program_24', 24, (g) => {
  g.box(1, 3, 22, 18, 'k', 'w').rect(2, 4, 20, 3, 'b').rect(19, 5, 2, 1, 'w').rect(2, 7, 20, 1, 'k');
  g.rect(4, 10, 9, 1, 'Z').rect(4, 12, 13, 1, 'X').rect(4, 14, 11, 1, 'X').box(15, 17, 6, 3, 'Z', 'W');
});

/* A manual, with a bookmark */
icon('help_24', 24, (g) => {
  g.box(3, 1, 18, 22, 'k', 'b', true).rect(4, 2, 2, 17, 'n').rect(6, 2, 14, 1, 's').rect(4, 19, 16, 3, 'p').rect(5, 20, 15, 1, 'd').rect(4, 18, 16, 1, 'k');
  g.stamp(['.####.', '##..##', '##..##', '....##', '...##.', '..##..', '..##..', '......', '..##..', '..##..'], 10, 5, 'c').rect(6, 19, 3, 5, 'o');
});

icon('about_24', 24, (g) => monitor(g, 2, 1, 20, 22, { screenH: 10, slot: 6 }));

const button = (g, face, line) => g.disc(12, 12, 10.8, line).disc(12, 12, 9.8, face);
icon('reboot_24', 24, (g) => loop(button(g, 'b', 'N'), 12, 12.5, 5.6, 1.7, 'w', 'w', 3));
icon('shutdown_24', 24, (g) => power(button(g, 'r', 'R'), 12, 12.5, 5.6, 1.7, 'w'));

/* ------------------------------------------------------------- the file trees', 16 x 16 */

/* A page, with what's drawn on it or hangs off its lower right corner */
const page16 = (draw) => (g) => draw(page(g, 2, 1, 12, 14));
/* A page in the brand's Paper, with a shaded edge */
const PAPER = { face: 'p', flap: 'e', lo: 'e' };

icon('folder_16', 16, (g) => folder(g, 0, 2, 16, 13, 2, 9));
icon('file_16', 16, page16((g) => g));
icon('cfile_16', 16, page16((g) => g.stamp(['.####.', '##..##', '##....', '##....', '##....', '##..##', '.####.'], 5, 6, 'b')));
icon('hfile_16', 16, page16((g) => g.stamp(['##....', '##....', '#####.', '##..##', '##..##', '##..##', '##..##'], 5, 6, 'q')));
icon('text_16', 16, page16((g) => lines(g, 4, 4, [4, 8, 8, 6, 8], 'Z')));

const GLOBE = [
  '...NNNNN...',
  '..NsNsNsN..',
  '.NsNssNssN.',
  'NNNNNNNNNNN',
  'NsNsssssNsN',
  'NsNsssssNsN',
  'NsNsssssNsN',
  'NNNNNNNNNNN',
  '.NsNssNssN.',
  '..NsNsNsN..',
  '...NNNNN...',
];
icon('html_16', 16, page16((g) => lines(g, 4, 3, [4, 4], 'Z').stamp(GLOBE, 5, 5)));
icon('cfg_16', 16, page16((g) => gear(lines(g, 4, 3, [4, 4], 'Z'), 5, 5, 11, 'x', 'W')));
/* A terminal's screen, with its prompt */
icon('script_16', 16, page16((g) => chevron(lines(g, 4, 3, [4, 4], 'Z').box(5, 6, 11, 9, 'k', 'n'), 7, 8, 3, 1, 'c').rect(11, 12, 3, 1, 'o')));

/* A picture of the sun coming up beside a hill */
icon('image_16', 16, (g) => {
  page(g, 2, 0, 12, 16, PAPER).rect(4, 6, 8, 7, 's');
  sun(g, 4, 6, 8, 6, 3.4, 1, []);
  [1, 1, 1, 2, 3, 4, 4, 3].forEach((up, i) => g.rect(4 + i, 13 - up, 1, up, 'b'));
});

/* ------------------------------------------------------------- Finder's, 32 x 32 */

const page32 = (draw) => (g) => draw(page(g, 4, 1, 23, 30, { fold: 7 }));

icon('folder_32', 32, (g) => folder(g, 1, 4, 30, 24, 4, 16));
icon('text_32', 32, page32((g) => lines(lines(g, 8, 6, [9], 'b'), 8, 11, [15, 13, 15, 14, 15, 8], 'Z', 3)));
icon('cfile_32', 32, page32((g) => g.arc(15.5, 18.5, 6.4, 2.6, 'b', 130, 410)));
/* Programs, and any other file */
icon('bin_32', 32, (g) => {
  g.box(1, 4, 30, 24, 'k', 'w').rect(2, 5, 28, 4, 'b').rect(26, 6, 3, 2, 'w').rect(2, 9, 28, 1, 'k');
  g.rect(5, 13, 12, 1, 'Z').rect(5, 16, 20, 1, 'X').rect(5, 18, 17, 1, 'X').rect(5, 20, 19, 1, 'X').box(20, 23, 8, 3, 'Z', 'W');
});

/* ------------------------------------------------------------- the Editor's buttons, 16 x 16, and 7 x 7 above its file tree */

icon('new_16', 16, (g) => {
  page(g, 3, 0, 12, 15, PAPER);
  g.over(grid(16).rect(1, 10, 8, 2, 'o').rect(4, 7, 2, 8, 'o').outline());
});

icon('save_16', 16, (g) => {
  g.box(1, 1, 14, 14, 'k', 'b').set(14, 1, '.').rect(2, 2, 1, 12, 's').rect(4, 2, 8, 4, 't').rect(9, 2, 2, 3, 'n');
  g.rect(4, 8, 8, 6, 'p').rect(5, 10, 6, 1, 'T').rect(5, 12, 4, 1, 'o');
});

icon('help_16', 16, (g) => {
  g.box(2, 0, 12, 16, 'k', 'b', true).rect(3, 1, 1, 11, 's').rect(3, 12, 10, 1, 'k').rect(3, 13, 10, 2, 'p');
  g.stamp(['.####.', '##..##', '....##', '...##.', '..##..', '......', '..##..'], 5, 3, 'c').rect(4, 13, 2, 3, 'o');
});

icon('refresh_7', 7, (g) => g.stamp([
  '..###.#',
  '.#...##',
  '#...###',
  '#......',
  '#.....#',
  '.#...#.',
  '..###..',
], 0, 0));

/* ------------------------------------------------------------- System Information's, in the brand's colors only, and the login window's computer */

/* A computer in the round. The login window shows the small one, which may have no disk to read. */
icon('computer_icon', 32, (g) => {
  const base = grid(18, 5).rect(0, 0, 18, 5, 'c').rect(1, 2, 2, 2, 'o').rect(9, 1, 7, 1, 'k');
  iso(g, 0, 11, 18, 12, 5, { front: base, side: 'd', top: 'p' });
  const screen = grid(13, 12).rect(0, 0, 13, 12, 'c').rect(1, 1, 11, 8, 'n').rect(1, 7, 3, 2, 'o');
  iso(g, 5, 0, 13, 7, 12, { front: screen, side: 'd', top: 'p' });
}, BUILT_IN);

icon('computer_48', 48, (g) => {
  const base = grid(27, 7).rect(0, 0, 27, 7, 'c').rect(2, 3, 2, 2, 'o').rect(14, 2, 10, 1, 'k');
  iso(g, 0, 17, 27, 18, 7, { front: base, side: 'd', top: 'p' });
  const screen = grid(20, 18).rect(0, 0, 20, 18, 'c').rect(2, 2, 16, 12, 'n').rect(2, 11, 4, 3, 'o');
  iso(g, 7, 0, 20, 11, 18, { front: screen, side: 'd', top: 'p' });
});

/* Two monitors and a cable */
icon('network_32', 32, (g) => {
  const slim = (x, y, w, h) => {
    g.rect(x + (w >> 1) - 2, y + h - 3, 4, 2, 'T').rect(x + (w >> 1) - 4, y + h - 1, 8, 1, 'k');
    g.box(x, y, w, h - 3, 'k', 'c').box(x + 1, y + 1, w - 2, h - 5, 'c', 'n').rect(x + 2, y + h - 6, 3, 1, 'o');
  };
  g.path([[8, 17], [8, 25], [14, 25]], 'T');
  slim(0, 1, 18, 16);
  slim(14, 14, 18, 16);
});

/* A test picture */
icon('screen_32', 32, (g) => {
  g.box(1, 3, 30, 21, 'k', 'c').box(3, 5, 26, 16, 'T', 'n');
  ['w', 's', 't', 'b', 'e', 'd'].forEach((k, i) => g.rect(4 + 4 * i, 6, 4, 10, k));
  g.rect(4, 17, 9, 3, 'o').rect(13, 17, 8, 3, 'T').rect(26, 22, 2, 1, 'b').rect(13, 24, 6, 3, 'T').rect(8, 27, 16, 2, 'k');
});

/* The device list's: a chip, a network socket, and an expansion card for any other device */
icon('bridge_16', 16, (g) => {
  for (let i = 0; i < 4; i++) g.rect(1, 3 + 3 * i, 14, 1, 'T');
  g.box(3, 1, 10, 14, 'k', 'n').rect(5, 6, 6, 1, 'T').rect(5, 8, 4, 1, 'T').set(5, 3, 'c');
});

icon('network_16', 16, (g) => {
  g.box(1, 2, 14, 12, 'k', 't').rect(3, 4, 10, 6, 'k').rect(5, 10, 6, 2, 'k');
  for (const x of [4, 6, 8, 10, 12]) g.rect(x, 4, 1, 2, 'e');
  g.set(2, 12, 'o').set(13, 12, 'b');
});

icon('device_16', 16, (g) => {
  g.box(2, 3, 14, 9, 'k', 'b').rect(3, 4, 12, 1, 's').rect(1, 1, 2, 14, 'k').rect(1, 2, 1, 12, 't').rect(5, 6, 4, 4, 'k');
  g.rect(10, 6, 4, 1, 't').rect(10, 8, 4, 1, 't').rect(5, 12, 9, 2, 'd').rect(9, 12, 1, 2, '.');
});

/* ------------------------------------------------------------- the message boxes', 32 x 32, built into the kernel */

icon('info_32', 32, (g) => {
  g.disc(16, 16, 13.8, 'N').disc(16, 16, 12.8, 'b');
  g.rect(15, 8, 3, 3, 'w').rect(14, 13, 4, 1, 'w').rect(15, 13, 3, 9, 'w').rect(14, 22, 5, 1, 'w');
}, BUILT_IN);

/* Its sides step out a pixel every two rows, so its line is the same width all the way round */
icon('warning_32', 32, (g) => {
  for (let y = 2; y <= 28; y++) { const w = 1 + ((y - 2) >> 1); g.rect(16 - w, y, 2 * w, 1, 'k').rect(17 - w, y, 2 * w - 2, y < 28 ? 1 : 0, 'o'); }
  g.rect(15, 11, 2, 9, 'k').rect(15, 22, 2, 2, 'k');
}, BUILT_IN);

/* An X in a box n across, with strokes t wide */
const cross = (g, x, y, n, t, k) => { for (let i = 0; i <= n - t; i++) g.rect(x + i, y + i, t, 1, k).rect(x + n - t - i, y + i, t, 1, k); return g; };
icon('error_32', 32, (g) => cross(g.disc(16, 16, 13.8, 'R').disc(16, 16, 12.8, 'r'), 9, 10, 14, 3, 'w'), BUILT_IN);

/* ------------------------------------------------------------- the pointer and the placeholder, built into the kernel */

/* The pointer's tip is at (1, 2), VESA_CURSOR_HOTSPOT_X and _Y */
icon('cursor', [16, 21], (g) => g.stamp([
  '................',
  '................',
  '.#..............',
  '.##.............',
  '.#w#............',
  '.#wd#...........',
  '.#wwd#..........',
  '.#wwwd#.........',
  '.#wwwwd#........',
  '.#wwwwwd#.......',
  '.#wwwwwwd#......',
  '.#wwwwwwwd#.....',
  '.#wwwwwwwwd#....',
  '.#wwwwwd#####...',
  '.#www#wd#.......',
  '.#ww##wd#.......',
  '.#w#..#wd#......',
  '.##...#wd#......',
  '.#.....#wd#.....',
  '.......#wd#.....',
  '........##......',
], 0, 0), BUILT_IN);

/* In place of an image that can't be read. lib/graphics.c draws the same one for apps. */
icon('missing_image', 16, page16((g) => cross(g, 4, 6, 7, 2, 'r')), BUILT_IN);
