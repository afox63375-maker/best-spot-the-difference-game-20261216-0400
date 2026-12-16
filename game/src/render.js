// render.js — draws the living overlay on each plate (found rings with
// check badges, spark bursts, hint pulse, keyboard reticle, wrong-click
// marks) and keeps the HUD numbers in sync with the round.

import { PLATE_W, PLATE_H } from './art-kit.js';
import { remainingCount, formatClock } from './game-state.js';

export function makePlateCanvas(scene, flip, paintPlate) {
  const canvas = document.createElement('canvas');
  canvas.width = PLATE_W;
  canvas.height = PLATE_H;
  paintPlate(canvas.getContext('2d'), scene, flip);
  return canvas;
}

function drawFoundRing(ctx, diff, now, fresh) {
  const pulse = fresh ? 1 + Math.sin(now / 90) * 0.06 : 1;
  const r = (diff.r * 0.92 + 8) * pulse;
  ctx.save();
  ctx.shadowColor = 'rgba(20,10,40,0.55)';
  ctx.shadowBlur = 6;
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#fff6dd';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r - 5, 0, Math.PI * 2);
  ctx.stroke();
  // Check badge at the ring's shoulder.
  const bx = diff.x + r * 0.72;
  const by = diff.y - r * 0.72;
  ctx.fillStyle = '#2a9d8f';
  ctx.beginPath();
  ctx.arc(bx, by, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fdf6e0';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 7, by);
  ctx.lineTo(bx - 2, by + 6);
  ctx.lineTo(bx + 8, by - 7);
  ctx.stroke();
  ctx.restore();
}

function drawSparks(ctx, sparks, now) {
  for (const spark of sparks) {
    const age = (now - spark.born) / 650;
    if (age < 0 || age > 1) continue;
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2 + spark.spin;
      const dist = 14 + age * 58;
      const x = spark.x + Math.cos(angle) * dist;
      const y = spark.y + Math.sin(angle) * dist - age * 16;
      ctx.globalAlpha = 1 - age;
      ctx.fillStyle = i % 3 === 0 ? '#fff6dd' : i % 3 === 1 ? '#ffd166' : '#2a9d8f';
      ctx.beginPath();
      ctx.arc(x, y, 4.5 * (1 - age) + 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function drawHintPulse(ctx, hint, now) {
  if (!hint) return;
  const age = (now - hint.born) / 2400;
  if (age > 1) return;
  const breathe = 1 + Math.sin(now / 160) * 0.14;
  const r = (hint.difference.r + 16) * breathe;
  ctx.save();
  ctx.globalAlpha = Math.min(1, (1 - age) * 2);
  ctx.strokeStyle = '#39d0c4';
  ctx.lineWidth = 5;
  ctx.setLineDash([12, 9]);
  ctx.lineDashOffset = -now / 28;
  ctx.beginPath();
  ctx.arc(hint.difference.x, hint.difference.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawWrongMark(ctx, marks, now) {
  for (const mark of marks) {
    const age = (now - mark.born) / 700;
    if (age < 0 || age > 1) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age;
    ctx.strokeStyle = '#e4572e';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    const s = 17;
    ctx.beginPath();
    ctx.moveTo(mark.x - s, mark.y - s);
    ctx.lineTo(mark.x + s, mark.y + s);
    ctx.moveTo(mark.x + s, mark.y - s);
    ctx.lineTo(mark.x - s, mark.y + s);
    ctx.stroke();
    ctx.restore();
  }
}

function drawReticle(ctx, reticle, now) {
  if (!reticle.visible) return;
  const breathe = 1 + Math.sin(now / 220) * 0.07;
  const r = 26 * breathe;
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.shadowColor = 'rgba(20,10,40,0.6)';
  ctx.shadowBlur = 5;
  ctx.beginPath();
  ctx.arc(reticle.x, reticle.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#c94f4f';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(reticle.x, reticle.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#c94f4f';
  ctx.beginPath();
  ctx.arc(reticle.x, reticle.y, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Paint one panel: the pre-rendered plate plus every live marker. The same
// markers are drawn on both panels so a find is ringed in each picture.
export function drawPanel(ctx, baseCanvas, view, now) {
  ctx.clearRect(0, 0, PLATE_W, PLATE_H);
  ctx.drawImage(baseCanvas, 0, 0);
  for (const diff of view.foundDifferences) {
    drawFoundRing(ctx, diff, now, diff.id === view.freshId);
  }
  drawHintPulse(ctx, view.hint, now);
  drawSparks(ctx, view.sparks, now);
  drawWrongMark(ctx, view.wrongMarks, now);
  if (view.reticleHere) drawReticle(ctx, view.reticle, now);
}

export function heartsText(hearts, total = 3) {
  let text = '';
  for (let i = 0; i < total; i++) text += i < hearts ? '♥' : '♡';
  return text;
}

export function updateHud(els, scene, round) {
  const found = round.foundIds.length;
  const hiding = remainingCount(round);
  els.foundCount.textContent = found + ' / ' + round.total + ' found';
  els.hidingCount.textContent = hiding + (hiding === 1 ? ' still hiding' : ' still hiding');
  els.clock.textContent = formatClock(round.secondsLeft);
  els.score.textContent = String(round.score);
  els.combo.textContent = round.combo > 1 ? 'Combo ×' + round.combo : 'Combo —';
  els.hearts.textContent = heartsText(round.hearts);
  els.hintButton.textContent = 'Hint (' + round.hintsLeft + ')';
  els.hintButton.disabled = round.hintsLeft <= 0 || round.finished;
  const share = Math.max(0, Math.min(1, round.secondsLeft / round.secondsTotal));
  els.timerFill.style.width = (share * 100).toFixed(1) + '%';
  els.timerFill.classList.toggle('timer-low', round.secondsLeft <= 20 && !round.finished);
  els.plateTitle.textContent = scene.plate + ' · ' + scene.title;
  els.plateBlurb.textContent = scene.blurb;
}
