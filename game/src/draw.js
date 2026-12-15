// Shared brushwork for the six painters: gradients, soft shapes, lettering.
// Every scene painter receives a context already translated to its panel's
// top-left corner and draws inside a 560 by 500 picture.

export function skyGradient(ctx, stops, height = 500) {
  const g = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function blob(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  blob(ctx, x, y, r, r, color);
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function text(ctx, value, x, y, { size = 16, color = '#2b2118', font = 'Georgia, serif', align = 'center', weight = 'bold' } = {}) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

// A puffy cloud of overlapping ellipses with a shaded belly.
export function cloud(ctx, x, y, scale, tint = '#ffffff', shade = 'rgba(120,140,180,0.35)') {
  blob(ctx, x, y + 8 * scale, 44 * scale, 15 * scale, shade);
  blob(ctx, x - 30 * scale, y + 4 * scale, 28 * scale, 15 * scale, tint);
  blob(ctx, x + 30 * scale, y + 4 * scale, 30 * scale, 16 * scale, tint);
  blob(ctx, x, y - 8 * scale, 34 * scale, 20 * scale, tint);
  blob(ctx, x + 6 * scale, y - 18 * scale, 22 * scale, 15 * scale, tint);
}

// A pine: trunk, three skirted tiers, optional snow dusting and baubles.
export function pine(ctx, x, groundY, h, { trunk = '#5a3d26', leaf = '#2e5d43', leafDark = '#22452f', snow = null, baubles = null } = {}) {
  const w = h * 0.42;
  ctx.fillStyle = trunk;
  ctx.fillRect(x - h * 0.035, groundY - h * 0.16, h * 0.07, h * 0.16);
  const tiers = [
    [0.16, 1.0],
    [0.42, 0.78],
    [0.66, 0.54],
  ];
  for (const [lift, spread] of tiers) {
    const baseY = groundY - h * lift;
    const topY = baseY - h * 0.42;
    poly(ctx, [[x - (w * spread) / 2, baseY], [x + (w * spread) / 2, baseY], [x, topY]], leaf);
    poly(ctx, [[x, baseY], [x + (w * spread) / 2, baseY], [x, topY]], leafDark);
    if (snow) {
      poly(ctx, [[x - (w * spread) / 4, baseY - h * 0.2], [x + (w * spread) / 4, baseY - h * 0.2], [x, topY]], snow);
    }
  }
  if (baubles) {
    const spots = [[-0.16, 0.3], [0.14, 0.38], [-0.08, 0.55], [0.1, 0.62], [0, 0.78]];
    spots.forEach(([dx, dy], i) => circle(ctx, x + dx * w, groundY - h * dy, Math.max(2.5, h * 0.028), baubles[i % baubles.length]));
    circle(ctx, x, groundY - h * 1.02, Math.max(3, h * 0.035), '#f6c453');
  }
}

// A simple, charming cat in profile, sitting. `bow` paints a ribbon.
export function sittingCat(ctx, x, y, s, { fur = '#3a3a44', belly = '#565664', bow = null, eyesClosed = false, tailUp = true } = {}) {
  // tail
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (tailUp) {
    ctx.moveTo(x - 16 * s, y - 4 * s);
    ctx.quadraticCurveTo(x - 34 * s, y - 26 * s, x - 26 * s, y - 48 * s);
  } else {
    ctx.moveTo(x - 16 * s, y - 2 * s);
    ctx.quadraticCurveTo(x - 38 * s, y + 2 * s, x - 44 * s, y - 8 * s);
  }
  ctx.stroke();
  // haunch and chest
  blob(ctx, x, y - 18 * s, 20 * s, 20 * s, fur);
  blob(ctx, x + 8 * s, y - 30 * s, 14 * s, 22 * s, fur);
  blob(ctx, x + 13 * s, y - 26 * s, 8 * s, 16 * s, belly);
  // front legs
  ctx.fillStyle = fur;
  roundRect(ctx, x + 12 * s, y - 26 * s, 6 * s, 26 * s, 3 * s);
  ctx.fill();
  roundRect(ctx, x + 2 * s, y - 22 * s, 6 * s, 22 * s, 3 * s);
  ctx.fill();
  // head and ears
  poly(ctx, [[x - 2 * s, y - 62 * s], [x + 2 * s, y - 76 * s], [x + 10 * s, y - 64 * s]], fur);
  poly(ctx, [[x + 14 * s, y - 64 * s], [x + 22 * s, y - 76 * s], [x + 24 * s, y - 60 * s]], fur);
  circle(ctx, x + 11 * s, y - 56 * s, 14 * s, fur);
  // face
  if (eyesClosed) {
    line(ctx, x + 12 * s, y - 58 * s, x + 18 * s, y - 58 * s, '#e8e4da', 1.6 * s);
  } else {
    circle(ctx, x + 16 * s, y - 58 * s, 2.2 * s, '#f6c453');
    circle(ctx, x + 16 * s, y - 58 * s, 1 * s, '#1c1c22');
  }
  circle(ctx, x + 24 * s, y - 52 * s, 1.8 * s, '#e58aa5');
  if (bow) {
    poly(ctx, [[x + 2 * s, y - 70 * s], [x - 8 * s, y - 76 * s], [x - 7 * s, y - 64 * s]], bow);
    poly(ctx, [[x + 2 * s, y - 70 * s], [x + 12 * s, y - 77 * s], [x + 11 * s, y - 63 * s]], bow);
    circle(ctx, x + 2 * s, y - 70 * s, 3 * s, bow);
  }
}

// Bunting: a sagging string of triangular flags between two points.
export function bunting(ctx, x1, y1, x2, y2, colors, sag = 26, flagH = 20, skipIndex = -1, recolorIndex = -1, recolor = null) {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2 + sag;
  ctx.strokeStyle = 'rgba(60,44,30,0.75)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, midY, x2, y2);
  ctx.stroke();
  const count = Math.max(5, Math.floor(Math.hypot(x2 - x1, y2 - y1) / 34));
  for (let i = 0; i < count; i += 1) {
    if (i === skipIndex) continue;
    const t0 = (i + 0.12) / count;
    const t1 = (i + 0.88) / count;
    const p = (t) => [
      (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2,
      (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2,
    ];
    const [ax, ay] = p(t0);
    const [bx, by] = p(t1);
    const color = i === recolorIndex && recolor ? recolor : colors[i % colors.length];
    poly(ctx, [[ax, ay], [bx, by], [(ax + bx) / 2, (ay + by) / 2 + flagH]], color);
  }
}

// String lights: a sagging wire with glowing bulbs.
export function stringLights(ctx, x1, y1, x2, y2, colors, sag = 30, recolorIndex = -1, recolor = null, darkIndex = -1) {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2 + sag;
  ctx.strokeStyle = 'rgba(40,32,24,0.8)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, midY, x2, y2);
  ctx.stroke();
  const count = Math.max(6, Math.floor(Math.hypot(x2 - x1, y2 - y1) / 38));
  for (let i = 0; i < count; i += 1) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2;
    line(ctx, x, y, x, y + 7, 'rgba(40,32,24,0.8)', 1.6);
    if (i === darkIndex) {
      circle(ctx, x, y + 13, 5.5, '#4a4238');
    } else {
      const color = i === recolorIndex && recolor ? recolor : colors[i % colors.length];
      blob(ctx, x, y + 13, 11, 11, 'rgba(255,214,120,0.28)');
      circle(ctx, x, y + 13, 5.5, color);
      circle(ctx, x - 1.6, y + 11, 1.8, 'rgba(255,255,255,0.85)');
    }
  }
}

// A glowing lantern on a post or hanging: warm core, halo, dark cap.
export function lantern(ctx, x, y, s = 1, glow = '#ffd678', lit = true) {
  if (lit) blob(ctx, x, y, 26 * s, 26 * s, 'rgba(255,196,86,0.30)');
  ctx.fillStyle = '#2e2a33';
  roundRect(ctx, x - 8 * s, y - 13 * s, 16 * s, 26 * s, 3 * s);
  ctx.fill();
  ctx.fillStyle = lit ? glow : '#57534d';
  roundRect(ctx, x - 5.5 * s, y - 9 * s, 11 * s, 18 * s, 2 * s);
  ctx.fill();
  poly(ctx, [[x - 10 * s, y - 13 * s], [x + 10 * s, y - 13 * s], [x, y - 20 * s]], '#2e2a33');
  if (lit) circle(ctx, x, y, 3 * s, '#fff3cf');
}
