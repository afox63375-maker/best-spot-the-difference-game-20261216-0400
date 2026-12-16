// game-state.js — pure round logic for Miro's Double Atlas: scoring, combo,
// hearts, hints, stars and click judging. No DOM, so node can test it.

export const WRONG_TIME_PENALTY = 5;
export const WRONG_SCORE_PENALTY = 50;
export const HINT_SCORE_COST = 75;
export const FIND_BASE_POINTS = 100;
export const COMBO_STEP_POINTS = 25;
export const TIME_BONUS_PER_SECOND = 10;
export const START_HEARTS = 3;

export function createRound(scene) {
  return {
    sceneId: scene.id,
    total: scene.differences.length,
    foundIds: [],
    score: 0,
    combo: 0,
    bestCombo: 0,
    hearts: START_HEARTS,
    hintsLeft: scene.hints,
    secondsLeft: scene.seconds,
    secondsTotal: scene.seconds,
    mistakes: 0,
    finished: false,
    won: false,
  };
}

export function remainingCount(round) {
  return round.total - round.foundIds.length;
}

export function isFound(round, id) {
  return round.foundIds.includes(id);
}

// Judge a click at plate coordinates. Returns a verdict object; mutates the
// round only through the apply* helpers below so rendering stays in charge
// of effects.
export function judgeClick(scene, round, x, y) {
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of scene.differences) {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = diff;
    }
  }
  if (nearest && nearestDist <= nearest.r && !isFound(round, nearest.id)) {
    return { kind: 'found', difference: nearest };
  }
  if (nearest && nearestDist <= nearest.r && isFound(round, nearest.id)) {
    return { kind: 'already', difference: nearest };
  }
  return { kind: 'wrong', difference: null };
}

export function applyFind(round, difference) {
  round.foundIds.push(difference.id);
  round.combo += 1;
  round.bestCombo = Math.max(round.bestCombo, round.combo);
  const points = FIND_BASE_POINTS + (round.combo - 1) * COMBO_STEP_POINTS;
  round.score += points;
  if (remainingCount(round) === 0) {
    round.finished = true;
    round.won = true;
    round.score += Math.ceil(round.secondsLeft) * TIME_BONUS_PER_SECOND;
  }
  return points;
}

export function applyWrong(round) {
  round.mistakes += 1;
  round.combo = 0;
  round.hearts -= 1;
  round.score = Math.max(0, round.score - WRONG_SCORE_PENALTY);
  round.secondsLeft = Math.max(0, round.secondsLeft - WRONG_TIME_PENALTY);
  if (round.hearts <= 0 || round.secondsLeft <= 0) {
    round.finished = true;
    round.won = false;
  }
}

export function applyHint(round, scene) {
  if (round.hintsLeft <= 0 || round.finished) return null;
  const hiding = scene.differences.filter((d) => !isFound(round, d.id));
  if (hiding.length === 0) return null;
  round.hintsLeft -= 1;
  round.score = Math.max(0, round.score - HINT_SCORE_COST);
  round.combo = 0;
  return hiding[0];
}

export function tickClock(round, dtSeconds) {
  if (round.finished) return;
  round.secondsLeft = Math.max(0, round.secondsLeft - dtSeconds);
  if (round.secondsLeft <= 0) {
    round.finished = true;
    round.won = remainingCount(round) === 0;
  }
}

export function starsForRound(round) {
  if (!round.won) return 0;
  const timeShare = round.secondsLeft / round.secondsTotal;
  if (round.mistakes === 0 && timeShare > 0.35) return 3;
  if (round.mistakes <= 2 && timeShare > 0.15) return 2;
  return 1;
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return mins + ':' + String(secs).padStart(2, '0');
}
