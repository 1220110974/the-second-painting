// The hunt itself: which lies were dealt, what has been found, the clock,
// the combo chain, hints and mistakes. Rendering reads this; input feeds it.

import { LEVELS, PANEL, SCORING, starsFor } from './config.js';
import { paintingFor } from './scenes/index.js';
import { mulberry32, shuffled } from './rng.js';

export class Game {
  constructor(seed = 1) {
    this.seed = seed;
    this.screen = 'menu'; // menu | playing | paused | complete | timeup | gallery
    this.levelIndex = 0;
    this.totalScore = 0;
    this.stars = LEVELS.map(() => 0);
    this.unlocked = 1;
    this.loadProgress();
    this.resetLevelFields();
  }

  loadProgress() {
    try {
      const raw = window.localStorage.getItem('second-painting-progress');
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.stars)) {
        this.stars = LEVELS.map((_, i) => Math.max(0, Math.min(3, saved.stars[i] || 0)));
      }
      if (Number.isFinite(saved.unlocked)) {
        this.unlocked = Math.max(1, Math.min(LEVELS.length, saved.unlocked));
      }
      if (Number.isFinite(saved.totalScore)) this.totalScore = saved.totalScore;
    } catch {
      // A gallery with no memory is still a gallery.
    }
  }

  saveProgress() {
    try {
      window.localStorage.setItem('second-painting-progress', JSON.stringify({
        stars: this.stars,
        unlocked: this.unlocked,
        totalScore: this.totalScore,
      }));
    } catch {
      // Private browsing keeps its secrets; play on.
    }
  }

  resetLevelFields() {
    this.dealt = [];          // difference records in play
    this.found = new Set();   // ids already circled
    this.secondsLeft = 0;
    this.score = 0;
    this.combo = 0;
    this.comboEndsAt = 0;
    this.mistakes = 0;
    this.hintsLeft = SCORING.hintsPerLevel;
    this.hintsUsed = 0;
    this.hintTarget = null;   // { id, until } while a hint ring pulses
    this.lastWrong = null;    // { x, y, panel, at } for the red cross
    this.lastFind = null;     // { id, at } for the marker pop
    this.message = '';
    this.messageUntil = 0;
    this.elapsed = 0;
    this.result = null;
  }

  get level() {
    return LEVELS[this.levelIndex];
  }

  get painting() {
    return paintingFor(this.level.id);
  }

  get remaining() {
    return this.dealt.length - this.found.size;
  }

  get lies() {
    return new Set(this.dealt.map((d) => d.id));
  }

  startLevel(index, now = performance.now()) {
    this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    this.resetLevelFields();
    const rand = mulberry32(this.seed * 1000 + this.levelIndex * 77 + 13);
    const pool = shuffled(rand, this.painting.differences);
    // Deal a spread: never two lies crowding the same corner.
    const dealt = [];
    for (const candidate of pool) {
      if (dealt.length >= this.level.differences) break;
      const crowded = dealt.some((d) => Math.hypot(d.x - candidate.x, d.y - candidate.y) < 92);
      if (!crowded) dealt.push(candidate);
    }
    for (const candidate of pool) {
      if (dealt.length >= this.level.differences) break;
      if (!dealt.includes(candidate)) dealt.push(candidate);
    }
    this.dealt = dealt;
    this.secondsLeft = this.level.seconds;
    this.screen = 'playing';
    this.startedAt = now;
    this.say(`${this.level.title} — find ${this.dealt.length} differences`, now);
  }

  say(message, now = performance.now()) {
    this.message = message;
    this.messageUntil = now + 2600;
  }

  // A click in panel coordinates (either panel; x/y inside 560x500).
  // Returns an event describing what happened, for sound and particles.
  guess(x, y, panel, now = performance.now()) {
    if (this.screen !== 'playing') return { kind: 'ignored' };
    const radius = this.level.hitRadius;
    let nearest = null;
    let nearestDist = Infinity;
    for (const diff of this.dealt) {
      const dist = Math.hypot(diff.x - x, diff.y - y);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = diff;
      }
    }
    if (nearest && nearestDist <= radius) {
      if (this.found.has(nearest.id)) {
        this.say('Already circled — keep looking', now);
        return { kind: 'already', diff: nearest, panel };
      }
      this.found.add(nearest.id);
      this.combo = now <= this.comboEndsAt ? this.combo + 1 : 0;
      this.comboEndsAt = now + SCORING.comboWindowMs;
      const gained = SCORING.findBase + this.combo * SCORING.comboStep;
      this.score += gained;
      this.lastFind = { id: nearest.id, at: now };
      if (this.hintTarget && this.hintTarget.id === nearest.id) this.hintTarget = null;
      if (this.remaining === 0) {
        this.finishLevel(now);
        return { kind: 'complete', diff: nearest, gained, panel, combo: this.combo };
      }
      this.say(
        this.combo >= 2
          ? `Combo x${this.combo + 1}! ${this.remaining} to go`
          : `Found it — ${this.remaining} to go`,
        now,
      );
      return { kind: 'found', diff: nearest, gained, panel, combo: this.combo };
    }
    // A wrong guess costs time and score, and breaks the chain.
    this.mistakes += 1;
    this.combo = 0;
    this.comboEndsAt = 0;
    this.secondsLeft = Math.max(0, this.secondsLeft - SCORING.wrongPenaltySeconds);
    this.score = Math.max(0, this.score - SCORING.wrongPenaltyScore);
    this.lastWrong = { x, y, panel, at: now };
    this.say(`Not a difference — minus ${SCORING.wrongPenaltySeconds} seconds`, now);
    if (this.secondsLeft <= 0) {
      this.screen = 'timeup';
      return { kind: 'timeup', panel };
    }
    return { kind: 'wrong', x, y, panel };
  }

  useHint(now = performance.now()) {
    if (this.screen !== 'playing') return null;
    const unfound = this.dealt.filter((d) => !this.found.has(d.id));
    if (unfound.length === 0) return null;
    if (this.hintsLeft <= 0) {
      this.say('No hints left in this room', now);
      return null;
    }
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - SCORING.hintCostScore);
    const target = unfound[Math.floor(Math.random() * unfound.length)];
    this.hintTarget = { id: target.id, until: now + 3400 };
    this.say('The curator glances at one corner…', now);
    return target;
  }

  finishLevel(now = performance.now()) {
    const timeBonus = Math.round(this.secondsLeft) * SCORING.timeBonusPerSecond;
    const careBonus = (this.mistakes === 0 ? SCORING.noMistakeBonus : 0)
      + (this.hintsUsed === 0 ? SCORING.noHintBonus : 0);
    this.score += timeBonus + careBonus;
    const stars = starsFor({
      secondsLeft: this.secondsLeft,
      mistakes: this.mistakes,
      hintsUsed: this.hintsUsed,
    });
    this.result = {
      stars,
      timeBonus,
      careBonus,
      secondsLeft: Math.round(this.secondsLeft),
      mistakes: this.mistakes,
      hintsUsed: this.hintsUsed,
      score: this.score,
      lastLevel: this.levelIndex === LEVELS.length - 1,
    };
    this.stars[this.levelIndex] = Math.max(this.stars[this.levelIndex], stars);
    this.unlocked = Math.max(this.unlocked, Math.min(LEVELS.length, this.levelIndex + 2));
    this.totalScore += this.score;
    this.saveProgress();
    this.screen = 'complete';
    void now;
  }

  tick(dt, now = performance.now()) {
    this.elapsed += dt;
    if (this.screen !== 'playing') return null;
    const before = Math.ceil(this.secondsLeft);
    this.secondsLeft = Math.max(0, this.secondsLeft - dt);
    if (this.combo > 0 && now > this.comboEndsAt) this.combo = 0;
    if (this.hintTarget && now > this.hintTarget.until) this.hintTarget = null;
    if (this.secondsLeft <= 0) {
      this.screen = 'timeup';
      return 'timeup';
    }
    if (this.secondsLeft <= 10 && Math.ceil(this.secondsLeft) !== before) return 'tick';
    return null;
  }

  panelOrigin(panel) {
    return { x: panel === 0 ? PANEL.leftX : PANEL.rightX, y: PANEL.y };
  }
}
