// audio.js — every sound is synthesised with WebAudio: chimes, buzzes,
// hint shimmers and a small victory arpeggio. No audio files.

let context = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!context) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, startOffset, duration, type, volume, slideTo) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + startOffset;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

export function playFind(combo) {
  const lift = Math.min(combo, 8) * 40;
  tone(880 + lift, 0, 0.22, 'sine', 0.22);
  tone(1318 + lift, 0.07, 0.3, 'sine', 0.18);
  tone(1760 + lift, 0.14, 0.34, 'triangle', 0.12);
}

export function playWrong() {
  tone(196, 0, 0.28, 'sawtooth', 0.12, 130);
  tone(147, 0.05, 0.3, 'square', 0.06, 98);
}

export function playHint() {
  tone(1568, 0, 0.4, 'sine', 0.1);
  tone(2093, 0.12, 0.45, 'sine', 0.08);
}

export function playTick() {
  tone(1046, 0, 0.08, 'square', 0.05);
}

export function playWin() {
  [523, 659, 784, 1046, 1318].forEach((freq, i) => {
    tone(freq, i * 0.13, 0.5, 'triangle', 0.2);
  });
}

export function playLose() {
  [392, 330, 262, 196].forEach((freq, i) => {
    tone(freq, i * 0.18, 0.45, 'sine', 0.16);
  });
}

export function playClick() {
  tone(660, 0, 0.07, 'triangle', 0.08);
}
