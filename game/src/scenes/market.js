// Room IV — Festival Market, Noon.
// Three striped stalls, string lights, balloons, fruit crates, townsfolk
// and a cat asleep on the melons. The lies bustle: a hat, a letter, a bulb.

import { blob, bunting, circle, line, poly, roundRect, sittingCat, skyGradient, stringLights, text } from '../draw.js';

export const marketDifferences = [
  { id: 'balloon-missing', x: 500, y: 96, label: 'a balloon escaped' },
  { id: 'sign-letter', x: 280, y: 168, label: 'the market sign misspells itself' },
  { id: 'awning-color', x: 108, y: 274, label: 'an awning was re-striped' },
  { id: 'hat-color', x: 196, y: 370, label: 'a shopper changed hats' },
  { id: 'bulb-color', x: 378, y: 104, label: 'a string-light bulb changed colour' },
  { id: 'fruit-pile', x: 438, y: 306, label: 'the apples became oranges' },
  { id: 'cat-spot', x: 84, y: 406, label: 'the melon cat lost its patch' },
  { id: 'banner-shape', x: 452, y: 196, label: 'a banner changed its emblem' },
  { id: 'kite-tail', x: 88, y: 140, label: 'the kite lost its tail bows' },
];

function person(ctx, x, y, s, { skin = '#e8b48c', coat = '#3f6d8e', hat = '#f6c453', hatStyle = 'brim', skirt = false } = {}) {
  // legs / skirt
  if (skirt) {
    poly(ctx, [[x - 13 * s, y], [x + 13 * s, y], [x + 8 * s, y - 44 * s], [x - 8 * s, y - 44 * s]], coat);
  } else {
    ctx.fillStyle = '#4a4238';
    ctx.fillRect(x - 10 * s, y - 42 * s, 8 * s, 42 * s);
    ctx.fillRect(x + 3 * s, y - 42 * s, 8 * s, 42 * s);
    blob(ctx, x - 7 * s, y, 8 * s, 3.4 * s, '#2e2a33');
    blob(ctx, x + 8 * s, y, 8 * s, 3.4 * s, '#2e2a33');
  }
  // coat
  ctx.fillStyle = coat;
  roundRect(ctx, x - 14 * s, y - 82 * s, 28 * s, 44 * s, 9 * s);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  poly(ctx, [[x - 6 * s, y - 82 * s], [x + 6 * s, y - 82 * s], [x, y - 62 * s]], 'rgba(255,255,255,0.9)');
  // arms
  ctx.strokeStyle = coat;
  ctx.lineWidth = 8 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y - 74 * s);
  ctx.quadraticCurveTo(x - 22 * s, y - 54 * s, x - 17 * s, y - 40 * s);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 13 * s, y - 74 * s);
  ctx.quadraticCurveTo(x + 23 * s, y - 56 * s, x + 19 * s, y - 44 * s);
  ctx.stroke();
  circle(ctx, x - 17 * s, y - 39 * s, 4.4 * s, skin);
  circle(ctx, x + 19 * s, y - 43 * s, 4.4 * s, skin);
  // head
  circle(ctx, x, y - 94 * s, 13 * s, skin);
  circle(ctx, x - 4.6 * s, y - 95 * s, 1.7 * s, '#2b2118');
  circle(ctx, x + 4.6 * s, y - 95 * s, 1.7 * s, '#2b2118');
  ctx.strokeStyle = '#a85f45';
  ctx.lineWidth = 1.8 * s;
  ctx.beginPath();
  ctx.arc(x, y - 90 * s, 5 * s, Math.PI * 0.2, Math.PI * 0.8);
  ctx.stroke();
  blob(ctx, x - 9 * s, y - 89 * s, 3.6 * s, 2.6 * s, 'rgba(232,140,160,0.65)');
  blob(ctx, x + 9 * s, y - 89 * s, 3.6 * s, 2.6 * s, 'rgba(232,140,160,0.65)');
  // hat
  if (hatStyle === 'brim') {
    blob(ctx, x, y - 105 * s, 21 * s, 5 * s, hat);
    ctx.fillStyle = hat;
    ctx.beginPath();
    ctx.arc(x, y - 105 * s, 12 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(x - 12 * s, y - 108 * s, 24 * s, 4 * s);
  } else if (hatStyle === 'cap') {
    ctx.fillStyle = hat;
    ctx.beginPath();
    ctx.arc(x, y - 102 * s, 13.5 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    blob(ctx, x + 15 * s, y - 102 * s, 10 * s, 3.4 * s, hat);
  } else if (hatStyle === 'bun') {
    ctx.fillStyle = '#4a3226';
    ctx.beginPath();
    ctx.arc(x, y - 98 * s, 13.5 * s, Math.PI * 0.95, Math.PI * 2.05);
    ctx.closePath();
    ctx.fill();
    circle(ctx, x, y - 112 * s, 7 * s, '#4a3226');
    circle(ctx, x + 7 * s, y - 108 * s, 3.4 * s, hat);
  }
}

function stall(ctx, x, y, w, stripeA, stripeB, counter, goods) {
  // posts
  ctx.fillStyle = '#6e4a2f';
  ctx.fillRect(x + 4, y - 128, 8, 128);
  ctx.fillRect(x + w - 12, y - 128, 8, 128);
  // back cloth
  ctx.fillStyle = 'rgba(60,44,30,0.25)';
  ctx.fillRect(x + 10, y - 118, w - 20, 74);
  // awning
  for (let i = 0; i < 8; i += 1) {
    const ax = x - 8 + i * ((w + 16) / 8);
    poly(ctx, [[ax, y - 128], [ax + (w + 16) / 8, y - 128], [ax + (w + 16) / 8 - 4, y - 94], [ax - 4, y - 94]], i % 2 ? stripeB : stripeA);
    blob(ctx, ax + (w + 16) / 16 - 4, y - 94, (w + 16) / 16, 6, i % 2 ? stripeB : stripeA);
  }
  // counter
  ctx.fillStyle = counter;
  roundRect(ctx, x, y - 48, w, 48, 4);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(x, y - 48, w, 8);
  goods(x, y - 48, w);
}

function fruitCrate(ctx, x, y, fruit, leaf = '#4a7d4f') {
  ctx.fillStyle = '#a67c52';
  ctx.fillRect(x - 34, y - 26, 68, 26);
  ctx.strokeStyle = 'rgba(70,48,30,0.55)';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(x - 32, y - 24, 64, 22);
  line(ctx, x - 34, y - 13, x + 34, y - 13, 'rgba(70,48,30,0.4)', 2.2);
  const rows = [[-22, -30], [-8, -33], [7, -33], [21, -30], [-15, -42], [0, -45], [15, -42]];
  for (const [dx, dy] of rows) {
    circle(ctx, x + dx, y + dy, 10, fruit);
    blob(ctx, x + dx - 3, y + dy - 3.6, 3.4, 2.6, 'rgba(255,255,255,0.55)');
    blob(ctx, x + dx + 3, y + dy - 9, 4.4, 2.6, leaf);
  }
}

export function paintMarket(ctx, lies, t = 0) {
  const lie = (id) => lies.has(id);
  // noon sky
  ctx.fillStyle = skyGradient(ctx, [[0, '#79b5e0'], [0.55, '#b8d9ee'], [0.78, '#f6e3ba']]);
  ctx.fillRect(0, 0, 560, 500);
  blob(ctx, 66, 56, 46, 46, 'rgba(255,230,160,0.45)');
  circle(ctx, 66, 56, 27, '#ffe9a8');
  // kite, top left
  const kx = 108 + Math.sin(t * 0.7) * 5;
  const ky = 78 + Math.cos(t * 0.9) * 4;
  poly(ctx, [[kx, ky - 26], [kx + 20, ky], [kx, ky + 30], [kx - 20, ky]], '#d9536e');
  poly(ctx, [[kx, ky - 26], [kx + 20, ky], [kx, ky]], '#f6c453');
  poly(ctx, [[kx, ky], [kx, ky + 30], [kx - 20, ky]], '#3f9d8c');
  ctx.strokeStyle = 'rgba(60,44,30,0.6)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(kx, ky + 30);
  ctx.quadraticCurveTo(kx - 16, ky + 62, kx - 30, ky + 92);
  ctx.stroke();
  if (!lie('kite-tail')) {
    for (let i = 0; i < 4; i += 1) {
      const bx = kx - 7 - i * 7;
      const by = ky + 44 + i * 15;
      poly(ctx, [[bx, by], [bx - 9, by - 5], [bx - 8, by + 6]], i % 2 ? '#f6c453' : '#d9536e');
      poly(ctx, [[bx, by], [bx + 9, by - 5], [bx + 8, by + 6]], i % 2 ? '#d9536e' : '#f6c453');
    }
  }
  // rooftops behind the square
  const roofs = [
    [0, 196, 110, '#e8d7b8', '#b5503c'], [96, 182, 120, '#f2e3c8', '#7a4a6e'],
    [204, 200, 104, '#e8dcc4', '#3f6d8e'], [296, 178, 124, '#f6ecd4', '#c97b3f'],
    [408, 194, 152, '#e8d7ef', '#8e4a3a'],
  ];
  for (const [x, y, w, wall, roof] of roofs) {
    ctx.fillStyle = wall;
    ctx.fillRect(x, y, w, 150);
    poly(ctx, [[x - 8, y], [x + w + 8, y], [x + w / 2, y - 44]], roof);
    ctx.fillStyle = '#8a6a5a';
    ctx.fillRect(x + w - 30, y - 52, 16, 34);
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        const wx = x + 16 + c * ((w - 32) / 2);
        const wy = y + 26 + r * 46;
        ctx.fillStyle = '#5a4630';
        ctx.fillRect(wx - 9, wy - 12, 18, 24);
        ctx.fillStyle = (r + c) % 2 ? '#b8d9ee' : '#ffd678';
        ctx.fillRect(wx - 7, wy - 10, 14, 20);
        // flower box
        ctx.fillStyle = '#7a5233';
        ctx.fillRect(wx - 10, wy + 12, 20, 6);
        circle(ctx, wx - 5, wy + 11, 3.6, '#e88ca0');
        circle(ctx, wx + 4, wy + 11, 3.6, '#d9536e');
      }
    }
  }
  // clock tower, centre back
  ctx.fillStyle = '#e0cda8';
  ctx.fillRect(252, 84, 56, 130);
  poly(ctx, [[244, 88], [316, 88], [280, 40]], '#3f6d5e');
  circle(ctx, 280, 116, 19, '#f9f1dc');
  ctx.strokeStyle = '#5a4630';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(280, 116, 19, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 280, 116, 280, 103, '#2b2118', 3.4);
  line(ctx, 280, 116, 289, 120, '#2b2118', 2.6);
  // string lights and bunting across the square
  stringLights(ctx, 6, 70, 280, 58, ['#ffd678', '#ff9d8a', '#a8e6c8', '#a8c8ff'], 42);
  stringLights(ctx, 280, 58, 554, 72, ['#a8c8ff', '#ffd678', '#ff9d8a', '#a8e6c8'], 42,
    lie('bulb-color') ? 2 : -1, '#e88cff');
  bunting(ctx, 20, 148, 250, 138, ['#d9536e', '#f6c453', '#3f9d8c', '#7fb2dd'], 30, 22);
  bunting(ctx, 310, 138, 540, 150, ['#3f9d8c', '#d9536e', '#7fb2dd', '#f6c453'], 30, 22);
  // market sign
  ctx.fillStyle = '#6e4a2f';
  roundRect(ctx, 196, 150, 168, 36, 8);
  ctx.fill();
  ctx.fillStyle = '#8a5f3d';
  roundRect(ctx, 202, 155, 156, 26, 6);
  ctx.fill();
  text(ctx, lie('sign-letter') ? 'FESTIVEL MARKET' : 'FESTIVAL MARKET', 280, 169, { size: 17, color: '#f9f1dc' });
  // cobbled square
  ctx.fillStyle = '#c9b294';
  ctx.fillRect(0, 380, 560, 120);
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 11; col += 1) {
      const x = col * 54 + (row % 2) * 26 - 10;
      const y = 394 + row * 24;
      blob(ctx, x, y, 24, 9, row % 2 ? 'rgba(160,135,105,0.55)' : 'rgba(225,205,175,0.65)');
    }
  }
  // left stall: flowers (awning lie)
  stall(ctx, 22, 386, 172, lie('awning-color') ? '#3f9d8c' : '#d9536e', '#f7ecd2', '#7a5233', (x, topY, w) => {
    const bouquets = [['#e88ca0', '#d9536e'], ['#f6c453', '#e8913a'], ['#b8a8e8', '#8e6ec8'], ['#f2f2f2', '#e88ca0']];
    bouquets.forEach(([a, b], i) => {
      const bx = x + 26 + i * ((w - 52) / 3);
      poly(ctx, [[bx - 13, topY], [bx + 13, topY], [bx + 8, topY - 26], [bx - 8, topY - 26]], '#9aa3ad');
      for (let f = 0; f < 7; f += 1) {
        const fx = bx + Math.sin(f * 2.4) * 12;
        const fy = topY - 32 - (f % 3) * 9;
        line(ctx, bx, topY - 24, fx, fy, '#4a7d4f', 2.2);
        circle(ctx, fx, fy, 6.4, f % 2 ? a : b);
        circle(ctx, fx, fy, 2.4, '#fdf6d8');
      }
    });
  });
  // centre stall: bread and cheese
  stall(ctx, 212, 392, 168, '#3f6d8e', '#f7ecd2', '#6e4a2f', (x, topY, w) => {
    for (let i = 0; i < 4; i += 1) {
      const bx = x + 28 + i * ((w - 56) / 3);
      blob(ctx, bx, topY - 14, 21, 13, '#d99a55');
      blob(ctx, bx, topY - 19, 17, 10, '#e8b06e');
    }
    // cheese wheel with a wedge cut
    circle(ctx, x + w / 2, topY - 44, 21, '#f2c94c');
    poly(ctx, [[x + w / 2, topY - 44], [x + w / 2 + 21, topY - 56], [x + w / 2 + 21, topY - 32]], '#f9e3a1');
    circle(ctx, x + w / 2 - 9, topY - 50, 3.6, '#d8a83a');
    circle(ctx, x + w / 2 - 3, topY - 36, 2.8, '#d8a83a');
  });
  // right stall: fruit (pile lie)
  stall(ctx, 398, 386, 146, '#e8913a', '#f7ecd2', '#7a5233', (x, topY, w) => {
    fruitCrate(ctx, x + 40, topY, lie('fruit-pile') ? '#f08c2e' : '#c22f42');
    fruitCrate(ctx, x + w - 40, topY, '#f08c2e');
  });
  // banner on the right stall post
  ctx.fillStyle = '#3f6d5e';
  poly(ctx, [[438, 176], [466, 176], [466, 226], [452, 214], [438, 226]], '#3f6d5e');
  if (lie('banner-shape')) {
    starShape(ctx, 452, 196, 10, '#f6c453');
  } else {
    circle(ctx, 452, 196, 10, '#f6c453');
    circle(ctx, 452, 196, 5.4, '#3f6d5e');
  }
  // balloon seller's bunch, top right
  const balloons = [
    [500, 96, '#d9536e'], [528, 116, '#3f9d8c'], [474, 122, '#f6c453'],
    [512, 140, '#7fb2dd'], [488, 152, '#b8a8e8'],
  ];
  balloons.forEach(([x, y, color], i) => {
    if (i === 0 && lie('balloon-missing')) return;
    const sway = Math.sin(t * 0.8 + i * 1.4) * 3;
    ctx.strokeStyle = 'rgba(60,44,30,0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(502, 268);
    ctx.quadraticCurveTo(x + sway - 8, (y + 268) / 2, x + sway, y + 24);
    ctx.stroke();
    blob(ctx, x + sway, y, 19, 23, color);
    blob(ctx, x + sway - 6, y - 8, 6, 9, 'rgba(255,255,255,0.5)');
    poly(ctx, [[x + sway - 4, y + 23], [x + sway + 4, y + 23], [x + sway, y + 29]], color);
  });
  // townsfolk
  person(ctx, 196, 478, 1, { coat: '#c2543f', hat: lie('hat-color') ? '#3f9d8c' : '#f6c453', hatStyle: 'brim', skirt: true });
  // shopping basket on her arm
  ctx.fillStyle = '#a67c52';
  poly(ctx, [[158, 452], [186, 452], [180, 476], [164, 476]], '#a67c52');
  circle(ctx, 166, 450, 7, '#c22f42');
  circle(ctx, 178, 448, 7, '#f08c2e');
  person(ctx, 322, 486, 1.04, { coat: '#3f6d5e', hat: '#33455c', hatStyle: 'cap', skin: '#c98a5e' });
  person(ctx, 502, 402, 0.92, { coat: '#7a4a8e', hat: '#d9536e', hatStyle: 'bun', skin: '#8a5a3e', skirt: true });
  person(ctx, 262, 430, 0.62, { coat: '#e8913a', hat: '#d9536e', hatStyle: 'cap', skin: '#e8b48c' });
  // melon pile with the sleeping cat, bottom left
  for (const [x, y, r] of [[52, 466, 26], [102, 470, 28], [78, 440, 25], [130, 478, 22], [28, 482, 20]]) {
    blob(ctx, x, y, r, r * 0.82, '#3f7d4f');
    ctx.strokeStyle = 'rgba(30,80,45,0.65)';
    ctx.lineWidth = 3;
    for (const dx of [-0.5, 0, 0.5]) {
      ctx.beginPath();
      ctx.ellipse(x + dx * r, y, r * 0.34, r * 0.8, 0, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
  }
  sittingCat(ctx, 84, 432, 0.9, {
    fur: lie('cat-spot') ? '#f2ede2' : '#f2ede2',
    belly: '#ffffff',
    eyesClosed: true,
    tailUp: false,
  });
  if (!lie('cat-spot')) {
    blob(ctx, 76, 398, 11, 9, '#e08a4c');
    blob(ctx, 94, 414, 9, 12, '#e08a4c');
  }
  // sacks and a barrel, bottom right
  blob(ctx, 452, 472, 27, 24, '#d9c9a4');
  roundRect(ctx, 434, 440, 36, 16, 7);
  ctx.fillStyle = '#c9b48a';
  ctx.fill();
  text(ctx, 'OATS', 452, 474, { size: 11, color: '#8a6a4a' });
  blob(ctx, 512, 468, 21, 26, '#8a5f3d');
  ctx.fillStyle = '#75502f';
  ctx.fillRect(491, 454, 42, 6);
  ctx.fillRect(491, 476, 42, 6);
  blob(ctx, 512, 443, 19, 6, '#a67c52');
}

function starShape(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}
