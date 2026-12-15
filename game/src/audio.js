// Synthesized gallery sounds: a soft chime that climbs with your combo, a
// dull thud for a wrong guess, a sparkle for a hint. No audio files.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, { at = 0, dur = 0.22, type = 'sine', gain = 0.16 } = {}) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const start = ac.currentTime + at;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  env.gain.setValueAtTime(0, start);
  env.gain.linearRampToValueAtTime(gain, start + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

// Each chained find rings a step higher up a pentatonic ladder.
export function playFind(combo) {
  const ladder = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  const note = ladder[Math.min(combo, ladder.length - 1)];
  tone(note, { dur: 0.34, gain: 0.18 });
  tone(note * 2, { at: 0.02, dur: 0.2, gain: 0.06 });
  tone(note * 1.5, { at: 0.07, dur: 0.26, gain: 0.09 });
}

export function playWrong() {
  tone(146.83, { dur: 0.24, type: 'triangle', gain: 0.2 });
  tone(110, { at: 0.05, dur: 0.3, type: 'triangle', gain: 0.16 });
}

export function playHint() {
  tone(1567.98, { dur: 0.3, gain: 0.1 });
  tone(2093, { at: 0.09, dur: 0.36, gain: 0.08 });
}

export function playTick() {
  tone(1174.66, { dur: 0.07, type: 'square', gain: 0.045 });
}

export function playComplete() {
  [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((note, i) => {
    tone(note, { at: i * 0.11, dur: 0.5, gain: 0.15 });
  });
  tone(261.63, { dur: 0.9, type: 'triangle', gain: 0.1 });
}

export function playTimeUp() {
  [392, 329.63, 261.63].forEach((note, i) => {
    tone(note, { at: i * 0.18, dur: 0.42, type: 'triangle', gain: 0.15 });
  });
}

export function playClick() {
  tone(783.99, { dur: 0.08, gain: 0.07 });
}
