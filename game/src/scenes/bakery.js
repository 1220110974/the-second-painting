// Room II — Mabel's Bakery, Tuesday.
// A warm interior: shelves of jars and loaves, a glass-domed counter of
// cakes, a chalk menu, a wall clock, hanging lamps and the shop cat asleep
// in the window. The lies are small and domestic: a cherry, a price, an hour.

import { blob, bunting, circle, lantern, line, poly, roundRect, sittingCat, skyGradient, text } from '../draw.js';

export const bakeryDifferences = [
  { id: 'clock-time', x: 470, y: 92, label: 'the clock tells a different hour' },
  { id: 'cherry-missing', x: 196, y: 318, label: 'the cherry left the cake' },
  { id: 'menu-price', x: 132, y: 143, label: 'a menu price crept up' },
  { id: 'jar-color', x: 322, y: 172, label: 'a jam jar changed flavour' },
  { id: 'cat-bow', x: 488, y: 258, label: "the cat's bow changed colour" },
  { id: 'lamp-dark', x: 282, y: 84, label: 'a hanging lamp went out' },
  { id: 'bread-count', x: 404, y: 258, label: 'a loaf was sold' },
  { id: 'flower-color', x: 52, y: 336, label: 'the window flowers changed colour' },
  { id: 'oven-glow', x: 486, y: 446, label: 'the oven fire died down' },
];

function jar(ctx, x, y, w, h, fill, lid = '#8a5f3d') {
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  roundRect(ctx, x - w / 2, y - h, w, h, 5);
  ctx.fill();
  ctx.fillStyle = fill;
  roundRect(ctx, x - w / 2 + 3, y - h + 9, w - 6, h - 12, 4);
  ctx.fill();
  ctx.fillStyle = lid;
  roundRect(ctx, x - w / 2 - 1, y - h - 6, w + 2, 8, 3);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.fillRect(x - w / 2 + 5, y - h + 12, 4, h - 20);
  // label
  ctx.fillStyle = '#f7ecd2';
  roundRect(ctx, x - 9, y - h / 2 - 7, 18, 14, 2);
  ctx.fill();
  circle(ctx, x, y - h / 2, 4, fill);
}

function loaf(ctx, x, y, w, tone = '#d99a55') {
  blob(ctx, x, y - w * 0.22, w / 2, w * 0.3, tone);
  blob(ctx, x, y - w * 0.3, w * 0.42, w * 0.24, '#e8b06e');
  ctx.strokeStyle = 'rgba(140,90,40,0.7)';
  ctx.lineWidth = 2.4;
  for (const dx of [-0.22, 0, 0.22]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * w - 5, y - w * 0.44);
    ctx.quadraticCurveTo(x + dx * w, y - w * 0.52, x + dx * w + 5, y - w * 0.42);
    ctx.stroke();
  }
}

function cake(ctx, x, y, w, layers, cherry = true) {
  // stand
  line(ctx, x, y, x, y - 14, '#9aa3ad', 4);
  blob(ctx, x, y + 2, w * 0.42, 5, '#b9c0c8');
  blob(ctx, x, y - 14, w * 0.58, 6, '#d7dde3');
  let cy = y - 16;
  for (const [lw, lh, color, icing] of layers) {
    ctx.fillStyle = color;
    roundRect(ctx, x - lw / 2, cy - lh, lw, lh, 4);
    ctx.fill();
    ctx.fillStyle = icing;
    roundRect(ctx, x - lw / 2, cy - lh, lw, 9, 4);
    ctx.fill();
    for (let i = 0; i < 5; i += 1) {
      blob(ctx, x - lw / 2 + 8 + i * ((lw - 16) / 4), cy - lh + 10, 5, 6, icing);
    }
    cy -= lh;
  }
  if (cherry) {
    circle(ctx, x, cy - 6, 7, '#c22f42');
    circle(ctx, x - 2.4, cy - 8.4, 2.4, 'rgba(255,255,255,0.85)');
    ctx.strokeStyle = '#4a6e3a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, cy - 12);
    ctx.quadraticCurveTo(x + 6, cy - 20, x + 11, cy - 19);
    ctx.stroke();
  }
  return cy;
}

export function paintBakery(ctx, lies, t = 0) {
  const lie = (id) => lies.has(id);
  // wall and wainscot
  ctx.fillStyle = skyGradient(ctx, [[0, '#f3dfc2'], [0.7, '#eecfa8'], [1, '#e3bd8d']]);
  ctx.fillRect(0, 0, 560, 500);
  ctx.fillStyle = 'rgba(190,140,90,0.18)';
  for (let x = 18; x < 560; x += 44) ctx.fillRect(x, 0, 16, 356);
  ctx.fillStyle = '#9c6b46';
  ctx.fillRect(0, 350, 560, 8);
  // tiled floor
  ctx.fillStyle = '#c98d5f';
  ctx.fillRect(0, 358, 560, 142);
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 10; col += 1) {
      if ((row + col) % 2 === 0) {
        ctx.fillStyle = 'rgba(247,236,210,0.55)';
        const y = 358 + row * 29;
        poly(ctx, [[col * 62 - row * 8, y + 29], [col * 62 + 31 - row * 8, y], [col * 62 + 62 - row * 8, y + 29], [col * 62 + 31 - row * 8, y + 58]], 'rgba(247,236,210,0.4)');
      }
    }
  }
  // window, right, with street view and sleeping cat on the sill
  ctx.fillStyle = '#7a5233';
  roundRect(ctx, 424, 118, 116, 196, 8);
  ctx.fill();
  ctx.fillStyle = skyGradient(ctx, [[0, '#a8cbe4'], [1, '#f6dcae']], 320);
  ctx.fillRect(432, 126, 100, 160);
  circle(ctx, 500, 152, 17, '#ffe9a8');
  poly(ctx, [[432, 286], [432, 238], [468, 218], [500, 238], [532, 228], [532, 286]], '#8fa8b8');
  poly(ctx, [[446, 286], [446, 250], [466, 238], [486, 250], [486, 286]], '#c97b5a');
  ctx.fillStyle = '#7a5233';
  ctx.fillRect(478, 126, 6, 160);
  ctx.fillRect(432, 202, 100, 6);
  // awning over window
  for (let i = 0; i < 6; i += 1) {
    poly(ctx, [[420 + i * 21, 118], [441 + i * 21, 118], [446 + i * 21, 142], [415 + i * 21, 142]], i % 2 ? '#f7ecd2' : '#c2543f');
  }
  ctx.fillStyle = '#8a5f3d';
  ctx.fillRect(418, 310, 128, 10);
  // cat asleep curled on sill — drawn sitting with bow, eyes shut
  sittingCat(ctx, 486, 314, 0.82, { fur: '#4a4a58', belly: '#6a6a7a', bow: lie('cat-bow') ? '#3f9d8c' : '#d9536e', eyesClosed: true, tailUp: false });
  // chalk menu board, left
  ctx.fillStyle = '#6e4a2f';
  roundRect(ctx, 26, 58, 132, 176, 6);
  ctx.fill();
  ctx.fillStyle = '#2f3a36';
  roundRect(ctx, 34, 66, 116, 160, 4);
  ctx.fill();
  text(ctx, 'TODAY', 92, 88, { size: 17, color: '#f6e8c8' });
  line(ctx, 52, 102, 132, 102, 'rgba(246,232,200,0.6)', 1.6);
  const menu = [
    ['Sourdough', '4'],
    ['Cardamom bun', lie('menu-price') ? '7' : '5'],
    ['Plum tart', '6'],
    ['Seed loaf', '4'],
    ['Cocoa', '3'],
  ];
  menu.forEach(([name, price], i) => {
    const y = 122 + i * 21;
    text(ctx, name, 44, y, { size: 12.5, color: '#eef0e4', align: 'left', weight: 'normal' });
    text(ctx, price, 140, y, { size: 13, color: '#ffd678', align: 'right' });
  });
  // bunting across the top
  bunting(ctx, 168, 34, 416, 30, ['#d9536e', '#f6c453', '#3f9d8c', '#e88ca0'], 30, 20);
  // hanging lamps
  for (const [lx, id] of [[212, null], [282, 'lamp-dark'], [352, null]]) {
    line(ctx, lx, 0, lx, 56, '#5a4630', 2.4);
    const lit = !(id && lie(id));
    if (lit) blob(ctx, lx, 84, 34, 30, 'rgba(255,205,110,0.32)');
    poly(ctx, [[lx - 24, 82], [lx + 24, 82], [lx + 10, 54], [lx - 10, 54]], '#3f6d5e');
    circle(ctx, lx, 86, 8, lit ? '#ffe9a8' : '#6a6257');
  }
  // wall clock
  circle(ctx, 470, 92, 34, '#6e4a2f');
  circle(ctx, 470, 92, 29, '#f9f1dc');
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 470 + Math.sin(a) * 23, 92 - Math.cos(a) * 23, i % 3 === 0 ? 2.6 : 1.5, '#5a4630');
  }
  const hourAngle = ((lie('clock-time') ? 4.15 : 9.15) / 12) * Math.PI * 2;
  const minAngle = (0.15) * Math.PI * 2;
  line(ctx, 470, 92, 470 + Math.sin(hourAngle) * 15, 92 - Math.cos(hourAngle) * 15, '#2b2118', 4);
  line(ctx, 470, 92, 470 + Math.sin(minAngle) * 22, 92 - Math.cos(minAngle) * 22, '#2b2118', 2.6);
  circle(ctx, 470, 92, 3.4, '#c2543f');
  // shelves with jars and loaves
  function shelf(y) {
    ctx.fillStyle = '#8a5f3d';
    ctx.fillRect(176, y, 236, 9);
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(176, y + 9, 236, 5);
    poly(ctx, [[190, y + 14], [206, y + 14], [190, y + 30]], '#6e4a2f');
    poly(ctx, [[398, y + 14], [382, y + 14], [398, y + 30]], '#6e4a2f');
  }
  shelf(196);
  jar(ctx, 206, 196, 34, 52, '#c22f42');
  jar(ctx, 250, 196, 30, 44, '#e8913a');
  jar(ctx, 290, 196, 34, 56, '#7a4a8e');
  jar(ctx, 322, 196, 30, 46, lie('jar-color') ? '#3f9d8c' : '#d9536e');
  jar(ctx, 358, 196, 28, 42, '#e8c53a');
  jar(ctx, 392, 196, 32, 50, '#8e3a5a');
  shelf(272);
  loaf(ctx, 214, 272, 62);
  loaf(ctx, 282, 272, 56, '#c98a48');
  loaf(ctx, 344, 272, 62);
  if (!lie('bread-count')) loaf(ctx, 404, 272, 50, '#e0a55c');
  // croissants on a tray
  ctx.fillStyle = '#b9c0c8';
  roundRect(ctx, 196, 306, 92, 8, 4);
  ctx.fill();
  for (const cx of [216, 242, 268]) {
    ctx.strokeStyle = '#d99a55';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, 302, 11, Math.PI * 0.15, Math.PI * 0.95);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(140,90,40,0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, 302, 11, Math.PI * 0.4, Math.PI * 0.7);
    ctx.stroke();
  }
  // counter with glass dome cakes
  ctx.fillStyle = '#7a5233';
  roundRect(ctx, 30, 402, 372, 98, 6);
  ctx.fill();
  ctx.fillStyle = '#96683f';
  ctx.fillRect(30, 402, 372, 14);
  for (let i = 0; i < 4; i += 1) {
    ctx.strokeStyle = 'rgba(60,40,22,0.5)';
    ctx.lineWidth = 2;
    roundRect(ctx, 48 + i * 90, 428, 72, 56, 4);
    ctx.stroke();
  }
  text(ctx, "MABEL'S", 216, 458, { size: 19, color: 'rgba(247,236,210,0.85)' });
  // cakes on the counter
  cake(ctx, 104, 402, 92, [[84, 34, '#8a5a3a', '#f6e3ee'], [62, 28, '#a06a42', '#ffffff']], true);
  cake(ctx, 196, 402, 96, [[88, 36, '#f2d8a8', '#e88ca0'], [64, 28, '#f7e6c0', '#f6c9d8']], !lie('cherry-missing'));
  cake(ctx, 292, 402, 88, [[80, 32, '#5a3a2e', '#7a4a3a'], [58, 26, '#6e4636', '#a9714b']], true);
  // glass dome over the middle cake
  ctx.fillStyle = 'rgba(200,228,240,0.20)';
  ctx.beginPath();
  ctx.arc(196, 402, 62, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,195,215,0.75)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(196, 402, 62, Math.PI, 0);
  ctx.stroke();
  circle(ctx, 196, 336, 6, '#9aa3ad');
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(196, 402, 52, Math.PI * 1.18, Math.PI * 1.42);
  ctx.stroke();
  // cupcake row
  for (let i = 0; i < 4; i += 1) {
    const x = 352 + i * 0;
    void x;
  }
  for (const [x, icing] of [[356, '#e88ca0'], [382, '#a8d8c8']]) {
    poly(ctx, [[x - 13, 402], [x + 13, 402], [x + 9, 376], [x - 9, 376]], '#c98d5f');
    blob(ctx, x, 372, 15, 11, icing);
    circle(ctx, x, 360, 4.6, '#c22f42');
  }
  // potted flowers, left foreground
  poly(ctx, [[30, 402], [74, 402], [66, 362], [38, 362]], '#b5503c');
  ctx.fillStyle = '#9c4230';
  ctx.fillRect(27, 356, 50, 10);
  const flower = lie('flower-color') ? '#7fb2dd' : '#e88ca0';
  for (const [fx, fy] of [[38, 336], [52, 322], [66, 338], [45, 348], [60, 350]]) {
    line(ctx, 52, 360, fx, fy + 6, '#4a7d4f', 2.6);
    for (let p = 0; p < 5; p += 1) {
      const a = (p / 5) * Math.PI * 2;
      blob(ctx, fx + Math.cos(a) * 6, fy + Math.sin(a) * 6, 5.4, 5.4, flower);
    }
    circle(ctx, fx, fy, 3.6, '#f6c453');
  }
  blob(ctx, 36, 352, 10, 6, '#5d9463');
  blob(ctx, 68, 354, 10, 6, '#5d9463');
  // brick oven, right foreground
  ctx.fillStyle = '#a85f45';
  roundRect(ctx, 428, 356, 116, 144, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,45,30,0.45)';
  ctx.lineWidth = 2;
  for (let y = 376; y < 496; y += 20) line(ctx, 432, y, 540, y, 'rgba(90,45,30,0.35)', 2);
  for (let x = 452; x < 540; x += 28) line(ctx, x, 360, x, 496, 'rgba(90,45,30,0.25)', 2);
  ctx.fillStyle = '#3a2a22';
  ctx.beginPath();
  ctx.arc(486, 440, 40, Math.PI, 0);
  ctx.lineTo(526, 486);
  ctx.lineTo(446, 486);
  ctx.closePath();
  ctx.fill();
  if (!lie('oven-glow')) {
    blob(ctx, 486, 462, 30, 20, 'rgba(255,150,60,0.55)');
    for (const [fx, fh, fc] of [[466, 30, '#f07830'], [486, 40, '#f6a83c'], [506, 28, '#f07830']]) {
      const flick = Math.sin(t * 6 + fx) * 3;
      poly(ctx, [[fx - 9, 482], [fx + 9, 482], [fx + flick, 482 - fh]], fc);
    }
    blob(ctx, 486, 480, 24, 7, '#ffd678');
  } else {
    blob(ctx, 486, 476, 22, 8, 'rgba(120,110,100,0.7)');
    blob(ctx, 472, 470, 9, 6, 'rgba(150,140,130,0.6)');
    blob(ctx, 500, 472, 8, 5, 'rgba(150,140,130,0.6)');
  }
  // peel (long-handled paddle) leaning by the oven
  line(ctx, 420, 496, 446, 404, '#8a5f3d', 5);
  blob(ctx, 449, 396, 15, 11, '#c9a86a');
  // flour sack
  blob(ctx, 404, 478, 24, 22, '#e8dcc2');
  roundRect(ctx, 388, 448, 32, 16, 6);
  ctx.fillStyle = '#d9c9a4';
  ctx.fill();
  text(ctx, 'FLOUR', 404, 480, { size: 10, color: '#8a6a4a' });
  // small lantern on the counter end
  lantern(ctx, 44, 384, 0.8);
}
