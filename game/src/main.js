// The Second Painting — boot, the frame loop, and wiring between the
// hunt (state.js), the gallery (render.js) and the player's hands
// (input.js). Photo mode (?shot=cover and friends) stages exact frames
// for screenshots: a seeded deal, some differences already circled,
// the clock held still.

import { LEVELS, PANEL } from './config.js';
import { Game } from './state.js';
import { Particles } from './particles.js';
import { layoutButtons, menuCards, overlayButtons, render } from './render.js';
import { attachInput, inside, panelAt } from './input.js';
import {
  isMuted, playClick, playComplete, playFind, playHint, playTick, playTimeUp, playWrong, setMuted,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || 7) || 7;
const shot = params.get('shot');

const game = new Game(seed);
const particles = new Particles();
const ui = {
  mouse: null,
  magnifier: false,
  hoverButton: null,
  hoverCard: null,
  keyboardCursor: null,
};

function announce(message) {
  if (status) status.textContent = message;
}

function panelPoint(panel, diff) {
  return {
    x: (panel === 0 ? PANEL.leftX : PANEL.rightX) + diff.x,
    y: PANEL.y + diff.y,
  };
}

function celebrateFind(event, now) {
  playFind(event.combo);
  for (let panel = 0; panel < 2; panel += 1) {
    const p = panelPoint(panel, event.diff);
    particles.burst(p.x, p.y);
    particles.ring(p.x, p.y);
  }
  const clicked = panelPoint(event.panel, event.diff);
  particles.floater(clicked.x, clicked.y - 44, `+${event.gained}`);
  announce(`Found: ${event.diff.label}. ${game.remaining} remain.`);
  void now;
}

function handleGuess(x, y, panel, now) {
  const event = game.guess(x, y, panel, now);
  if (event.kind === 'found') {
    celebrateFind(event, now);
  } else if (event.kind === 'complete') {
    celebrateFind(event, now);
    game.completeAt = now;
    playComplete();
    for (let i = 0; i < 5; i += 1) {
      particles.burst(240 + i * 200, 240 + (i % 2) * 120,
        ['#ffd678', '#e88ca0', '#8fd8ff', '#a8e6c8'], 34);
    }
    announce(`Painting restored. Score ${game.result.score}.`);
  } else if (event.kind === 'wrong') {
    playWrong();
    const origin = game.panelOrigin(panel);
    particles.puff(origin.x + x, origin.y + y);
    particles.floater(origin.x + x, origin.y + y - 36, '-5s', '#ff8a7a');
    announce(`Not a difference. ${game.remaining} remain, ${Math.ceil(game.secondsLeft)} seconds left.`);
  } else if (event.kind === 'timeup') {
    playWrong();
    playTimeUp();
    announce(`Time up. ${game.remaining} differences were still hiding.`);
  } else if (event.kind === 'already') {
    playClick();
  }
  return event;
}

function useHint(now) {
  const target = game.useHint(now);
  if (target) {
    playHint();
    for (let panel = 0; panel < 2; panel += 1) {
      const p = panelPoint(panel, target);
      particles.ring(p.x, p.y, '#8fd8ff');
    }
    announce('Hint: look inside the blue ring.');
  }
}

function pressButton(id, now) {
  playClick();
  if (id === 'hint') useHint(now);
  else if (id === 'magnifier') ui.magnifier = !ui.magnifier;
  else if (id === 'pause' || id === 'resume') {
    if (game.screen === 'playing') game.screen = 'paused';
    else if (game.screen === 'paused') game.screen = 'playing';
  } else if (id === 'restart' || id === 'replay') {
    game.startLevel(game.levelIndex, now);
  } else if (id === 'next') {
    game.startLevel(Math.min(LEVELS.length - 1, game.levelIndex + 1), now);
  } else if (id === 'gallery') {
    game.screen = 'menu';
  } else if (id === 'sound') {
    setMuted(!isMuted());
  }
}

function onPress(point) {
  const now = performance.now();
  if (game.screen === 'menu') {
    for (const card of menuCards()) {
      if (inside(point, card) && card.index < game.unlocked) {
        playClick();
        game.startLevel(card.index, now);
        announce(`${game.level.title}. Find ${game.dealt.length} differences.`);
        return;
      }
    }
    return;
  }
  for (const button of overlayButtons(game)) {
    if (inside(point, button)) {
      pressButton(button.id, now);
      return;
    }
  }
  for (const button of layoutButtons()) {
    if (inside(point, button)) {
      pressButton(button.id, now);
      return;
    }
  }
  if (game.screen !== 'playing') return;
  const hit = panelAt(point);
  if (hit) {
    ui.keyboardCursor = null;
    handleGuess(hit.x, hit.y, hit.panel, now);
  }
}

function onMove(point) {
  ui.mouse = point;
  ui.hoverButton = null;
  ui.hoverCard = null;
  if (game.screen === 'menu') {
    for (const card of menuCards()) {
      if (inside(point, card)) ui.hoverCard = card.index;
    }
    canvas.style.cursor = ui.hoverCard !== null && ui.hoverCard < game.unlocked ? 'pointer' : 'default';
    return;
  }
  for (const button of [...overlayButtons(game), ...layoutButtons()]) {
    if (inside(point, button)) ui.hoverButton = button.id;
  }
  canvas.style.cursor = ui.hoverButton ? 'pointer' : 'crosshair';
}

function moveKeyboardCursor(dx, dy) {
  if (!ui.keyboardCursor) {
    ui.keyboardCursor = { panel: 1, x: PANEL.w / 2, y: PANEL.h / 2 };
  }
  const cursor = ui.keyboardCursor;
  cursor.x = Math.max(8, Math.min(PANEL.w - 8, cursor.x + dx));
  cursor.y = Math.max(8, Math.min(PANEL.h - 8, cursor.y + dy));
}

function onKey(key, event) {
  const now = performance.now();
  const lower = key.toLowerCase();
  if (game.screen === 'menu') {
    const index = Number(key) - 1;
    if (index >= 0 && index < LEVELS.length && index < game.unlocked) {
      game.startLevel(index, now);
      return true;
    }
    return false;
  }
  if (lower === 'h') { useHint(now); return true; }
  if (lower === 'z') { ui.magnifier = !ui.magnifier; return true; }
  if (lower === 'm') { setMuted(!isMuted()); return true; }
  if (lower === 'p') { pressButton('pause', now); return true; }
  if (lower === 'r') { pressButton('restart', now); return true; }
  if (key === 'Escape') { pressButton('gallery', now); return true; }
  if (lower === 'n' && game.screen === 'complete') { pressButton('next', now); return true; }
  if (game.screen !== 'playing') return false;
  const step = event.shiftKey ? 42 : 16;
  if (key === 'ArrowLeft' || lower === 'a') { moveKeyboardCursor(-step, 0); return true; }
  if (key === 'ArrowRight' || lower === 'd') { moveKeyboardCursor(step, 0); return true; }
  if (key === 'ArrowUp' || lower === 'w') { moveKeyboardCursor(0, -step); return true; }
  if (key === 'ArrowDown' || lower === 's') { moveKeyboardCursor(0, step); return true; }
  if (key === 'Tab') {
    moveKeyboardCursor(0, 0);
    ui.keyboardCursor.panel = ui.keyboardCursor.panel === 0 ? 1 : 0;
    return true;
  }
  if (key === 'Enter' || key === ' ') {
    moveKeyboardCursor(0, 0);
    const { panel, x, y } = ui.keyboardCursor;
    handleGuess(x, y, panel, now);
    return true;
  }
  return false;
}

attachInput(canvas, {
  onPress,
  onMove,
  onLeave: () => { ui.mouse = null; ui.hoverButton = null; ui.hoverCard = null; },
  onKey,
});

// ---- photo mode: staged, still frames for screenshots -------------------
function stageShot(name) {
  const now = performance.now();
  const findFirst = (count) => {
    for (const diff of game.dealt.slice(0, count)) game.found.add(diff.id);
  };
  if (name === 'cover') {
    game.startLevel(0, now);
    findFirst(3);
    game.score = 375;
    game.combo = 2;
    game.comboEndsAt = now + 60000;
    game.secondsLeft = 96;
    game.say('Found it — 3 to go', now);
    game.messageUntil = now + 60000;
  } else if (name === 'bakery') {
    game.startLevel(1, now);
    findFirst(2);
    game.score = 225;
    game.secondsLeft = 88;
    game.hintsLeft = 2;
    game.hintsUsed = 1;
    const target = game.dealt.find((d) => !game.found.has(d.id));
    game.hintTarget = { id: target.id, until: now + 60000 };
    game.say('The curator glances at one corner…', now);
    game.messageUntil = now + 60000;
  } else if (name === 'garden') {
    game.startLevel(2, now);
    findFirst(4);
    game.score = 550;
    game.combo = 3;
    game.comboEndsAt = now + 60000;
    game.secondsLeft = 64;
    ui.magnifier = true;
    ui.mouse = { x: PANEL.rightX + 262, y: PANEL.y + 290 };
    game.say('Combo x4! 3 to go', now);
    game.messageUntil = now + 60000;
  } else if (name === 'complete') {
    game.startLevel(5, now);
    findFirst(game.dealt.length);
    game.secondsLeft = 47;
    game.score = 900;
    game.finishLevel(now);
    game.completeAt = now - 1400;
  } else if (name === 'menu') {
    game.screen = 'menu';
    game.unlocked = LEVELS.length;
    game.stars = [3, 2, 3, 1, 0, 0];
    game.totalScore = 4250;
  }
}

if (shot) {
  stageShot(shot);
  // One still frame, held: the same render a player sees, clock stopped.
  render(ctx, game, ui, performance.now(), 2.4);
} else {
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const event = game.tick(dt, now);
    if (event === 'tick') playTick();
    if (event === 'timeup') playTimeUp();
    particles.update(dt);
    render(ctx, game, ui, now, now / 1000);
    particles.draw(ctx);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
