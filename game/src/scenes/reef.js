// Room V — The Glass Reef.
// Under water: coral towers, a turtle, jellyfish, a school of fish, a
// treasure chest and a diver's lost anchor. The lies swim: a stripe, a
// gem, a tentacle's glow.

import { blob, circle, line, poly, roundRect, skyGradient, text } from '../draw.js';

export const reefDifferences = [
  { id: 'turtle-spot', x: 330, y: 154, label: 'the turtle lost a shell spot' },
  { id: 'chest-gems', x: 452, y: 408, label: 'the chest lost its gems' },
  { id: 'fish-color', x: 150, y: 150, label: 'a fish changed its stripes' },
  { id: 'jellyfish-missing', x: 478, y: 120, label: 'a jellyfish drifted away' },
  { id: 'starfish-missing', x: 96, y: 452, label: 'the starfish walked off' },
  { id: 'coral-color', x: 72, y: 388, label: 'a coral changed colour' },
  { id: 'bubble-count', x: 238, y: 300, label: 'a bubble popped' },
  { id: 'anchor-rope', x: 512, y: 262, label: "the anchor's rope snapped" },
  { id: 'seahorse-missing', x: 188, y: 392, label: 'the seahorse hid' },
];

function fish(ctx, x, y, s, body, stripe, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  // tail
  poly(ctx, [[-16, 0], [-30, -13], [-30, 13]], stripe);
  // body
  blob(ctx, 0, 0, 21, 13, body);
  // stripes
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, 0, 21, 13, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = stripe;
  ctx.fillRect(-8, -14, 7, 28);
  ctx.fillRect(4, -14, 6, 28);
  ctx.restore();
  // fin
  poly(ctx, [[-2, -11], [8, -20], [10, -9]], stripe);
  blob(ctx, 2, 6, 8, 5, stripe);
  circle(ctx, 13, -3, 3.2, '#ffffff');
  circle(ctx, 14, -3, 1.8, '#1c2a33');
  ctx.strokeStyle = 'rgba(28,42,51,0.6)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(18, 3, 3.4, Math.PI * 0.3, Math.PI * 0.9);
  ctx.stroke();
  ctx.restore();
}

function coralBranch(ctx, x, y, s, color, tip) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const branches = [
    [0, 0, -6, -52, 11], [-4, -30, -30, -58, 8], [-2, -38, 20, -66, 8],
    [-26, -52, -40, -78, 6], [16, -60, 30, -84, 6], [-6, -50, -8, -86, 7],
  ];
  for (const [x1, y1, x2, y2, w] of branches) {
    ctx.lineWidth = w * s;
    ctx.beginPath();
    ctx.moveTo(x + x1 * s, y + y1 * s);
    ctx.quadraticCurveTo(x + (x1 + x2) / 2 * s, y + (y1 + y2) / 2 * s - 6 * s, x + x2 * s, y + y2 * s);
    ctx.stroke();
    circle(ctx, x + x2 * s, y + y2 * s, w * 0.42 * s, tip);
  }
}

function jellyfish(ctx, x, y, s, color, t, phase) {
  const pulse = 1 + Math.sin(t * 2 + phase) * 0.07;
  blob(ctx, x, y, 30 * s, 26 * s, 'rgba(255,255,255,0.10)');
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 24 * s * pulse, 20 * s, 0, Math.PI, 0);
  ctx.quadraticCurveTo(x + 12 * s, y + 10 * s, x, y + 6 * s);
  ctx.quadraticCurveTo(x - 12 * s, y + 10 * s, x - 24 * s * pulse, y);
  ctx.closePath();
  ctx.fill();
  blob(ctx, x - 8 * s, y - 10 * s, 8 * s, 6 * s, 'rgba(255,255,255,0.55)');
  circle(ctx, x + 6 * s, y - 6 * s, 3 * s, 'rgba(255,255,255,0.4)');
  // tentacles
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4 * s;
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i += 1) {
    const tx = x + i * 9 * s;
    ctx.beginPath();
    ctx.moveTo(tx, y + 7 * s);
    ctx.bezierCurveTo(
      tx + Math.sin(t * 2 + phase + i) * 7 * s, y + 26 * s,
      tx - Math.sin(t * 2 + phase + i) * 7 * s, y + 44 * s,
      tx + Math.sin(t * 1.6 + phase + i * 2) * 6 * s, y + 62 * s,
    );
    ctx.stroke();
  }
}

function seaweed(ctx, x, y, h, color, t, phase) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (const [dx, w, lean] of [[-10, 7, -14], [0, 9, 6], [11, 6, 18]]) {
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x + dx, y);
    ctx.bezierCurveTo(
      x + dx + Math.sin(t + phase) * 8, y - h * 0.4,
      x + dx + lean + Math.cos(t * 0.8 + phase) * 10, y - h * 0.7,
      x + dx + lean * 1.4 + Math.sin(t * 1.2 + phase) * 8, y - h,
    );
    ctx.stroke();
  }
}

export function paintReef(ctx, lies, t = 0) {
  const lie = (id) => lies.has(id);
  // water
  ctx.fillStyle = skyGradient(ctx, [[0, '#7fd4d8'], [0.35, '#3fa8c8'], [0.75, '#22739c'], [1, '#185a80']]);
  ctx.fillRect(0, 0, 560, 500);
  // god rays
  for (let i = 0; i < 5; i += 1) {
    const x = 40 + i * 118 + Math.sin(t * 0.3 + i) * 8;
    poly(ctx, [[x, 0], [x + 44, 0], [x + 96, 500], [x + 6, 500]], 'rgba(255,255,220,0.10)');
  }
  // surface shimmer
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 12; i += 1) {
    const x = (i * 53 + Math.sin(t + i) * 6) % 560;
    ctx.beginPath();
    ctx.arc(x, 8, 16, Math.PI * 1.1, Math.PI * 1.7);
    ctx.stroke();
  }
  // distant reef silhouettes
  poly(ctx, [[0, 500], [0, 330], [70, 290], [130, 350], [180, 500]], 'rgba(24,80,110,0.55)');
  poly(ctx, [[560, 500], [560, 310], [490, 272], [430, 348], [396, 500]], 'rgba(24,80,110,0.5)');
  // sandy floor
  poly(ctx, [[0, 500], [0, 448], [150, 428], [330, 442], [470, 430], [560, 450], [560, 500]], '#e8d5a8');
  poly(ctx, [[0, 500], [0, 472], [200, 456], [420, 466], [560, 476], [560, 500]], '#dcc491');
  for (let i = 0; i < 26; i += 1) {
    const x = (i * 71) % 548 + 6;
    const y = 452 + ((i * 29) % 42);
    blob(ctx, x, y, 7, 3, 'rgba(180,150,100,0.5)');
  }
  // shells
  for (const [x, y, c] of [[150, 478, '#f2c9d8'], [286, 486, '#f7ecd2'], [392, 480, '#e8b4c8']]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, 11, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,110,120,0.6)';
    ctx.lineWidth = 1.6;
    for (const a of [-0.6, -0.25, 0.1, 0.45]) line(ctx, x, y, x + Math.sin(a) * 11, y - Math.cos(a) * 11, 'rgba(160,110,120,0.6)', 1.6);
  }
  // coral towers
  coralBranch(ctx, 76, 452, 1.15, lie('coral-color') ? '#8e6ec8' : '#e86a8a', '#ffc9d8');
  coralBranch(ctx, 128, 466, 0.8, '#f08c5a', '#ffd9b8');
  coralBranch(ctx, 500, 458, 0.95, '#e86a8a', '#ffc9d8');
  // brain coral and anemone
  blob(ctx, 196, 462, 34, 22, '#c97bb8');
  ctx.strokeStyle = 'rgba(120,60,110,0.6)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.ellipse(196, 462 - i * 2, 28 - i * 6, 16 - i * 3.4, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
  }
  for (let i = 0; i < 14; i += 1) {
    const a = (i / 14) * Math.PI - Math.PI;
    const x = 262 + Math.cos(a) * 20;
    const y = 466 + Math.sin(a) * 10;
    line(ctx, 262, 470, x, y - 12, '#7fd4a8', 4);
    circle(ctx, x, y - 13, 3.6, '#b8f0d0');
  }
  blob(ctx, 262, 472, 22, 9, '#4a9d74');
  // seaweed
  seaweed(ctx, 36, 470, 128, '#2e7d5e', t, 0);
  seaweed(ctx, 532, 474, 142, '#2e7d5e', t, 2);
  seaweed(ctx, 352, 472, 84, '#3a9468', t, 4);
  // starfish
  if (!lie('starfish-missing')) {
    ctx.save();
    ctx.translate(96, 452);
    ctx.rotate(0.4);
    ctx.fillStyle = '#f08c3a';
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 24 : 10.5;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    for (const [dx, dy] of [[0, 0], [0, -13], [11, 6], [-11, 6], [7, -6], [-7, -6]]) {
      circle(ctx, dx, dy, 2.6, '#ffd9a8');
    }
    ctx.restore();
  }
  // seahorse in the weed
  if (!lie('seahorse-missing')) {
    const sx = 188;
    const sy = 392 + Math.sin(t * 1.3) * 4;
    ctx.strokeStyle = '#f2c94c';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy - 34);
    ctx.bezierCurveTo(sx + 16, sy - 16, sx + 14, sy + 12, sx - 2, sy + 24);
    ctx.bezierCurveTo(sx - 16, sy + 34, sx - 4, sy + 48, sx + 8, sy + 42);
    ctx.stroke();
    blob(ctx, sx + 4, sy - 40, 11, 9, '#f2c94c');
    poly(ctx, [[sx + 12, sy - 42], [sx + 28, sy - 38], [sx + 12, sy - 34]], '#e8b83a');
    circle(ctx, sx + 7, sy - 43, 2.6, '#1c2a33');
    poly(ctx, [[sx - 6, sy - 48], [sx - 12, sy - 60], [sx + 2, sy - 50]], '#e8913a');
    blob(ctx, sx - 12, sy - 4, 10, 14, 'rgba(232,145,58,0.8)');
    ctx.strokeStyle = 'rgba(160,110,30,0.7)';
    ctx.lineWidth = 2.2;
    for (const dy of [-22, -8, 6, 18]) {
      ctx.beginPath();
      ctx.arc(sx + 4, sy + dy, 9, Math.PI * 0.2, Math.PI * 0.85);
      ctx.stroke();
    }
  }
  // treasure chest
  const chx = 452;
  const chy = 462;
  ctx.fillStyle = '#6e4a2f';
  roundRect(ctx, chx - 46, chy - 34, 92, 36, 5);
  ctx.fill();
  ctx.fillStyle = '#7d5638';
  ctx.beginPath();
  ctx.arc(chx, chy - 34, 46, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  // gold spilling from the seam
  blob(ctx, chx, chy - 36, 40, 9, '#f6c453');
  for (const dx of [-28, -12, 4, 20, 32]) circle(ctx, chx + dx, chy - 40 - Math.abs(dx) * 0.12, 6.4, '#ffd678');
  if (!lie('chest-gems')) {
    poly(ctx, [[chx - 18, chy - 52], [chx - 10, chy - 62], [chx - 2, chy - 52], [chx - 10, chy - 44]], '#e83a5a');
    poly(ctx, [[chx + 8, chy - 50], [chx + 15, chy - 59], [chx + 22, chy - 50], [chx + 15, chy - 43]], '#3ad8a8');
    poly(ctx, [[chx + 24, chy - 44], [chx + 30, chy - 51], [chx + 36, chy - 44], [chx + 30, chy - 38]], '#5aa8ff');
  }
  ctx.fillStyle = '#4a4238';
  ctx.fillRect(chx - 46, chy - 38, 92, 7);
  ctx.fillRect(chx - 8, chy - 62, 16, 64);
  roundRect(ctx, chx - 11, chy - 34, 22, 24, 4);
  ctx.fillStyle = '#c9a83a';
  ctx.fill();
  circle(ctx, chx, chy - 24, 4.6, '#5a4630');
  // coins on the sand
  for (const [dx, dy] of [[-58, 4], [-48, 10], [54, 6], [64, 12], [40, 12]]) {
    blob(ctx, chx + dx, chy + dy, 8, 4, '#f6c453');
  }
  // anchor, right
  const ax = 520;
  const ay = 372;
  ctx.strokeStyle = '#3d4a55';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  line(ctx, ax, ay - 52, ax, ay + 34, '#3d4a55', 8);
  line(ctx, ax - 22, ay - 34, ax + 22, ay - 34, '#3d4a55', 7);
  ctx.beginPath();
  ctx.arc(ax, ay + 6, 30, Math.PI * 0.12, Math.PI * 0.88);
  ctx.stroke();
  poly(ctx, [[ax - 34, ay + 16], [ax - 18, ay + 30], [ax - 36, ay + 34]], '#3d4a55');
  poly(ctx, [[ax + 34, ay + 16], [ax + 18, ay + 30], [ax + 36, ay + 34]], '#3d4a55');
  ctx.strokeStyle = '#5a6a75';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(ax, ay - 62, 10, 0, Math.PI * 2);
  ctx.stroke();
  if (!lie('anchor-rope')) {
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(ax, ay - 70);
    ctx.bezierCurveTo(ax - 26, ay - 104, ax + 14, ay - 132, ax - 6, ay - 168);
    ctx.stroke();
  }
  // turtle, centre top
  const tux = 330 + Math.sin(t * 0.45) * 10;
  const tuy = 176 + Math.cos(t * 0.6) * 6;
  // flippers
  blob(ctx, tux - 52, tuy + 26, 26, 11, '#5a9468');
  blob(ctx, tux + 48, tuy + 28, 24, 10, '#5a9468');
  blob(ctx, tux - 40, tuy - 30, 22, 10, '#6aa87a');
  // head
  blob(ctx, tux + 78, tuy - 6, 19, 15, '#7ab88a');
  circle(ctx, tux + 86, tuy - 11, 3.4, '#1c2a33');
  blob(ctx, tux + 90, tuy + 1, 5, 3.4, 'rgba(232,140,160,0.7)');
  ctx.strokeStyle = '#3a6e4a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(tux + 88, tuy + 2, 5, Math.PI * 0.15, Math.PI * 0.7);
  ctx.stroke();
  // shell
  blob(ctx, tux, tuy, 66, 44, '#3f7d54');
  blob(ctx, tux, tuy - 6, 58, 36, '#4a9468');
  const shellSpots = [[-34, -14, 13], [0, -24, 15], [34, -14, 13], [-18, 8, 12], [18, 8, 12], [0, -2, 11]];
  shellSpots.forEach(([dx, dy, r], i) => {
    if (i === 1 && lie('turtle-spot')) return;
    blob(ctx, tux + dx, tuy + dy, r, r * 0.78, '#2e5d43');
    blob(ctx, tux + dx, tuy + dy, r * 0.62, r * 0.46, '#5aa87a');
  });
  blob(ctx, tux, tuy + 34, 50, 12, '#e8dcc0');
  // fish school
  const school = [
    [96, 118, 0.9, '#f2a03a', '#d9536e'], [150, 150, 1.05, '#f6c453', null],
    [104, 186, 0.85, '#5aa8ff', '#2e5d9e'], [196, 104, 0.8, '#f2a03a', '#d9536e'],
    [216, 196, 0.9, '#7fd4a8', '#2e7d5e'], [70, 240, 0.75, '#e88ca0', '#b5507a'],
    [428, 246, 0.85, '#f6c453', '#e8913a'], [472, 282, 0.75, '#5aa8ff', '#2e5d9e'],
  ];
  school.forEach(([x, y, s, body, stripe], i) => {
    const swim = Math.sin(t * 1.1 + i * 1.8) * 7;
    const flip = x > 380 ? -1 : 1;
    const stripeColor = stripe || (lie('fish-color') ? '#3a9468' : '#e86a3a');
    fish(ctx, x + swim, y + Math.cos(t * 1.4 + i) * 4, s, body, stripeColor, flip);
  });
  // jellyfish — the big pink one is a lie away from leaving
  if (!lie('jellyfish-missing')) {
    jellyfish(ctx, 478, 120 + Math.sin(t * 0.8) * 6, 0.95, 'rgba(232,140,200,0.85)', t, 0);
  }
  jellyfish(ctx, 408, 84 + Math.cos(t * 0.7) * 5, 0.68, 'rgba(150,180,255,0.85)', t, 2.4);
  // bubbles rising from the chest and weed
  const bubbleSpots = [
    [238, 300, 7], [226, 262, 5.4], [244, 228, 8.4], [232, 190, 4.6], [248, 156, 6],
    [452, 392, 5], [466, 360, 6.4], [40, 330, 5.4], [52, 292, 4.2],
  ];
  bubbleSpots.forEach(([x, y, r], i) => {
    if (i === 0 && lie('bubble-count')) return;
    const rise = ((t * 14 + i * 23) % 26);
    circle(ctx, x + Math.sin(t * 2 + i) * 3, y - rise * 0.4, r, 'rgba(220,245,255,0.28)');
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x + Math.sin(t * 2 + i) * 3, y - rise * 0.4, r, 0, Math.PI * 2);
    ctx.stroke();
    blob(ctx, x - r * 0.34, y - rise * 0.4 - r * 0.36, r * 0.3, r * 0.2, 'rgba(255,255,255,0.9)');
  });
  text(ctx, 'S.S. MINNOW', 120, 486, { size: 11, color: 'rgba(90,70,40,0.6)' });
}
