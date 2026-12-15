// Room III — The Observatory Garden.
// A moonlit hill: cottage, brass telescope, pines, a pond, lanterns along a
// stone path, an owl in the oak and fireflies everywhere. The lies are
// nocturnal: a star, an eye, a window, a mushroom.

import { blob, circle, lantern, line, pine, poly, roundRect, skyGradient, text } from '../draw.js';

export const gardenDifferences = [
  { id: 'moon-phase', x: 452, y: 84, label: 'the moon changed phase' },
  { id: 'owl-eyes', x: 108, y: 182, label: 'the owl woke up' },
  { id: 'cottage-window', x: 436, y: 322, label: 'a cottage window went dark' },
  { id: 'telescope-angle', x: 262, y: 290, label: 'the telescope swung round' },
  { id: 'lantern-color', x: 168, y: 410, label: 'a path lantern changed colour' },
  { id: 'mushroom-missing', x: 486, y: 446, label: 'a mushroom vanished' },
  { id: 'constellation-star', x: 214, y: 78, label: 'a star fell out of the dipper' },
  { id: 'flower-color', x: 78, y: 452, label: 'the night flowers changed colour' },
  { id: 'pond-boat', x: 330, y: 452, label: 'the toy boat sailed off' },
];

function star(ctx, x, y, r, color = '#fdf6d8') {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    const rad = i % 2 === 0 ? r : r * 0.38;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function owl(ctx, x, y, s, eyesOpen) {
  // branch
  ctx.strokeStyle = '#4a3626';
  ctx.lineWidth = 9 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 64 * s, y + 34 * s);
  ctx.quadraticCurveTo(x, y + 24 * s, x + 70 * s, y + 30 * s);
  ctx.stroke();
  // body
  blob(ctx, x, y, 24 * s, 30 * s, '#7a5a42');
  blob(ctx, x, y + 10 * s, 16 * s, 20 * s, '#c9a87e');
  for (let i = 0; i < 3; i += 1) {
    ctx.strokeStyle = 'rgba(122,90,66,0.7)';
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.arc(x, y + 2 * s + i * 10 * s, 10 * s, Math.PI * 0.2, Math.PI * 0.8);
    ctx.stroke();
  }
  // wings
  blob(ctx, x - 22 * s, y + 4 * s, 9 * s, 22 * s, '#65492f');
  blob(ctx, x + 22 * s, y + 4 * s, 9 * s, 22 * s, '#65492f');
  // ear tufts and face discs
  poly(ctx, [[x - 20 * s, y - 22 * s], [x - 24 * s, y - 38 * s], [x - 8 * s, y - 28 * s]], '#7a5a42');
  poly(ctx, [[x + 20 * s, y - 22 * s], [x + 24 * s, y - 38 * s], [x + 8 * s, y - 28 * s]], '#7a5a42');
  circle(ctx, x - 10 * s, y - 16 * s, 11 * s, '#e8d5b5');
  circle(ctx, x + 10 * s, y - 16 * s, 11 * s, '#e8d5b5');
  if (eyesOpen) {
    circle(ctx, x - 10 * s, y - 16 * s, 5.4 * s, '#f6c453');
    circle(ctx, x + 10 * s, y - 16 * s, 5.4 * s, '#f6c453');
    circle(ctx, x - 10 * s, y - 16 * s, 2.6 * s, '#241a12');
    circle(ctx, x + 10 * s, y - 16 * s, 2.6 * s, '#241a12');
  } else {
    ctx.strokeStyle = '#5a4630';
    ctx.lineWidth = 2.4 * s;
    for (const dx of [-10, 10]) {
      ctx.beginPath();
      ctx.arc(x + dx * s, y - 18 * s, 5.4 * s, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
  }
  poly(ctx, [[x - 4 * s, y - 8 * s], [x + 4 * s, y - 8 * s], [x, y - 2 * s]], '#e8913a');
  // feet
  line(ctx, x - 10 * s, y + 28 * s, x - 10 * s, y + 34 * s, '#e8913a', 3 * s);
  line(ctx, x + 10 * s, y + 28 * s, x + 10 * s, y + 34 * s, '#e8913a', 3 * s);
}

export function paintGarden(ctx, lies, t = 0) {
  const lie = (id) => lies.has(id);
  // night sky
  ctx.fillStyle = skyGradient(ctx, [[0, '#141c3d'], [0.55, '#24365e'], [0.8, '#3a4f78']]);
  ctx.fillRect(0, 0, 560, 500);
  // aurora ribbons
  for (const [baseY, color, phase] of [[64, 'rgba(110,230,180,0.20)', 0], [96, 'rgba(140,170,255,0.16)', 2]]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, baseY + 30);
    for (let x = 0; x <= 560; x += 28) {
      ctx.lineTo(x, baseY + Math.sin(x / 90 + phase + t * 0.15) * 16);
    }
    for (let x = 560; x >= 0; x -= 28) {
      ctx.lineTo(x, baseY + 44 + Math.sin(x / 90 + phase + t * 0.15) * 16);
    }
    ctx.closePath();
    ctx.fill();
  }
  // stars (fixed field, twinkle by index)
  for (let i = 0; i < 90; i += 1) {
    const x = (i * 61.7) % 552 + 4;
    const y = (i * 37.3) % 250 + 6;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.4 + i * 1.7));
    circle(ctx, x, y, (i % 5 === 0 ? 2 : 1.2), `rgba(253,246,216,${tw})`);
  }
  // the dipper constellation, one star optional
  const dipper = [[128, 108], [158, 92], [188, 96], [214, 78], [196, 52], [238, 44], [262, 66]];
  ctx.strokeStyle = 'rgba(200,220,255,0.45)';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([4, 5]);
  ctx.beginPath();
  dipper.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  ctx.setLineDash([]);
  dipper.forEach(([x, y], i) => {
    if (i === 3 && lie('constellation-star')) return;
    star(ctx, x, y, i === 3 ? 9 : 7);
  });
  // moon: full, or crescent in the lie
  blob(ctx, 452, 84, 58, 58, 'rgba(240,240,200,0.20)');
  circle(ctx, 452, 84, 36, '#f6eed2');
  circle(ctx, 440, 72, 7, 'rgba(200,190,160,0.55)');
  circle(ctx, 464, 96, 5.4, 'rgba(200,190,160,0.5)');
  circle(ctx, 458, 64, 4, 'rgba(200,190,160,0.45)');
  if (lie('moon-phase')) {
    circle(ctx, 470, 74, 32, '#1b2749');
  }
  // shooting star
  line(ctx, 330, 40, 368, 62, 'rgba(255,255,255,0.75)', 2.4);
  star(ctx, 372, 64, 6);
  // far hills and pine line
  poly(ctx, [[0, 330], [120, 272], [260, 312], [400, 268], [560, 316], [560, 500], [0, 500]], '#22354d');
  pine(ctx, 36, 330, 120, { leaf: '#1d4034', leafDark: '#16302a', trunk: '#3a2c20' });
  pine(ctx, 528, 336, 132, { leaf: '#1d4034', leafDark: '#16302a', trunk: '#3a2c20' });
  pine(ctx, 492, 322, 92, { leaf: '#25503f', leafDark: '#1b3a2e', trunk: '#3a2c20' });
  // meadow
  poly(ctx, [[0, 500], [0, 368], [180, 338], [380, 352], [560, 380], [560, 500]], '#2c4a3a');
  poly(ctx, [[0, 500], [0, 420], [220, 392], [440, 408], [560, 430], [560, 500]], '#33543f');
  // grass tufts
  ctx.strokeStyle = 'rgba(140,200,150,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 40; i += 1) {
    const x = (i * 47) % 548 + 6;
    const y = 396 + ((i * 31) % 96);
    line(ctx, x, y, x - 3, y - 9, 'rgba(140,200,150,0.5)', 2);
    line(ctx, x + 4, y, x + 7, y - 8, 'rgba(140,200,150,0.4)', 2);
  }
  // oak tree with the owl, left
  ctx.strokeStyle = '#3f2f22';
  ctx.lineWidth = 20;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(84, 400);
  ctx.quadraticCurveTo(92, 300, 104, 226);
  ctx.stroke();
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(100, 268);
  ctx.quadraticCurveTo(56, 232, 34, 196);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(104, 240);
  ctx.quadraticCurveTo(150, 214, 178, 182);
  ctx.stroke();
  for (const [x, y, r, c] of [
    [60, 168, 52, '#26503c'], [128, 146, 58, '#2c5a42'], [182, 178, 44, '#26503c'],
    [96, 118, 46, '#33704e'], [152, 112, 38, '#2c5a42'], [40, 206, 34, '#22452f'],
  ]) blob(ctx, x, y, r, r * 0.82, c);
  owl(ctx, 108, 196, 1, lie('owl-eyes'));
  // cottage, right
  const cx = 392;
  ctx.fillStyle = '#e8dcc4';
  ctx.fillRect(cx - 62, 286, 124, 92);
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(cx + 30, 286, 32, 92);
  poly(ctx, [[cx - 76, 290], [cx + 76, 290], [cx, 224]], '#7a4a3a');
  poly(ctx, [[cx, 224], [cx + 76, 290], [cx + 20, 290]], '#68402f');
  // chimney with smoke
  ctx.fillStyle = '#9c6b5a';
  ctx.fillRect(cx + 34, 232, 20, 38);
  for (let i = 0; i < 3; i += 1) {
    const sy = 222 - i * 20 - Math.sin(t * 0.9 + i) * 2;
    blob(ctx, cx + 46 + i * 9, sy, 10 + i * 4, 8 + i * 3, `rgba(220,228,240,${0.5 - i * 0.13})`);
  }
  // door and windows
  roundRect(ctx, cx - 14, 322, 28, 56, 12);
  ctx.fillStyle = '#5a4630';
  ctx.fill();
  circle(ctx, cx + 8, 352, 2.6, '#f6c453');
  blob(ctx, cx, 310, 13, 13, 'rgba(255,214,120,0.35)');
  circle(ctx, cx, 310, 9, '#ffd678');
  ctx.strokeStyle = '#5a4630';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, 310, 9, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, cx - 9, 310, cx + 9, 310, '#5a4630', 2);
  for (const [wx, dark] of [[cx - 44, false], [cx + 44, lie('cottage-window')]]) {
    ctx.fillStyle = '#5a4630';
    ctx.fillRect(wx - 13, 306, 26, 32);
    ctx.fillStyle = dark ? '#2c3a52' : '#ffd678';
    ctx.fillRect(wx - 10, 309, 20, 26);
    line(ctx, wx, 309, wx, 335, '#5a4630', 2);
    line(ctx, wx - 10, 322, wx + 10, 322, '#5a4630', 2);
    if (!dark) blob(ctx, wx, 322, 24, 20, 'rgba(255,205,110,0.25)');
    // flower box
    ctx.fillStyle = '#7a5233';
    ctx.fillRect(wx - 14, 338, 28, 8);
    for (const dx of [-9, 0, 9]) circle(ctx, wx + dx, 336, 4.4, '#e88ca0');
  }
  // telescope on the hill, centre
  const tx = 262;
  const ty = 352;
  for (const dx of [-26, 0, 26]) line(ctx, tx, ty - 52, tx + dx, ty, '#5a4630', 5);
  circle(ctx, tx, ty - 54, 8, '#8a6a3a');
  ctx.save();
  ctx.translate(tx, ty - 58);
  ctx.rotate(lie('telescope-angle') ? -0.18 : -0.62);
  const tube = ctx.createLinearGradient(0, -11, 0, 11);
  tube.addColorStop(0, '#d8a84e');
  tube.addColorStop(0.5, '#b98a34');
  tube.addColorStop(1, '#8a6524');
  ctx.fillStyle = tube;
  roundRect(ctx, -34, -11, 96, 22, 9);
  ctx.fill();
  ctx.fillStyle = '#6e4f1c';
  ctx.fillRect(38, -12, 10, 24);
  ctx.fillRect(-6, -12, 8, 24);
  blob(ctx, 64, 0, 7, 10, '#a8d4e8');
  roundRect(ctx, -48, -6, 16, 12, 5);
  ctx.fillStyle = '#5a4630';
  ctx.fill();
  ctx.restore();
  // star chart on a crate beside it
  ctx.fillStyle = '#8a5f3d';
  ctx.fillRect(tx - 74, ty - 26, 40, 26);
  ctx.fillStyle = '#f2e8d0';
  ctx.save();
  ctx.translate(tx - 54, ty - 34);
  ctx.rotate(-0.12);
  ctx.fillRect(-19, -13, 38, 26);
  for (const [sx, sy] of [[-11, -6], [0, 2], [10, -8], [6, 7], [-6, 8]]) star(ctx, sx, sy, 3.4, '#8a6a3a');
  ctx.restore();
  // stone path with lanterns
  const pathStones = [[150, 486], [176, 458], [206, 434], [240, 414], [278, 398], [318, 388], [356, 384]];
  for (const [x, y] of pathStones) blob(ctx, x, y, 24, 9, '#7d8a94');
  for (const [x, y] of pathStones) blob(ctx, x - 4, y - 2, 16, 6, '#93a2ac');
  function pathLantern(x, y, glow) {
    line(ctx, x, y, x, y - 44, '#33455c', 4.6);
    lantern(ctx, x, y - 52, 0.95, glow, true);
  }
  pathLantern(118, 478, '#ffd678');
  pathLantern(168, 462, lie('lantern-color') ? '#8fd8ff' : '#ffd678');
  pathLantern(300, 424, '#ffd678');
  // pond, lower centre-right
  blob(ctx, 372, 462, 96, 30, '#2c4a6e');
  blob(ctx, 372, 458, 88, 25, '#38608c');
  blob(ctx, 452, 452, 20, 6, 'rgba(246,238,210,0.55)');
  for (let i = 0; i < 8; i += 1) {
    const x = 316 + i * 16 + Math.sin(t + i * 2) * 3;
    line(ctx, x, 452 + (i % 3) * 9, x + 12, 452 + (i % 3) * 9, 'rgba(200,225,255,0.5)', 2.2);
  }
  // lily pads and a toy boat
  blob(ctx, 322, 470, 15, 6, '#3f7d54');
  circle(ctx, 318, 466, 4.4, '#e88ca0');
  blob(ctx, 424, 474, 13, 5.4, '#3f7d54');
  if (!lie('pond-boat')) {
    poly(ctx, [[316, 452], [344, 452], [338, 460], [322, 460]], '#c2543f');
    line(ctx, 330, 452, 330, 430, '#5a4630', 2.4);
    poly(ctx, [[332, 432], [332, 450], [344, 450]], '#f7f2e4');
    poly(ctx, [[328, 434], [328, 450], [318, 450]], '#e8dcc4');
  }
  // fence
  for (let i = 0; i < 7; i += 1) {
    const x = 452 + i * 17;
    ctx.fillStyle = '#6e543a';
    ctx.fillRect(x, 392, 7, 34);
    poly(ctx, [[x, 392], [x + 7, 392], [x + 3.5, 384]], '#6e543a');
  }
  line(ctx, 450, 402, 556, 402, '#7d6244', 4);
  line(ctx, 450, 416, 556, 416, '#7d6244', 4);
  // mushrooms
  function mushroom(x, y, s) {
    ctx.fillStyle = '#f2e8d0';
    roundRect(ctx, x - 5 * s, y - 16 * s, 10 * s, 16 * s, 4 * s);
    ctx.fill();
    ctx.fillStyle = '#c2543f';
    ctx.beginPath();
    ctx.arc(x, y - 14 * s, 17 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    for (const [dx, dy] of [[-8, -22], [2, -27], [9, -20]]) circle(ctx, x + dx * s, y + dy * s, 2.8 * s, '#f7f2e4');
  }
  mushroom(52, 478, 0.9);
  if (!lie('mushroom-missing')) mushroom(486, 466, 1.05);
  mushroom(520, 478, 0.7);
  // night flowers, left foreground
  const flowerColor = lie('flower-color') ? '#f6c453' : '#b8a8e8';
  for (const [fx, fy] of [[52, 452], [78, 442], [102, 456], [64, 466], [92, 470]]) {
    line(ctx, fx, fy + 18, fx, fy + 4, '#3f7d54', 2.6);
    for (let p = 0; p < 6; p += 1) {
      const a = (p / 6) * Math.PI * 2;
      blob(ctx, fx + Math.cos(a) * 6, fy + Math.sin(a) * 6, 5, 5, flowerColor);
    }
    circle(ctx, fx, fy, 3.4, '#fdf6d8');
  }
  // fireflies
  for (let i = 0; i < 22; i += 1) {
    const x = 30 + ((i * 89) % 500) + Math.sin(t * 0.7 + i * 2.3) * 10;
    const y = 300 + ((i * 53) % 170) + Math.cos(t * 0.9 + i * 1.9) * 8;
    const glow = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.8 + i * 2.7));
    blob(ctx, x, y, 7, 7, `rgba(220,255,150,${0.28 * glow})`);
    circle(ctx, x, y, 2.2, `rgba(240,255,180,${glow})`);
  }
  text(ctx, 'EST. 1927', 500, 486, { size: 11, color: 'rgba(220,230,255,0.55)' });
}
