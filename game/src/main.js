// main.js — wires Miro's Double Atlas together: plate loading, mouse and
// keyboard hunting, the clock loop, overlays, unlock progress and the
// screenshot poses (?shot=cover and friends) used for the entry photos.

import { SCENES, sceneById } from './scenes.js';
import { paintPlate, twinFlipSet } from './paint-scenes.js';
import {
  createRound, judgeClick, applyFind, applyWrong, applyHint, tickClock,
  starsForRound, remainingCount, isFound,
} from './game-state.js';
import { makePlateCanvas, drawPanel, updateHud } from './render.js';
import {
  playFind, playWrong, playHint, playTick, playWin, playLose, playClick,
  setMuted, isMuted,
} from './audio.js';

const els = {
  left: document.getElementById('plate-left'),
  right: document.getElementById('plate-right'),
  frameLeft: document.getElementById('frame-left'),
  frameRight: document.getElementById('frame-right'),
  foundCount: document.getElementById('found-count'),
  hidingCount: document.getElementById('hiding-count'),
  clock: document.getElementById('clock'),
  timerFill: document.getElementById('timer-fill'),
  score: document.getElementById('score'),
  combo: document.getElementById('combo'),
  hearts: document.getElementById('hearts'),
  hintButton: document.getElementById('hint-button'),
  pauseButton: document.getElementById('pause-button'),
  restartButton: document.getElementById('restart-button'),
  muteButton: document.getElementById('mute-button'),
  plateTitle: document.getElementById('plate-title'),
  plateBlurb: document.getElementById('plate-blurb'),
  sceneDots: document.getElementById('scene-dots'),
  message: document.getElementById('message'),
  overlay: document.getElementById('overlay'),
  overlayTitle: document.getElementById('overlay-title'),
  overlayText: document.getElementById('overlay-text'),
  overlayStars: document.getElementById('overlay-stars'),
  overlayPrimary: document.getElementById('overlay-primary'),
  overlaySecondary: document.getElementById('overlay-secondary'),
};

const PROGRESS_KEY = 'miros-double-atlas-progress';
let progress = loadProgress();
let sceneIndex = 0;
let scene = SCENES[0];
let round = createRound(scene);
let baseLeft = null;
let baseRight = null;
let paused = false;
let overlayMode = null;
let sparks = [];
let wrongMarks = [];
let hintMark = null;
let freshId = null;
let reticle = { x: 300, y: 250, panel: 'left', visible: false };
let lastTickSecond = -1;
let poseFrozen = false;

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) { /* private mode: play without saving */ }
  return { unlocked: 1, stars: {}, bestScore: {} };
}

function saveProgress() {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (err) { /* ignore */ }
}

function say(text) {
  els.message.textContent = text;
}

function buildSceneDots() {
  els.sceneDots.innerHTML = '';
  SCENES.forEach((entry, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'scene-dot';
    dot.textContent = String(index + 1);
    dot.title = entry.plate + ' · ' + entry.title;
    if (index === sceneIndex) dot.classList.add('current');
    if (progress.stars[entry.id]) dot.classList.add('cleared');
    if (index >= progress.unlocked) {
      dot.classList.add('locked');
      dot.disabled = true;
      dot.title += ' (locked — clear the plate before it)';
    }
    dot.addEventListener('click', () => {
      playClick();
      startScene(index);
    });
    els.sceneDots.appendChild(dot);
  });
}

function startScene(index) {
  sceneIndex = index;
  scene = SCENES[index];
  round = createRound(scene);
  baseLeft = makePlateCanvas(scene, new Set(), paintPlate);
  baseRight = makePlateCanvas(scene, twinFlipSet(scene), paintPlate);
  sparks = [];
  wrongMarks = [];
  hintMark = null;
  freshId = null;
  paused = false;
  overlayMode = null;
  poseFrozen = false;
  lastTickSecond = -1;
  reticle = { x: 300, y: 250, panel: 'left', visible: false };
  els.overlay.hidden = true;
  els.pauseButton.textContent = 'Pause';
  say('Click a difference in either picture — it gets ringed in both.');
  buildSceneDots();
  updateHud(els, scene, round);
}

function foundDifferences() {
  return scene.differences.filter((d) => isFound(round, d.id));
}

function draw(now) {
  const view = {
    foundDifferences: foundDifferences(),
    freshId,
    sparks,
    wrongMarks,
    hint: hintMark,
    reticle,
    reticleHere: false,
  };
  view.reticleHere = reticle.panel === 'left';
  drawPanel(els.left.getContext('2d'), baseLeft, view, now);
  view.reticleHere = reticle.panel === 'right';
  drawPanel(els.right.getContext('2d'), baseRight, view, now);
}

function shakeFrames() {
  for (const frame of [els.frameLeft, els.frameRight]) {
    frame.classList.remove('shaking');
    void frame.offsetWidth;
    frame.classList.add('shaking');
  }
}

function showOverlay(mode, title, text, stars, primaryLabel, secondaryLabel) {
  overlayMode = mode;
  els.overlayTitle.textContent = title;
  els.overlayText.textContent = text;
  els.overlayStars.textContent = stars > 0 ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
  els.overlayPrimary.textContent = primaryLabel;
  els.overlaySecondary.textContent = secondaryLabel;
  els.overlaySecondary.hidden = !secondaryLabel;
  els.overlay.hidden = false;
}

function finishRound() {
  if (round.won) {
    const stars = starsForRound(round);
    progress.stars[scene.id] = Math.max(progress.stars[scene.id] || 0, stars);
    progress.bestScore[scene.id] = Math.max(progress.bestScore[scene.id] || 0, round.score);
    progress.unlocked = Math.max(progress.unlocked, Math.min(SCENES.length, sceneIndex + 2));
    saveProgress();
    buildSceneDots();
    playWin();
    const last = sceneIndex === SCENES.length - 1;
    showOverlay(
      last ? 'campaign' : 'won',
      last ? 'Atlas complete!' : 'Plate complete!',
      last
        ? 'Every plate in Miro\u2019s atlas is solved. Final plate score ' + round.score +
          ' with ' + Math.ceil(round.secondsLeft) + 's to spare. Replay any plate from the numbered dots.'
        : 'All ' + round.total + ' differences found. Score ' + round.score +
          ' (time bonus included), best combo \u00d7' + round.bestCombo + '.',
      stars,
      last ? 'Replay the volcano' : 'Next plate \u2192',
      'Replay this plate',
    );
  } else {
    playLose();
    const reason = round.hearts <= 0 ? 'Out of hearts.' : 'Time ran out.';
    showOverlay(
      'lost',
      'The copyist wins this round',
      reason + ' ' + remainingCount(round) + ' of ' + round.total +
        ' differences are still hiding in ' + scene.title + '. Study the twin and try again.',
      0,
      'Try again',
      'Back to Plate I',
    );
  }
  updateHud(els, scene, round);
}

function huntAt(x, y) {
  if (paused || round.finished || poseFrozen) return;
  const verdict = judgeClick(scene, round, x, y);
  const now = performance.now();
  if (verdict.kind === 'found') {
    const points = applyFind(round, verdict.difference);
    freshId = verdict.difference.id;
    sparks.push({ x: verdict.difference.x, y: verdict.difference.y, born: now, spin: Math.random() * 3 });
    if (hintMark && hintMark.difference.id === verdict.difference.id) hintMark = null;
    playFind(round.combo);
    say('Found: ' + verdict.difference.label + ' (+' + points + '). ' +
      remainingCount(round) + ' still hiding.');
    if (round.finished) finishRound();
  } else if (verdict.kind === 'already') {
    say('That one is already ringed — ' + remainingCount(round) + ' still hiding.');
    playClick();
  } else {
    applyWrong(round);
    wrongMarks.push({ x, y, born: now });
    shakeFrames();
    playWrong();
    say('Not a difference: −5s, −50 points, one heart gone.');
    if (round.finished) finishRound();
  }
  updateHud(els, scene, round);
}

function useHint() {
  if (paused || round.finished || poseFrozen) return;
  const target = applyHint(round, scene);
  if (!target) {
    say('No hints left on this plate.');
    return;
  }
  hintMark = { difference: target, born: performance.now() };
  playHint();
  say('Hint: watch the pulsing teal ring (−75 points).');
  updateHud(els, scene, round);
}

function togglePause() {
  if (round.finished || poseFrozen) return;
  paused = !paused;
  els.pauseButton.textContent = paused ? 'Resume' : 'Pause';
  if (paused) {
    showOverlay('paused', 'Paused',
      scene.title + ' waits. ' + remainingCount(round) + ' differences still hiding, ' +
      Math.ceil(round.secondsLeft) + ' seconds on the clock.',
      0, 'Resume', 'Restart plate');
  } else {
    overlayMode = null;
    els.overlay.hidden = true;
  }
}

function platePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 600,
    y: ((event.clientY - rect.top) / rect.height) * 500,
  };
}

for (const canvas of [els.left, els.right]) {
  canvas.addEventListener('click', (event) => {
    const point = platePoint(canvas, event);
    reticle.visible = false;
    huntAt(point.x, point.y);
  });
}

els.hintButton.addEventListener('click', useHint);
els.pauseButton.addEventListener('click', () => { playClick(); togglePause(); });
els.restartButton.addEventListener('click', () => { playClick(); startScene(sceneIndex); });
els.muteButton.addEventListener('click', () => {
  setMuted(!isMuted());
  els.muteButton.textContent = isMuted() ? 'Sound off' : 'Sound on';
  if (!isMuted()) playClick();
});

els.overlayPrimary.addEventListener('click', () => {
  playClick();
  if (overlayMode === 'paused') togglePause();
  else if (overlayMode === 'won') startScene(Math.min(SCENES.length - 1, sceneIndex + 1));
  else if (overlayMode === 'campaign') startScene(sceneIndex);
  else startScene(sceneIndex);
});
els.overlaySecondary.addEventListener('click', () => {
  playClick();
  if (overlayMode === 'lost') startScene(0);
  else startScene(sceneIndex);
});

const MOVE_KEYS = {
  ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16],
  a: [-16, 0], d: [16, 0], w: [0, -16], s: [0, 16],
  A: [-16, 0], D: [16, 0], W: [0, -16], S: [0, 16],
};

document.addEventListener('keydown', (event) => {
  const key = event.key;
  if (MOVE_KEYS[key]) {
    event.preventDefault();
    reticle.visible = true;
    reticle.x = Math.max(8, Math.min(592, reticle.x + MOVE_KEYS[key][0]));
    reticle.y = Math.max(8, Math.min(492, reticle.y + MOVE_KEYS[key][1]));
  } else if (key === 'Enter' || key === ' ') {
    event.preventDefault();
    reticle.visible = true;
    huntAt(reticle.x, reticle.y);
  } else if (key === 'Tab') {
    event.preventDefault();
    reticle.visible = true;
    reticle.panel = reticle.panel === 'left' ? 'right' : 'left';
    say('Reticle on the ' + (reticle.panel === 'left' ? 'original plate.' : 'copyist\u2019s twin.'));
  } else if (key === 'h' || key === 'H') {
    useHint();
  } else if (key === 'p' || key === 'P' || key === 'Escape') {
    togglePause();
  } else if (key === 'r' || key === 'R') {
    startScene(sceneIndex);
  } else if (key === 'm' || key === 'M') {
    els.muteButton.click();
  }
});

let previousNow = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - previousNow) / 1000);
  previousNow = now;
  if (!paused && !poseFrozen && !round.finished) {
    tickClock(round, dt);
    const whole = Math.ceil(round.secondsLeft);
    if (whole !== lastTickSecond) {
      lastTickSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
      updateHud(els, scene, round);
    }
    if (round.finished) finishRound();
  }
  if (poseFrozen && hintMark) hintMark.born = now - 900; // keep the hint ring breathing in poses
  sparks = sparks.filter((s) => now - s.born < 700);
  wrongMarks = wrongMarks.filter((m) => now - m.born < 750);
  draw(now);
  requestAnimationFrame(frame);
}

// Screenshot poses: ?shot=cover|bakery|post|volcano freezes a mid-hunt
// moment — several differences ringed in both plates, several still hiding,
// the counter mid-count — so the entry photos show the real game at work.
const SHOT_POSES = {
  cover: { scene: 'volcano-jungle', found: 5, secondsLeft: 58, score: 640, combo: 3, hearts: 3, hintsLeft: 2, hint: true },
  bakery: { scene: 'bakery-lane', found: 3, secondsLeft: 96, score: 350, combo: 2, hearts: 2, hintsLeft: 3, hint: false },
  post: { scene: 'sunken-post', found: 4, secondsLeft: 71, score: 475, combo: 4, hearts: 3, hintsLeft: 2, hint: true },
  rink: { scene: 'frozen-rink', found: 5, secondsLeft: 64, score: 625, combo: 3, hearts: 3, hintsLeft: 1, hint: false },
};

function applyShotPose(name) {
  const pose = SHOT_POSES[name];
  if (!pose) return false;
  progress = { unlocked: SCENES.length, stars: {}, bestScore: {} };
  const index = SCENES.findIndex((entry) => entry.id === pose.scene);
  startScene(index);
  round.foundIds = scene.differences.slice(0, pose.found).map((d) => d.id);
  round.secondsLeft = pose.secondsLeft;
  round.score = pose.score;
  round.combo = pose.combo;
  round.bestCombo = pose.combo;
  round.hearts = pose.hearts;
  round.hintsLeft = pose.hintsLeft;
  freshId = round.foundIds[round.foundIds.length - 1];
  if (pose.hint) {
    hintMark = { difference: scene.differences[pose.found], born: performance.now() };
  }
  poseFrozen = true;
  say('Found: ' + scene.differences[pose.found - 1].label + '. ' +
    remainingCount(round) + ' still hiding — click a difference in either picture.');
  buildSceneDots();
  updateHud(els, scene, round);
  return true;
}

const shotName = new URLSearchParams(window.location.search).get('shot');
if (!applyShotPose(shotName)) startScene(0);
requestAnimationFrame(frame);
