// Room I — Harbor at First Light.
// Dawn over a working harbor: lighthouse, sailboats, shore houses, a pier
// with crates and a cat, gulls overhead. The lies hide in flags, windows,
// stripes and one gull that never arrived.

import { blob, bunting, circle, cloud, lantern, line, poly, roundRect, sittingCat, skyGradient, text } from '../draw.js';

export const harborDifferences = [
  { id: 'lighthouse-stripe', x: 462, y: 212, label: 'the lighthouse changed its stripes' },
  { id: 'sail-color', x: 208, y: 332, label: 'the middle sail was dyed' },
  { id: 'gull-missing', x: 118, y: 84, label: 'a gull never arrived' },
  { id: 'window-lit', x: 89, y: 248, label: 'a shore window went dark' },
  { id: 'bunting-flag', x: 300, y: 402, label: 'one bunting flag changed colour' },
  { id: 'barrel-missing', x: 448, y: 468, label: 'a barrel rolled away' },
  { id: 'boat-flag', x: 336, y: 254, label: 'the far boat lost its flag' },
  { id: 'lantern-dark', x: 520, y: 392, label: 'the pier lantern went out' },
  { id: 'roof-color', x: 113, y: 214, label: 'a roof was repainted' },
];

function gull(ctx, x, y, s, flap) {
  ctx.strokeStyle = '#f4f1e8';
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 14 * s, y - flap * s);
  ctx.quadraticCurveTo(x - 5 * s, y + 3 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y + 3 * s, x + 14 * s, y - flap * s);
  ctx.stroke();
  blob(ctx, x, y + 1 * s, 5 * s, 3 * s, '#ffffff');
  poly(ctx, [[x + 4 * s, y], [x + 10 * s, y + 1.5 * s], [x + 4 * s, y + 3 * s]], '#f0a13c');
}

function sailboat(ctx, x, y, s, hull, sail, { flag = true, flagColor = '#d9534f' } = {}) {
  // reflection
  blob(ctx, x, y + 16 * s, 34 * s, 5 * s, 'rgba(255,255,255,0.20)');
  // mast and sails
  line(ctx, x, y, x, y - 74 * s, '#5a4230', 3 * s);
  poly(ctx, [[x + 3 * s, y - 72 * s], [x + 3 * s, y - 8 * s], [x + 34 * s, y - 8 * s]], sail);
  poly(ctx, [[x - 3 * s, y - 64 * s], [x - 3 * s, y - 8 * s], [x - 26 * s, y - 8 * s]], '#f7f2e4');
  poly(ctx, [[x + 3 * s, y - 72 * s], [x + 18 * s, y - 40 * s], [x + 3 * s, y - 40 * s]], 'rgba(0,0,0,0.08)');
  if (flag) poly(ctx, [[x, y - 74 * s], [x + 16 * s, y - 69 * s], [x, y - 64 * s]], flagColor);
  // hull
  poly(ctx, [[x - 38 * s, y], [x + 38 * s, y], [x + 26 * s, y + 15 * s], [x - 26 * s, y + 15 * s]], hull);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(x - 38 * s, y - 3 * s, 76 * s, 4 * s);
  circle(ctx, x - 14 * s, y + 7 * s, 3.4 * s, '#f7f2e4');
  circle(ctx, x + 2 * s, y + 7 * s, 3.4 * s, '#f7f2e4');
  circle(ctx, x + 18 * s, y + 7 * s, 3.4 * s, '#f7f2e4');
}

function shoreHouse(ctx, x, y, w, h, wall, roof, litWindows) {
  ctx.fillStyle = wall;
  ctx.fillRect(x, y - h, w, h);
  poly(ctx, [[x - 6, y - h], [x + w + 6, y - h], [x + w / 2, y - h - 26]], roof);
  ctx.fillStyle = '#6b4a33';
  ctx.fillRect(x + w / 2 - 7, y - 30, 14, 30);
  circle(ctx, x + w / 2 + 4, y - 15, 1.8, '#f6c453');
  const cols = Math.max(2, Math.floor(w / 26));
  for (let i = 0; i < cols; i += 1) {
    const wx = x + 9 + i * ((w - 18) / Math.max(1, cols - 1 || 1));
    const lit = litWindows.includes(i);
    ctx.fillStyle = '#4a3626';
    ctx.fillRect(wx - 6, y - h + 14, 12, 16);
    ctx.fillStyle = lit ? '#ffd678' : '#33455c';
    ctx.fillRect(wx - 4, y - h + 16, 8, 12);
    line(ctx, wx, y - h + 16, wx, y - h + 28, '#4a3626', 1.4);
  }
}

export function paintHarbor(ctx, lies, t = 0) {
  const lie = (id) => lies.has(id);
  // sky
  ctx.fillStyle = skyGradient(ctx, [[0, '#7fb2dd'], [0.42, '#c9d9e8'], [0.62, '#f6cf9a'], [0.72, '#f9e3b8']]);
  ctx.fillRect(0, 0, 560, 330);
  // sun and halo
  blob(ctx, 392, 118, 62, 62, 'rgba(255,214,130,0.35)');
  circle(ctx, 392, 118, 34, '#ffdf8e');
  circle(ctx, 392, 118, 27, '#ffeeb8');
  cloud(ctx, 104, 66, 0.9, '#ffffff');
  cloud(ctx, 268, 44, 0.65, '#fdf6ec');
  cloud(ctx, 492, 58, 0.75, '#ffffff');
  cloud(ctx, 176, 118, 0.5, 'rgba(255,248,235,0.9)');
  // gulls
  gull(ctx, 70, 108, 0.9, 6);
  if (!lie('gull-missing')) gull(ctx, 118, 84, 1.05, 8);
  gull(ctx, 168, 128, 0.75, 5);
  gull(ctx, 300, 92, 0.8, 7);
  gull(ctx, 448, 140, 0.65, 4);
  // distant headland
  poly(ctx, [[0, 300], [90, 238], [190, 272], [280, 300]], '#7d94a8');
  poly(ctx, [[0, 300], [90, 238], [140, 262], [120, 300]], '#6b8499');
  // sea
  ctx.fillStyle = skyGradient(ctx, [[0, '#5d93b8'], [0.5, '#3f739c'], [1, '#2c5a80']], 500);
  ctx.fillRect(0, 300, 560, 200);
  // sun path on the water
  for (let i = 0; i < 26; i += 1) {
    const y = 308 + i * 7;
    const w = 26 + i * 3.2;
    const x = 392 + Math.sin(i * 2.7 + t * 0.6) * 12;
    ctx.fillStyle = `rgba(255,220,150,${0.5 - i * 0.014})`;
    roundRect(ctx, x - w / 2, y, w, 3, 1.5);
    ctx.fill();
  }
  // wavelets
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 34; i += 1) {
    const x = ((i * 83) % 540) + 10 + Math.sin(t * 0.8 + i) * 3;
    const y = 316 + ((i * 47) % 150);
    ctx.beginPath();
    ctx.arc(x, y, 9, Math.PI * 1.08, Math.PI * 1.72);
    ctx.stroke();
  }
  // shore houses, left
  poly(ctx, [[0, 330], [210, 330], [190, 300], [0, 300]], '#8a7a63');
  shoreHouse(ctx, 14, 306, 58, 62, '#f2e3c8', '#b5503c', [0, 1]);
  shoreHouse(ctx, 80, 310, 66, 84, '#e8d7ef', lie('roof-color') ? '#3f7d8c' : '#7a4a6e', lie('window-lit') ? [2] : [0, 2]);
  shoreHouse(ctx, 152, 308, 52, 54, '#f6ecd4', '#c97b3f', [1]);
  // boats
  sailboat(ctx, 330, 312, 0.82, '#3f6d8e', '#f2e8d5', { flag: !lie('boat-flag'), flagColor: '#3f9d8c' });
  sailboat(ctx, 196, 366, 1.0, '#b5503c', lie('sail-color') ? '#7fc4bd' : '#f7f2e4', { flagColor: '#f0a13c' });
  sailboat(ctx, 96, 402, 0.72, '#2e5d43', '#f2e8d5', { flagColor: '#d9534f' });
  // lighthouse rocks, right
  poly(ctx, [[398, 500], [420, 352], [500, 330], [548, 380], [560, 500]], '#6e6257');
  poly(ctx, [[420, 352], [500, 330], [520, 420], [452, 470], [420, 420]], '#7d7062');
  blob(ctx, 452, 452, 34, 16, '#5d5247');
  blob(ctx, 524, 470, 30, 14, '#5d5247');
  // lighthouse tower
  const stripe = lie('lighthouse-stripe') ? '#2e7d8c' : '#c94f42';
  const towerX = 462;
  poly(ctx, [[towerX - 26, 344], [towerX + 26, 344], [towerX + 18, 168], [towerX - 18, 168]], '#f7f2e4');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(towerX - 26, 344);
  ctx.lineTo(towerX + 26, 344);
  ctx.lineTo(towerX + 18, 168);
  ctx.lineTo(towerX - 18, 168);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = stripe;
  ctx.fillRect(towerX - 28, 196, 56, 34);
  ctx.fillRect(towerX - 28, 262, 56, 34);
  ctx.fillRect(towerX - 28, 326, 56, 20);
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(towerX + 6, 168, 22, 176);
  ctx.restore();
  // lamp room
  ctx.fillStyle = '#33455c';
  ctx.fillRect(towerX - 15, 138, 30, 30);
  blob(ctx, towerX, 153, 30, 22, 'rgba(255,214,120,0.4)');
  circle(ctx, towerX, 153, 9, '#ffe9a8');
  poly(ctx, [[towerX - 20, 140], [towerX + 20, 140], [towerX, 116]], '#33455c');
  ctx.fillStyle = '#33455c';
  ctx.fillRect(towerX - 22, 166, 44, 6);
  // tower door and window
  roundRect(ctx, towerX - 7, 312, 14, 32, 6);
  ctx.fillStyle = '#4a3626';
  ctx.fill();
  circle(ctx, towerX, 246, 6, '#33455c');
  circle(ctx, towerX, 246, 4, '#ffd678');
  // pier foreground
  poly(ctx, [[0, 500], [0, 440], [430, 420], [560, 448], [560, 500]], '#8a6a4a');
  for (let i = 0; i < 9; i += 1) {
    const y = 442 + i * 7;
    line(ctx, 0, y + i * 1.5, 560, y + 8, 'rgba(70,48,30,0.35)', 2);
  }
  for (let i = 0; i < 12; i += 1) {
    line(ctx, 24 + i * 46, 438 + (i % 3) * 4, 18 + i * 46, 500, 'rgba(70,48,30,0.28)', 2);
  }
  // pier posts and rope
  for (const px of [36, 150, 264, 378]) {
    ctx.fillStyle = '#5f4630';
    ctx.fillRect(px, 398, 9, 48);
    circle(ctx, px + 4.5, 398, 6, '#6e543a');
  }
  bunting(ctx, 40, 404, 154, 402, ['#d9534f', '#f6c453', '#3f9d8c', '#7fb2dd'], 20, 18);
  bunting(ctx, 154, 402, 268, 400, ['#f6c453', '#3f9d8c', '#d9534f', '#7fb2dd'], 20, 18);
  bunting(ctx, 268, 400, 382, 402, ['#3f9d8c', '#7fb2dd', '#f6c453', '#d9534f'], 20, 18,
    -1, lie('bunting-flag') ? 1 : -1, '#8e5ea2');
  // crates, barrels, coiled rope
  function crate(x, y, s, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y - 34 * s, 38 * s, 34 * s);
    ctx.strokeStyle = 'rgba(70,48,30,0.55)';
    ctx.lineWidth = 2.4 * s;
    ctx.strokeRect(x + 2, y - 32 * s, 34 * s, 30 * s);
    line(ctx, x, y - 34 * s, x + 38 * s, y, 'rgba(70,48,30,0.4)', 2.4 * s);
    line(ctx, x + 38 * s, y - 34 * s, x, y, 'rgba(70,48,30,0.4)', 2.4 * s);
  }
  crate(56, 486, 1, '#b98a5a');
  crate(98, 490, 0.8, '#a67c52');
  crate(72, 452, 0.72, '#c49a68');
  function barrel(x, y, s) {
    blob(ctx, x, y - 20 * s, 17 * s, 21 * s, '#8a5f3d');
    ctx.fillStyle = '#75502f';
    ctx.fillRect(x - 17 * s, y - 32 * s, 34 * s, 5 * s);
    ctx.fillRect(x - 17 * s, y - 14 * s, 34 * s, 5 * s);
    blob(ctx, x, y - 40 * s, 15 * s, 5 * s, '#a67c52');
  }
  barrel(404, 492, 1);
  if (!lie('barrel-missing')) barrel(448, 496, 0.92);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(316, 480, 30, 10, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(316, 478, 19, 6.5, 0, 0, Math.PI * 2);
  ctx.stroke();
  // life ring on a post
  circle(ctx, 150, 428, 15, '#f7f2e4');
  circle(ctx, 150, 428, 8, '#8a6a4a');
  for (const a of [0.4, 1.9, 3.5, 5.1]) {
    blob(ctx, 150 + Math.cos(a) * 12, 428 + Math.sin(a) * 12, 6, 6, '#d9534f');
  }
  // lantern post and the harbor cat
  line(ctx, 520, 452, 520, 398, '#33455c', 5);
  lantern(ctx, 520, 392, 1, '#ffd678', !lie('lantern-dark'));
  sittingCat(ctx, 238, 492, 0.95, { fur: '#e08a4c', belly: '#f2c49b', tailUp: true });
  text(ctx, 'PIER 9', 486, 486, { size: 13, color: 'rgba(247,242,228,0.75)', font: 'Georgia, serif' });
}
