// Room VI — Cabin Under the Aurora.
// A log cabin in deep snow: aurora ribbons, a snowman, a deer at the tree
// line, a frozen pond and lanterns to the door. The lies are wintry: a
// scarf, a smoke puff, an antler point.

import { blob, circle, lantern, line, pine, poly, roundRect, skyGradient, text } from '../draw.js';

export const cabinDifferences = [
  { id: 'snowman-scarf', x: 158, y: 352, label: "the snowman's scarf changed colour" },
  { id: 'smoke-puff', x: 451, y: 134, label: 'a smoke puff went missing' },
  { id: 'cabin-window', x: 294, y: 329, label: 'a cabin window went dark' },
  { id: 'deer-antler', x: 505, y: 258, label: 'the deer lost an antler point' },
  { id: 'aurora-band', x: 180, y: 76, label: 'the aurora changed colour' },
  { id: 'sled-color', x: 452, y: 448, label: 'the sled was repainted' },
  { id: 'tree-baubles', x: 70, y: 356, label: 'the pine lost its baubles' },
  { id: 'pond-skates', x: 238, y: 452, label: 'the skates were taken in' },
  { id: 'wreath-bow', x: 356, y: 348, label: "the wreath's bow changed colour" },
];

function deer(ctx, x, y, s, antlerPoints) {
  // legs
  ctx.strokeStyle = '#7a5638';
  ctx.lineWidth = 6.4 * s;
  ctx.lineCap = 'round';
  for (const [dx, bend] of [[-26, -4], [-14, 3], [20, -3], [32, 4]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * s, y - 44 * s);
    ctx.lineTo(x + (dx + bend) * s, y - 20 * s);
    ctx.lineTo(x + dx * s, y);
    ctx.stroke();
  }
  // body
  blob(ctx, x, y - 58 * s, 46 * s, 26 * s, '#9c6b45');
  blob(ctx, x - 6 * s, y - 50 * s, 34 * s, 17 * s, '#b07d52');
  for (const [dx, dy] of [[-24, -66], [-6, -58], [12, -68], [24, -56]]) {
    blob(ctx, x + dx * s, y + dy * s, 5 * s, 3.6 * s, 'rgba(247,242,228,0.75)');
  }
  // tail
  blob(ctx, x - 47 * s, y - 70 * s, 8 * s, 12 * s, '#f2e8d8');
  // neck and head
  ctx.strokeStyle = '#9c6b45';
  ctx.lineWidth = 17 * s;
  ctx.beginPath();
  ctx.moveTo(x + 34 * s, y - 68 * s);
  ctx.quadraticCurveTo(x + 52 * s, y - 92 * s, x + 58 * s, y - 108 * s);
  ctx.stroke();
  blob(ctx, x + 64 * s, y - 112 * s, 17 * s, 12 * s, '#a8744c');
  blob(ctx, x + 78 * s, y - 106 * s, 9 * s, 7 * s, '#c9a87e');
  circle(ctx, x + 85 * s, y - 108 * s, 3.6 * s, '#2b2118');
  circle(ctx, x + 62 * s, y - 116 * s, 3.2 * s, '#241a12');
  blob(ctx, x + 48 * s, y - 122 * s, 10 * s, 5 * s, '#8a5f3d');
  // antlers
  ctx.strokeStyle = '#c9b48a';
  ctx.lineWidth = 3.6 * s;
  for (const side of [-1, 1]) {
    const bx = x + (58 + side * 6) * s;
    const by = y - 124 * s;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + side * 8 * s, by - 22 * s, bx + side * 16 * s, by - 38 * s);
    ctx.stroke();
    const points = side < 0 ? antlerPoints : 3;
    for (let i = 0; i < points; i += 1) {
      const px = bx + side * (4 + i * 5) * s;
      const py = by - (12 + i * 10) * s;
      line(ctx, px, py, px + side * 10 * s, py - 12 * s, '#c9b48a', 3 * s);
    }
  }
  // breath puff
  blob(ctx, x + 96 * s, y - 104 * s, 8 * s, 5 * s, 'rgba(240,246,255,0.55)');
}

export function paintCabin(ctx, lies, t = 0) {
  const lie = (id) => lies.has(id);
  // winter night sky
  ctx.fillStyle = skyGradient(ctx, [[0, '#101a38'], [0.6, '#1e3260'], [0.85, '#33507e']]);
  ctx.fillRect(0, 0, 560, 500);
  for (let i = 0; i < 80; i += 1) {
    const x = (i * 67.3) % 552 + 4;
    const y = (i * 41.7) % 230 + 6;
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 2.1));
    circle(ctx, x, y, i % 6 === 0 ? 2 : 1.2, `rgba(253,246,216,${tw})`);
  }
  // aurora: green and violet ribbons; the lie turns the main band rose
  const bands = [
    [58, lie('aurora-band') ? 'rgba(255,140,190,0.34)' : 'rgba(110,240,180,0.34)', 0],
    [96, 'rgba(120,200,255,0.22)', 2.2],
    [128, 'rgba(180,150,255,0.18)', 4.1],
  ];
  for (const [baseY, color, phase] of bands) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-10, baseY + 46);
    for (let x = -10; x <= 570; x += 26) {
      ctx.lineTo(x, baseY + Math.sin(x / 110 + phase + t * 0.18) * 22);
    }
    for (let x = 570; x >= -10; x -= 26) {
      ctx.lineTo(x, baseY + 58 + Math.sin(x / 110 + phase + t * 0.18) * 22);
    }
    ctx.closePath();
    ctx.fill();
    // curtain streaks
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    for (let x = 12; x < 560; x += 22) {
      const top = baseY + Math.sin(x / 110 + phase + t * 0.18) * 22;
      line(ctx, x, top + 4, x - 6, top + 50, color, 2);
    }
  }
  // moon
  blob(ctx, 76, 66, 44, 44, 'rgba(240,240,210,0.22)');
  circle(ctx, 76, 66, 26, '#f6eed2');
  circle(ctx, 67, 58, 5.4, 'rgba(200,190,160,0.55)');
  circle(ctx, 84, 76, 4.2, 'rgba(200,190,160,0.5)');
  // snowy mountains
  poly(ctx, [[0, 330], [110, 216], [210, 300], [300, 232], [420, 316], [560, 250], [560, 500], [0, 500]], '#5a7396');
  poly(ctx, [[110, 216], [146, 252], [122, 262], [104, 246], [82, 258]], '#eef3fa');
  poly(ctx, [[300, 232], [332, 264], [310, 272], [294, 256], [276, 266]], '#eef3fa');
  poly(ctx, [[560, 250], [560, 300], [516, 282], [534, 262]], '#e6eef8');
  // snowfield
  poly(ctx, [[0, 500], [0, 356], [170, 332], [360, 348], [560, 366], [560, 500]], '#eef3fa');
  poly(ctx, [[0, 500], [0, 424], [200, 402], [420, 416], [560, 432], [560, 500]], '#e2ebf6');
  for (const [x, y, rx] of [[90, 448, 70], [300, 478, 90], [486, 452, 66], [180, 392, 52]]) {
    blob(ctx, x, y, rx, 13, 'rgba(190,208,232,0.55)');
  }
  // pine forest edges
  pine(ctx, 36, 392, 150, { leaf: '#22452f', leafDark: '#183324', snow: 'rgba(238,243,250,0.85)' });
  pine(ctx, 88, 376, 112, { leaf: '#2a5439', leafDark: '#1d4034', snow: 'rgba(238,243,250,0.8)' });
  pine(ctx, 524, 398, 158, { leaf: '#22452f', leafDark: '#183324', snow: 'rgba(238,243,250,0.85)' });
  pine(ctx, 478, 372, 104, { leaf: '#2a5439', leafDark: '#1d4034', snow: 'rgba(238,243,250,0.8)' });
  // the decorated pine by the cabin path
  pine(ctx, 70, 452, 168, {
    leaf: '#2e5d43', leafDark: '#22452f', snow: 'rgba(238,243,250,0.75)',
    baubles: lie('tree-baubles') ? null : ['#d9536e', '#f6c453', '#5aa8ff', '#e88ca0'],
  });
  // log cabin, centre-right
  const cx = 356;
  const baseY = 398;
  // log walls
  ctx.fillStyle = '#7d5638';
  ctx.fillRect(cx - 92, baseY - 108, 184, 108);
  for (let i = 0; i < 7; i += 1) {
    const y = baseY - 100 + i * 15;
    ctx.fillStyle = i % 2 ? '#8a6242' : '#75502f';
    roundRect(ctx, cx - 96, y, 192, 13, 6);
    ctx.fill();
    circle(ctx, cx - 96, y + 6.5, 6.5, '#c9a87e');
    circle(ctx, cx + 96, y + 6.5, 6.5, '#c9a87e');
    circle(ctx, cx - 96, y + 6.5, 3, '#a67c52');
    circle(ctx, cx + 96, y + 6.5, 3, '#a67c52');
  }
  // snow-loaded roof
  poly(ctx, [[cx - 118, baseY - 104], [cx + 118, baseY - 104], [cx, baseY - 186]], '#5a3d2c');
  poly(ctx, [[cx - 118, baseY - 104], [cx, baseY - 186], [cx - 30, baseY - 104]], '#684832');
  ctx.strokeStyle = '#f2f6fc';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 112, baseY - 108);
  ctx.lineTo(cx, baseY - 184);
  ctx.lineTo(cx + 112, baseY - 108);
  ctx.stroke();
  for (let i = 0; i < 7; i += 1) {
    const x = cx - 96 + i * 32;
    const y = baseY - 104 + Math.abs(i - 3) * -2;
    poly(ctx, [[x - 4, y], [x + 4, y], [x, y + 16 + (i % 3) * 5]], 'rgba(220,238,255,0.9)');
  }
  // chimney and smoke (one puff is a lie)
  ctx.fillStyle = '#8a6a5a';
  ctx.fillRect(cx + 48, baseY - 196, 26, 52);
  ctx.fillStyle = '#f2f6fc';
  roundRect(ctx, cx + 44, baseY - 204, 34, 12, 5);
  ctx.fill();
  const puffs = [[0, 0, 11], [14, -24, 14], [34, -48, 18], [58, -70, 22]];
  puffs.forEach(([dx, dy, r], i) => {
    if (i === 2 && lie('smoke-puff')) return;
    const drift = Math.sin(t * 0.7 + i * 1.6) * 3;
    blob(ctx, cx + 61 + dx + drift, baseY - 216 + dy, r, r * 0.78, `rgba(232,238,248,${0.75 - i * 0.14})`);
  });
  // door with wreath
  roundRect(ctx, cx - 24, baseY - 82, 48, 82, 8);
  ctx.fillStyle = '#4a6e4f';
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,60,38,0.7)';
  ctx.lineWidth = 2.4;
  roundRect(ctx, cx - 17, baseY - 74, 34, 30, 5);
  ctx.stroke();
  roundRect(ctx, cx - 17, baseY - 38, 34, 30, 5);
  ctx.stroke();
  circle(ctx, cx + 16, baseY - 42, 3.4, '#f6c453');
  // wreath
  ctx.strokeStyle = '#2e6e43';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(cx, baseY - 66, 15, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    circle(ctx, cx + Math.cos(a) * 15, baseY - 66 + Math.sin(a) * 15, 2.8, '#d9536e');
  }
  const bowColor = lie('wreath-bow') ? '#5aa8ff' : '#d9536e';
  poly(ctx, [[cx, baseY - 50], [cx - 11, baseY - 56], [cx - 10, baseY - 44]], bowColor);
  poly(ctx, [[cx, baseY - 50], [cx + 11, baseY - 56], [cx + 10, baseY - 44]], bowColor);
  circle(ctx, cx, baseY - 50, 3.6, bowColor);
  // windows with warm light and curtains
  for (const [wx, dark] of [[cx - 62, lie('cabin-window')], [cx + 62, false]]) {
    ctx.fillStyle = '#4a3626';
    roundRect(ctx, wx - 21, baseY - 92, 42, 46, 5);
    ctx.fill();
    ctx.fillStyle = dark ? '#2c3a52' : '#ffd678';
    ctx.fillRect(wx - 17, baseY - 88, 34, 38);
    if (!dark) {
      blob(ctx, wx, baseY - 69, 30, 26, 'rgba(255,205,110,0.28)');
      // silhouette of a kettle / plant inside
      blob(ctx, wx - 7, baseY - 58, 8, 6, 'rgba(120,70,30,0.8)');
      line(ctx, wx + 9, baseY - 50, wx + 9, baseY - 66, 'rgba(60,110,70,0.9)', 3);
      blob(ctx, wx + 9, baseY - 70, 7, 6, 'rgba(60,110,70,0.9)');
    }
    poly(ctx, [[wx - 17, baseY - 88], [wx - 4, baseY - 88], [wx - 12, baseY - 58], [wx - 17, baseY - 58]], 'rgba(194,84,63,0.9)');
    poly(ctx, [[wx + 17, baseY - 88], [wx + 4, baseY - 88], [wx + 12, baseY - 58], [wx + 17, baseY - 58]], 'rgba(194,84,63,0.9)');
    line(ctx, wx, baseY - 88, wx, baseY - 50, '#4a3626', 3);
    ctx.fillStyle = '#f2f6fc';
    roundRect(ctx, wx - 23, baseY - 98, 46, 9, 4);
    ctx.fill();
  }
  // wood pile beside the cabin
  for (let row = 0; row < 3; row += 1) {
    for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i += 1) {
      const x = cx + 118 + i * 17 + row * 8;
      const y = baseY - 10 - row * 16;
      circle(ctx, x, y, 8.4, '#c9a87e');
      circle(ctx, x, y, 5, '#a67c52');
      circle(ctx, x, y, 2.2, '#7d5638');
    }
  }
  blob(ctx, cx + 140, baseY - 48, 34, 8, 'rgba(242,246,252,0.9)');
  // snowman, left
  const sx = 150;
  const sy = 448;
  blob(ctx, sx, sy - 8, 44, 13, 'rgba(170,195,225,0.6)');
  circle(ctx, sx, sy - 34, 34, '#f7fafd');
  circle(ctx, sx, sy - 82, 25, '#f7fafd');
  circle(ctx, sx, sy - 120, 18, '#fbfdff');
  blob(ctx, sx - 12, sy - 96, 10, 14, 'rgba(190,210,235,0.6)');
  // stick arms
  ctx.strokeStyle = '#5a4230';
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(sx - 22, sy - 88);
  ctx.lineTo(sx - 56, sy - 112);
  ctx.stroke();
  line(ctx, sx - 48, sy - 106, sx - 58, sy - 122, '#5a4230', 3);
  line(ctx, sx - 42, sy - 102, sx - 40, sy - 120, '#5a4230', 3);
  ctx.beginPath();
  ctx.moveTo(sx + 22, sy - 88);
  ctx.lineTo(sx + 54, sy - 70);
  ctx.stroke();
  line(ctx, sx + 46, sy - 75, sx + 58, sy - 86, '#5a4230', 3);
  // face
  circle(ctx, sx - 6, sy - 124, 2.4, '#241a12');
  circle(ctx, sx + 6, sy - 124, 2.4, '#241a12');
  poly(ctx, [[sx, sy - 120], [sx + 24, sy - 116], [sx, sy - 113]], '#f08c2e');
  for (let i = 0; i < 4; i += 1) {
    circle(ctx, sx - 8 + i * 5.4, sy - 108 + Math.sin(i / 3 * Math.PI) * 3, 1.7, '#4a4238');
  }
  blob(ctx, sx - 13, sy - 114, 4.6, 3.4, 'rgba(232,140,160,0.7)');
  // hat
  ctx.fillStyle = '#2e2a33';
  ctx.fillRect(sx - 17, sy - 140, 34, 6);
  ctx.fillRect(sx - 12, sy - 162, 24, 24);
  ctx.fillStyle = '#c2543f';
  ctx.fillRect(sx - 12, sy - 146, 24, 7);
  blob(ctx, sx, sy - 164, 13, 5, '#f2f6fc');
  // scarf (the lie recolours it)
  const scarf = lie('snowman-scarf') ? '#3f9d8c' : '#c2543f';
  ctx.strokeStyle = scarf;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.arc(sx, sy - 104, 17, Math.PI * 0.08, Math.PI * 0.92);
  ctx.stroke();
  ctx.fillStyle = scarf;
  roundRect(ctx, sx + 10, sy - 102, 13, 40, 5);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.fillRect(sx + 10, sy - 84, 13, 5);
  ctx.fillRect(sx + 10, sy - 70, 13, 5);
  // buttons
  circle(ctx, sx, sy - 82, 3.4, '#2e2a33');
  circle(ctx, sx, sy - 64, 3.4, '#2e2a33');
  circle(ctx, sx, sy - 38, 3.8, '#2e2a33');
  // frozen pond with skates left on it
  blob(ctx, 238, 458, 86, 24, '#b8d4ec');
  blob(ctx, 238, 454, 78, 20, '#cfe4f6');
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 2;
  for (const [x, y, w] of [[196, 450, 44], [238, 464, 58], [268, 448, 34]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, 6, 0, Math.PI * 1.1, Math.PI * 1.8);
    ctx.stroke();
  }
  if (!lie('pond-skates')) {
    for (const [x, flip] of [[226, 1], [254, -1]]) {
      ctx.save();
      ctx.translate(x, 452);
      ctx.scale(flip, 1);
      poly(ctx, [[-14, 0], [12, 0], [16, -8], [2, -10], [-6, -22], [-14, -22]], '#c2543f');
      ctx.fillStyle = '#f7f2e4';
      ctx.fillRect(-14, -24, 9, 5);
      line(ctx, -16, 3, 17, 3, '#9aa3ad', 2.6);
      ctx.restore();
    }
  }
  // sled, bottom right
  const sledColor = lie('sled-color') ? '#3f6d8e' : '#c2543f';
  ctx.strokeStyle = '#8a6a4a';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(408, 466);
  ctx.lineTo(496, 466);
  ctx.quadraticCurveTo(512, 466, 510, 450);
  ctx.stroke();
  line(ctx, 424, 466, 424, 452, '#8a6a4a', 4);
  line(ctx, 478, 466, 478, 452, '#8a6a4a', 4);
  ctx.fillStyle = sledColor;
  for (let i = 0; i < 4; i += 1) {
    roundRect(ctx, 412, 430 + i * 6, 88, 4.6, 2.3);
    ctx.fill();
  }
  roundRect(ctx, 412, 446, 88, 7, 3);
  ctx.fill();
  // gift boxes on the sled
  ctx.fillStyle = '#3f9d8c';
  ctx.fillRect(430, 404, 30, 26);
  ctx.fillStyle = '#f6c453';
  ctx.fillRect(442, 404, 6, 26);
  ctx.fillRect(430, 414, 30, 5);
  ctx.fillStyle = '#d9536e';
  ctx.fillRect(464, 412, 24, 18);
  ctx.fillStyle = '#f7ecd2';
  ctx.fillRect(473, 412, 5, 18);
  // deer at the tree line, right (antler lie)
  deer(ctx, 470, 368, 0.78, lie('deer-antler') ? 2 : 3);
  // path lanterns to the door
  function pathLantern(x, y) {
    line(ctx, x, y, x, y - 42, '#33455c', 4.4);
    lantern(ctx, x, y - 50, 0.92);
    blob(ctx, x, y + 2, 20, 6, 'rgba(255,205,110,0.30)');
  }
  pathLantern(268, 436);
  pathLantern(316, 420);
  // footprints in the snow
  ctx.fillStyle = 'rgba(170,195,225,0.75)';
  for (let i = 0; i < 7; i += 1) {
    const x = 210 + i * 22;
    const y = 486 - i * 9 + (i % 2) * 7;
    blob(ctx, x, y, 7, 4, 'rgba(170,195,225,0.75)');
  }
  // falling snow
  for (let i = 0; i < 70; i += 1) {
    const x = ((i * 83.7 + t * (12 + (i % 5) * 4)) % 570) - 5;
    const y = ((i * 57.3 + t * (26 + (i % 4) * 9)) % 510) - 5;
    circle(ctx, x, y, 1.4 + (i % 3) * 0.8, `rgba(255,255,255,${0.35 + (i % 4) * 0.14})`);
  }
  text(ctx, 'NORTHLIGHT LODGE', 120, 486, { size: 11, color: 'rgba(90,110,150,0.65)' });
}
