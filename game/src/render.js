// The gallery itself: lamplit wall, gilt frames, the heads-up display,
// markers on found differences, menu cards and settlement plaques.
// Paintings render to offscreen canvases first, so the magnifier can lift
// a true zoomed copy of either panel.

import { LEVELS, PANEL, VIEW, formatClock } from './config.js';
import { paintingFor } from './scenes/index.js';
import { blob, circle, line, poly, roundRect, text } from './draw.js';
import { isMuted } from './audio.js';

const offscreens = [document.createElement('canvas'), document.createElement('canvas')];
for (const c of offscreens) {
  c.width = PANEL.w;
  c.height = PANEL.h;
}
const thumbCache = new Map();

function paintPanel(game, panel, t) {
  const canvas = offscreens[panel];
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, PANEL.w, PANEL.h);
  const lies = panel === 1 ? game.lies : new Set();
  game.painting.paint(ctx, lies, t);
  return canvas;
}

function thumbnail(levelId) {
  if (!thumbCache.has(levelId)) {
    const canvas = document.createElement('canvas');
    canvas.width = PANEL.w;
    canvas.height = PANEL.h;
    paintingFor(levelId).paint(canvas.getContext('2d'), new Set(), 2.4);
    thumbCache.set(levelId, canvas);
  }
  return thumbCache.get(levelId);
}

export function layoutButtons() {
  const y = 656;
  const defs = [
    ['hint', 'Hint', 'H'],
    ['magnifier', 'Magnifier', 'Z'],
    ['pause', 'Pause', 'P'],
    ['restart', 'Restart', 'R'],
    ['gallery', 'Gallery', 'Esc'],
    ['sound', 'Sound', 'M'],
  ];
  let x = 36;
  return defs.map(([id, label, key]) => {
    const w = id === 'magnifier' ? 196 : 172;
    const rect = { id, label, key, x, y, w, h: 48 };
    x += w + 14;
    return rect;
  });
}

export function menuCards() {
  const cards = [];
  const w = 384;
  const h = 218;
  for (let i = 0; i < LEVELS.length; i += 1) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    cards.push({ index: i, x: 44 + col * (w + 20), y: 196 + row * (h + 18), w, h });
  }
  return cards;
}

export function overlayButtons(game) {
  let defs = [];
  if (game.screen === 'complete') {
    const next = game.result && !game.result.lastLevel;
    defs = [
      ...(next ? [{ id: 'next', label: 'Next painting' }] : []),
      { id: 'replay', label: 'Play again' },
      { id: 'gallery', label: 'Gallery' },
    ];
  } else if (game.screen === 'timeup' || game.screen === 'paused') {
    defs = [
      { id: game.screen === 'paused' ? 'resume' : 'replay', label: game.screen === 'paused' ? 'Resume' : 'Try again' },
      { id: 'gallery', label: 'Gallery' },
    ];
  }
  const w = 190;
  const gap = 16;
  const totalW = defs.length * w + (defs.length - 1) * gap;
  const startX = VIEW.w / 2 - totalW / 2;
  return defs.map((def, i) => ({ ...def, x: startX + i * (w + gap), y: 516, w, h: 52 }));
}

function drawWall(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.h);
  g.addColorStop(0, '#2e2430');
  g.addColorStop(0.72, '#3a2c33');
  g.addColorStop(1, '#241b20');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  // damask stripes
  ctx.fillStyle = 'rgba(255,220,170,0.045)';
  for (let x = 24; x < VIEW.w; x += 72) ctx.fillRect(x, 0, 30, 636);
  // picture lights glow
  for (const cx of [PANEL.leftX + PANEL.w / 2, PANEL.rightX + PANEL.w / 2]) {
    const glow = ctx.createRadialGradient(cx, 96, 20, cx, 330, 430);
    glow.addColorStop(0, 'rgba(255,214,140,0.20)');
    glow.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 440, 0, 880, 660);
  }
  // floor
  ctx.fillStyle = '#1d1512';
  ctx.fillRect(0, 636, VIEW.w, 84);
  ctx.fillStyle = 'rgba(255,214,140,0.06)';
  ctx.fillRect(0, 636, VIEW.w, 3);
  for (let i = 0; i < 16; i += 1) {
    line(ctx, i * 86, 720, i * 86 + 40, 639, 'rgba(0,0,0,0.35)', 2);
  }
}

function drawFrame(ctx, x, y) {
  // gilt frame with a dark liner
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  roundRect(ctx, x - 13, y - 9, PANEL.w + 28, PANEL.h + 28, 8);
  ctx.fill();
  const gold = ctx.createLinearGradient(x, y - 16, x, y + PANEL.h + 16);
  gold.addColorStop(0, '#d8b25e');
  gold.addColorStop(0.5, '#a87f34');
  gold.addColorStop(1, '#c9a24a');
  ctx.fillStyle = gold;
  roundRect(ctx, x - 16, y - 16, PANEL.w + 32, PANEL.h + 32, 8);
  ctx.fill();
  ctx.fillStyle = '#3a2c1c';
  roundRect(ctx, x - 7, y - 7, PANEL.w + 14, PANEL.h + 14, 4);
  ctx.fill();
  // corner rosettes
  for (const [rx, ry] of [[x - 16, y - 16], [x + PANEL.w + 16, y - 16], [x - 16, y + PANEL.h + 16], [x + PANEL.w + 16, y + PANEL.h + 16]]) {
    circle(ctx, rx, ry, 9, '#e8c87a');
    circle(ctx, rx, ry, 4.6, '#a87f34');
  }
  // picture light bar
  ctx.fillStyle = '#8a6a34';
  roundRect(ctx, x + PANEL.w / 2 - 90, y - 30, 180, 9, 4);
  ctx.fill();
  blob(ctx, x + PANEL.w / 2, y - 20, 110, 10, 'rgba(255,224,160,0.35)');
}

function drawPlaque(ctx, cx, y, label) {
  ctx.fillStyle = '#c9a24a';
  roundRect(ctx, cx - 86, y, 172, 30, 5);
  ctx.fill();
  ctx.fillStyle = '#a87f34';
  roundRect(ctx, cx - 82, y + 3, 164, 24, 4);
  ctx.fill();
  text(ctx, label, cx, y + 15.5, { size: 15, color: '#2b1f0e' });
}

function drawMarker(ctx, x, y, number, pop, now) {
  const scale = pop ? 1 + Math.max(0, 0.55 - (now - pop) / 380) : 1;
  const r = 27 * scale;
  blob(ctx, x, y, r + 7, r + 7, 'rgba(255,205,90,0.30)');
  ctx.strokeStyle = '#ffd678';
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,58,10,0.85)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(x, y, r + 3.4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r - 3.6, 0, Math.PI * 2);
  ctx.stroke();
  // numbered badge
  circle(ctx, x + r * 0.74, y - r * 0.74, 12.5, '#c2543f');
  ctx.strokeStyle = '#fff3cf';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(x + r * 0.74, y - r * 0.74, 12.5, 0, Math.PI * 2);
  ctx.stroke();
  text(ctx, String(number), x + r * 0.74, y - r * 0.74 + 0.5, { size: 14, color: '#ffffff' });
}

function drawHud(ctx, game, now) {
  // left: exhibition title and painting name
  text(ctx, 'THE SECOND PAINTING', 38, 30, { size: 21, color: '#f0d9a8', align: 'left' });
  text(ctx, `${game.level.room} · ${game.level.title}`, 38, 58, { size: 16.5, color: '#e8ddcb', align: 'left', weight: 'normal' });
  text(ctx, game.level.painter, 38, 80, { size: 13.5, color: 'rgba(232,221,203,0.62)', align: 'left', weight: 'normal' });
  // centre: the counter the whole game hangs on
  const cx = VIEW.w / 2;
  ctx.fillStyle = 'rgba(20,14,18,0.55)';
  roundRect(ctx, cx - 212, 12, 424, 84, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(216,178,94,0.55)';
  ctx.lineWidth = 1.8;
  roundRect(ctx, cx - 212, 12, 424, 84, 14);
  ctx.stroke();
  text(ctx, `${game.found.size} found · ${game.remaining} remain`, cx, 42, { size: 31, color: '#fff3cf' });
  // progress pips
  const total = game.dealt.length || game.level.differences;
  const pipW = 30;
  const startX = cx - ((total - 1) * pipW) / 2;
  for (let i = 0; i < total; i += 1) {
    const px = startX + i * pipW;
    if (i < game.found.size) {
      circle(ctx, px, 76, 9, '#ffd678');
      text(ctx, '✓', px, 76.5, { size: 12, color: '#5a3a0a' });
    } else {
      ctx.strokeStyle = 'rgba(255,243,207,0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, 76, 9, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // right: score, combo, clock
  const rx = VIEW.w - 38;
  text(ctx, `SCORE ${game.score.toLocaleString('en-US')}`, rx, 30, { size: 21, color: '#f0d9a8', align: 'right' });
  if (game.combo >= 1 && game.screen === 'playing') {
    const pulse = 1 + Math.sin(now / 130) * 0.06;
    ctx.save();
    ctx.translate(rx, 56);
    ctx.scale(pulse, pulse);
    text(ctx, `COMBO x${game.combo + 1}`, 0, 0, { size: 17, color: '#ffb35c', align: 'right' });
    ctx.restore();
  } else {
    text(ctx, `Gallery total ${game.totalScore.toLocaleString('en-US')}`, rx, 56, { size: 14.5, color: 'rgba(232,221,203,0.66)', align: 'right', weight: 'normal' });
  }
  const urgent = game.secondsLeft <= 20 && game.screen === 'playing';
  const clockColor = urgent && Math.floor(now / 400) % 2 === 0 ? '#ff8a7a' : '#fff3cf';
  text(ctx, formatClock(game.secondsLeft), rx, 84, { size: 24, color: clockColor, align: 'right' });
  // timer bar along the very top of the wall
  const frac = Math.max(0, Math.min(1, game.secondsLeft / game.level.seconds));
  ctx.fillStyle = 'rgba(255,243,207,0.16)';
  ctx.fillRect(0, 0, VIEW.w, 6);
  ctx.fillStyle = urgent ? '#e86a5a' : '#d8b25e';
  if (frac > 0) ctx.fillRect(0, 0, VIEW.w * frac, 6);
  // message pill, floating over the floor between the plaques
  if (game.message && now < game.messageUntil && game.screen === 'playing') {
    const fade = Math.min(1, (game.messageUntil - now) / 500);
    ctx.globalAlpha = fade;
    ctx.font = 'bold 16.5px Georgia, serif';
    const w = ctx.measureText(game.message).width + 44;
    ctx.fillStyle = 'rgba(20,14,18,0.82)';
    roundRect(ctx, cx - w / 2, 610, w, 32, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(216,178,94,0.65)';
    ctx.lineWidth = 1.6;
    roundRect(ctx, cx - w / 2, 610, w, 32, 16);
    ctx.stroke();
    text(ctx, game.message, cx, 626.5, { size: 16.5, color: '#ffe9b8' });
    ctx.globalAlpha = 1;
  }
}

function drawButtons(ctx, game, ui) {
  for (const button of layoutButtons()) {
    const active = (button.id === 'magnifier' && ui.magnifier)
      || (button.id === 'sound' && !isMuted());
    const hover = ui.hoverButton === button.id;
    ctx.fillStyle = active ? '#5a4630' : hover ? '#453845' : 'rgba(42,33,40,0.92)';
    roundRect(ctx, button.x, button.y, button.w, button.h, 11);
    ctx.fill();
    ctx.strokeStyle = active ? '#ffd678' : 'rgba(216,178,94,0.5)';
    ctx.lineWidth = active ? 2.4 : 1.6;
    roundRect(ctx, button.x, button.y, button.w, button.h, 11);
    ctx.stroke();
    let label = button.label;
    if (button.id === 'hint') label = `Hint · ${game.hintsLeft} left`;
    if (button.id === 'sound') label = isMuted() ? 'Sound off' : 'Sound on';
    if (button.id === 'pause' && game.screen === 'paused') label = 'Resume';
    text(ctx, label, button.x + button.w / 2, button.y + 19, { size: 17, color: '#f0e2c8' });
    text(ctx, button.key, button.x + button.w / 2, button.y + 37, { size: 11.5, color: 'rgba(240,226,200,0.55)', weight: 'normal' });
  }
  // mistakes tally, tucked under the painter's name
  if (game.mistakes > 0) {
    text(ctx, `${game.mistakes} mistake${game.mistakes === 1 ? '' : 's'} · −5s each`,
      38, 98, { size: 13, color: '#ff9d8a', align: 'left', weight: 'normal' });
  }
}

function drawPanels(ctx, game, ui, now, t) {
  const origins = [PANEL.leftX, PANEL.rightX];
  const labels = ['THE ORIGINAL', 'THE COPY'];
  const foundOrder = [...game.found];
  for (let panel = 0; panel < 2; panel += 1) {
    const x = origins[panel];
    const y = PANEL.y;
    drawFrame(ctx, x, y);
    const canvas = paintPanel(game, panel, t);
    ctx.save();
    roundRect(ctx, x, y, PANEL.w, PANEL.h, 3);
    ctx.clip();
    ctx.drawImage(canvas, x, y);
    // gentle vignette so the painting sits in its frame
    const v = ctx.createRadialGradient(x + PANEL.w / 2, y + PANEL.h / 2, PANEL.h * 0.42, x + PANEL.w / 2, y + PANEL.h / 2, PANEL.h * 0.86);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(20,12,8,0.20)');
    ctx.fillStyle = v;
    ctx.fillRect(x, y, PANEL.w, PANEL.h);
    ctx.restore();
    drawPlaque(ctx, x + PANEL.w / 2, y + PANEL.h + 8, labels[panel]);
    // found markers on both panels
    foundOrder.forEach((id, i) => {
      const diff = game.dealt.find((d) => d.id === id);
      if (!diff) return;
      const pop = game.lastFind && game.lastFind.id === id ? game.lastFind.at : null;
      drawMarker(ctx, x + diff.x, y + diff.y, i + 1, pop, now);
    });
    // hint ring on both panels
    if (game.hintTarget && game.screen === 'playing') {
      const diff = game.dealt.find((d) => d.id === game.hintTarget.id);
      if (diff) {
        const pulse = 44 + Math.sin(now / 180) * 9;
        ctx.strokeStyle = '#8fd8ff';
        ctx.lineWidth = 3.6;
        ctx.setLineDash([10, 8]);
        ctx.lineDashOffset = -now / 28;
        ctx.beginPath();
        ctx.arc(x + diff.x, y + diff.y, pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        blob(ctx, x + diff.x, y + diff.y - pulse - 14, 34, 13, 'rgba(30,60,90,0.85)');
        text(ctx, 'HINT', x + diff.x, y + diff.y - pulse - 13.5, { size: 13, color: '#cfeaff' });
      }
    }
    // time-up reveal: dashed red rings on what was missed
    if (game.screen === 'timeup') {
      for (const diff of game.dealt) {
        if (game.found.has(diff.id)) continue;
        ctx.strokeStyle = '#ff8a7a';
        ctx.lineWidth = 3.4;
        ctx.setLineDash([8, 7]);
        ctx.beginPath();
        ctx.arc(x + diff.x, y + diff.y, 30 + Math.sin(now / 220) * 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    // wrong-guess cross
    if (game.lastWrong && game.lastWrong.panel === panel && now - game.lastWrong.at < 750) {
      const fade = 1 - (now - game.lastWrong.at) / 750;
      const wx = x + game.lastWrong.x;
      const wy = y + game.lastWrong.y;
      ctx.globalAlpha = fade;
      ctx.strokeStyle = '#ff6a5a';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      line(ctx, wx - 14, wy - 14, wx + 14, wy + 14, '#ff6a5a', 5);
      line(ctx, wx + 14, wy - 14, wx - 14, wy + 14, '#ff6a5a', 5);
      ctx.globalAlpha = 1;
    }
  }
  // keyboard crosshair
  if (ui.keyboardCursor && game.screen === 'playing') {
    const { panel, x, y } = ui.keyboardCursor;
    const cx = origins[panel] + x;
    const cy = PANEL.y + y;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, 17, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, cx - 25, cy, cx - 9, cy, '#ffffff', 2.4);
    line(ctx, cx + 9, cy, cx + 25, cy, '#ffffff', 2.4);
    line(ctx, cx, cy - 25, cx, cy - 9, '#ffffff', 2.4);
    line(ctx, cx, cy + 9, cx, cy + 25, '#ffffff', 2.4);
    circle(ctx, cx, cy, 2.6, '#ffd678');
  }
  // magnifier loupe
  if (ui.magnifier && ui.mouse && game.screen === 'playing') {
    const { x: mx, y: my } = ui.mouse;
    for (let panel = 0; panel < 2; panel += 1) {
      const x = origins[panel];
      if (mx >= x && mx <= x + PANEL.w && my >= PANEL.y && my <= PANEL.y + PANEL.h) {
        const zoom = 2.1;
        const r = 96;
        const srcX = mx - x;
        const srcY = my - PANEL.y;
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, r, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(
          offscreens[panel],
          srcX - r / zoom, srcY - r / zoom, (r * 2) / zoom, (r * 2) / zoom,
          mx - r, my - r, r * 2, r * 2,
        );
        ctx.restore();
        ctx.strokeStyle = '#d8b25e';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(mx, my, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(58,44,28,0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(mx, my, r + 3.6, 0, Math.PI * 2);
        ctx.stroke();
        line(ctx, mx + r * 0.72, my + r * 0.72, mx + r * 1.18, my + r * 1.18, '#8a6a34', 13);
        circle(ctx, mx, my, 3, 'rgba(255,214,120,0.9)');
      }
    }
  }
}

function drawStar(ctx, x, y, r, filled) {
  ctx.fillStyle = filled ? '#ffd678' : 'rgba(255,243,207,0.22)';
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.46;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  if (filled) {
    ctx.strokeStyle = '#a87f34';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
}

function drawOverlayCard(ctx, title, subtitle) {
  ctx.fillStyle = 'rgba(16,11,16,0.62)';
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  const cardX = 340;
  const cardY = 150;
  const cardW = 600;
  const cardH = 430;
  ctx.fillStyle = '#2e2430';
  roundRect(ctx, cardX, cardY, cardW, cardH, 18);
  ctx.fill();
  ctx.strokeStyle = '#d8b25e';
  ctx.lineWidth = 2.6;
  roundRect(ctx, cardX, cardY, cardW, cardH, 18);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(216,178,94,0.4)';
  ctx.lineWidth = 1.4;
  roundRect(ctx, cardX + 10, cardY + 10, cardW - 20, cardH - 20, 13);
  ctx.stroke();
  text(ctx, title, VIEW.w / 2, cardY + 58, { size: 40, color: '#fff3cf' });
  if (subtitle) text(ctx, subtitle, VIEW.w / 2, cardY + 96, { size: 17, color: 'rgba(240,226,200,0.78)', weight: 'normal' });
  return { cardX, cardY, cardW, cardH };
}

function drawOverlayButtons(ctx, game, ui) {
  for (const button of overlayButtons(game)) {
    const hover = ui.hoverButton === button.id;
    ctx.fillStyle = button.id === 'next' || button.id === 'resume' ? '#8a6a34' : hover ? '#453845' : 'rgba(42,33,40,0.95)';
    roundRect(ctx, button.x, button.y, button.w, button.h, 11);
    ctx.fill();
    ctx.strokeStyle = '#d8b25e';
    ctx.lineWidth = 2;
    roundRect(ctx, button.x, button.y, button.w, button.h, 11);
    ctx.stroke();
    text(ctx, button.label, button.x + button.w / 2, button.y + button.h / 2 + 1, { size: 18, color: '#fff3cf' });
  }
}

function drawComplete(ctx, game, ui, now) {
  const result = game.result;
  const title = result.lastLevel ? 'The Gallery Is Yours' : 'Painting Restored';
  const subtitle = result.lastLevel
    ? 'Every forgery in the building, found. The curator applauds.'
    : `${game.level.title} — every lie circled in gold.`;
  drawOverlayCard(ctx, title, subtitle);
  for (let i = 0; i < 3; i += 1) {
    const appear = Math.min(1, Math.max(0, (now - (game.completeAt || now) - i * 260) / 300));
    const r = (i === 1 ? 40 : 32) * (0.4 + 0.6 * appear);
    drawStar(ctx, VIEW.w / 2 + (i - 1) * 96, 300, r, i < result.stars && appear > 0.3);
  }
  const rows = [
    ['Differences found', `${game.dealt.length} of ${game.dealt.length}`],
    ['Time to spare', `${result.secondsLeft}s · +${result.timeBonus}`],
    ['Mistakes', result.mistakes === 0 ? 'none' : String(result.mistakes)],
    ['Hints used', result.hintsUsed === 0 ? 'none' : String(result.hintsUsed)],
    ['Care bonus', result.careBonus > 0 ? `+${result.careBonus}` : '—'],
  ];
  rows.forEach(([label, value], i) => {
    const y = 356 + i * 27;
    text(ctx, label, 452, y, { size: 16.5, color: 'rgba(240,226,200,0.75)', align: 'left', weight: 'normal' });
    text(ctx, value, 828, y, { size: 16.5, color: '#fff3cf', align: 'right' });
  });
  line(ctx, 452, 476, 828, 476, 'rgba(216,178,94,0.5)', 1.6);
  text(ctx, `Score ${result.score.toLocaleString('en-US')} · Gallery total ${game.totalScore.toLocaleString('en-US')}`,
    VIEW.w / 2, 496, { size: 19, color: '#ffd678' });
  drawOverlayButtons(ctx, game, ui);
}

function drawTimeUp(ctx, game, ui) {
  drawOverlayCard(ctx, "The Gallery Closes", `${game.remaining} difference${game.remaining === 1 ? '' : 's'} still hiding — circled in red behind this card.`);
  text(ctx, `${game.found.size} of ${game.dealt.length} found`, VIEW.w / 2, 320, { size: 34, color: '#fff3cf' });
  text(ctx, 'Wrong guesses cost 5 seconds each. The magnifier (Z) is your friend,', VIEW.w / 2, 372, { size: 16.5, color: 'rgba(240,226,200,0.78)', weight: 'normal' });
  text(ctx, 'and a hint (H) beats a guess when the clock is loud.', VIEW.w / 2, 398, { size: 16.5, color: 'rgba(240,226,200,0.78)', weight: 'normal' });
  drawOverlayButtons(ctx, game, ui);
}

function drawPaused(ctx, game, ui) {
  drawOverlayCard(ctx, 'Paused', 'The paintings wait. They are good at that.');
  text(ctx, `${game.level.title} · ${game.found.size} found · ${game.remaining} remain`, VIEW.w / 2, 330, { size: 20, color: '#fff3cf' });
  text(ctx, 'Click a difference on either painting · H hint · Z magnifier', VIEW.w / 2, 384, { size: 16, color: 'rgba(240,226,200,0.75)', weight: 'normal' });
  text(ctx, 'Arrow keys move a crosshair, Enter circles it, Tab switches painting', VIEW.w / 2, 410, { size: 16, color: 'rgba(240,226,200,0.75)', weight: 'normal' });
  drawOverlayButtons(ctx, game, ui);
}

function drawMenu(ctx, game, ui, now) {
  drawWall(ctx);
  text(ctx, 'THE SECOND PAINTING', VIEW.w / 2, 62, { size: 52, color: '#fff3cf' });
  text(ctx, 'Six beloved paintings. Six shameless copies. Circle every difference before the gallery clock runs out.',
    VIEW.w / 2, 104, { size: 17.5, color: 'rgba(240,226,200,0.85)', weight: 'normal' });
  text(ctx, `Gallery total ${game.totalScore.toLocaleString('en-US')} · Click a painting to begin · H hint · Z magnifier · wrong guesses −5s`,
    VIEW.w / 2, 134, { size: 15, color: 'rgba(240,226,200,0.6)', weight: 'normal' });
  const cards = menuCards();
  cards.forEach((card, i) => {
    const level = LEVELS[i];
    const locked = i >= game.unlocked;
    const hover = ui.hoverCard === i && !locked;
    const lift = hover ? -5 : 0;
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    roundRect(ctx, card.x - 4, card.y + 6 + lift, card.w + 8, card.h + 8, 10);
    ctx.fill();
    ctx.fillStyle = hover ? '#d8b25e' : '#a87f34';
    roundRect(ctx, card.x - 6, card.y - 6 + lift, card.w + 12, card.h + 12, 10);
    ctx.fill();
    ctx.save();
    roundRect(ctx, card.x, card.y + lift, card.w, card.h - 58, 5);
    ctx.clip();
    // Centre-crop the painting to the card's wide shape, never squash it.
    const cropH = PANEL.w * ((card.h - 58) / card.w);
    ctx.drawImage(
      thumbnail(level.id),
      0, (PANEL.h - cropH) / 2, PANEL.w, cropH,
      card.x, card.y + lift, card.w, card.h - 58,
    );
    if (locked) {
      ctx.fillStyle = 'rgba(24,18,24,0.72)';
      ctx.fillRect(card.x, card.y + lift, card.w, card.h - 58);
    }
    ctx.restore();
    ctx.fillStyle = '#2e2430';
    ctx.fillRect(card.x, card.y + card.h - 58 + lift, card.w, 58);
    text(ctx, level.title, card.x + 16, card.y + card.h - 40 + lift, { size: 18.5, color: '#fff3cf', align: 'left' });
    text(ctx, locked ? 'Finish the previous room to enter' : `${level.room} · ${level.differences} differences · ${formatClock(level.seconds)}`,
      card.x + 16, card.y + card.h - 16 + lift, { size: 13.5, color: 'rgba(240,226,200,0.66)', align: 'left', weight: 'normal' });
    for (let s = 0; s < 3; s += 1) {
      drawStar(ctx, card.x + card.w - 74 + s * 30, card.y + card.h - 30 + lift, 12, s < game.stars[i]);
    }
    if (locked) {
      blob(ctx, card.x + card.w / 2, card.y + (card.h - 58) / 2 + lift, 74, 20, 'rgba(20,14,18,0.8)');
      text(ctx, 'LOCKED', card.x + card.w / 2, card.y + (card.h - 58) / 2 + lift + 0.5, { size: 17, color: '#f0d9a8' });
    }
  });
  void now;
}

export function render(ctx, game, ui, now, t) {
  if (game.screen === 'menu') {
    drawMenu(ctx, game, ui, now);
    return;
  }
  drawWall(ctx);
  drawPanels(ctx, game, ui, now, t);
  drawHud(ctx, game, now);
  drawButtons(ctx, game, ui);
  if (game.screen === 'complete') drawComplete(ctx, game, ui, now);
  else if (game.screen === 'timeup') drawTimeUp(ctx, game, ui);
  else if (game.screen === 'paused') drawPaused(ctx, game, ui);
}
