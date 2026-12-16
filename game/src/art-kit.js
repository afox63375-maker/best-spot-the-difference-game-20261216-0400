// art-kit.js — seeded randomness and small canvas drawing helpers shared by
// every atlas plate. All art is procedural: no image files, no network.

export const PLATE_W = 600;
export const PLATE_H = 500;

// Deterministic PRNG so the left plate and its twin scatter identical detail;
// only the planted differences may differ between the two panels.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function skyGradient(ctx, stops) {
  const grad = ctx.createLinearGradient(0, 0, 0, PLATE_H);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PLATE_W, PLATE_H);
}

export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokePath(ctx, points, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.stroke();
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 34 * scale, 15 * scale, color);
  ellipse(ctx, x - 24 * scale, y + 5 * scale, 24 * scale, 11 * scale, color);
  ellipse(ctx, x + 26 * scale, y + 5 * scale, 26 * scale, 12 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 10 * scale, 22 * scale, 13 * scale, color);
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function scatterStars(ctx, rand, count, maxY, color) {
  for (let i = 0; i < count; i++) {
    const x = rand() * PLATE_W;
    const y = rand() * maxY;
    const r = 0.8 + rand() * 1.9;
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    disc(ctx, x, y, r, color);
  }
  ctx.globalAlpha = 1;
}

export function pineTree(ctx, x, y, h, trunk, needles) {
  roundRect(ctx, x - 4, y - h * 0.18, 8, h * 0.2, 3, trunk);
  for (let tier = 0; tier < 3; tier++) {
    const w = h * (0.52 - tier * 0.13);
    const top = y - h * (0.35 + tier * 0.24);
    poly(ctx, [[x - w / 2, top + h * 0.3], [x + w / 2, top + h * 0.3], [x, top]], needles);
  }
}

export function leafyTree(ctx, x, y, h, trunk, leaves, accent) {
  strokePath(ctx, [[x, y], [x - 4, y - h * 0.45], [x - h * 0.22, y - h * 0.62]], trunk, 7);
  strokePath(ctx, [[x, y], [x + 3, y - h * 0.5], [x + h * 0.24, y - h * 0.66]], trunk, 6);
  disc(ctx, x, y - h * 0.78, h * 0.3, leaves);
  disc(ctx, x - h * 0.26, y - h * 0.62, h * 0.21, leaves);
  disc(ctx, x + h * 0.27, y - h * 0.64, h * 0.22, leaves);
  disc(ctx, x - h * 0.1, y - h * 0.86, h * 0.13, accent);
}

export function lampPost(ctx, x, y, h, glow) {
  strokePath(ctx, [[x, y], [x, y - h]], '#3a3348', 5);
  disc(ctx, x, y - h - 8, 17, glow);
  disc(ctx, x, y - h - 8, 8, '#fff3c4');
  ring(ctx, x, y - h - 8, 10, '#3a3348', 3);
}

export function bunting(ctx, x1, y1, x2, y2, colors, flags, skipIndex = -1) {
  const sag = 26;
  ctx.strokeStyle = 'rgba(40,32,54,0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    if (i === skipIndex) continue;
    const t = (i + 0.5) / flags;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(ctx, [[x - 9, y], [x + 9, y], [x, y + 20]], colors[i % colors.length]);
  }
}

export function windowPane(ctx, x, y, w, h, lit, frame) {
  roundRect(ctx, x - 3, y - 3, w + 6, h + 6, 4, frame);
  roundRect(ctx, x, y, w, h, 3, lit);
  strokePath(ctx, [[x + w / 2, y], [x + w / 2, y + h]], frame, 3);
  strokePath(ctx, [[x, y + h / 2], [x + w, y + h / 2]], frame, 3);
}

export function vignette(ctx) {
  const grad = ctx.createRadialGradient(300, 240, 260, 300, 250, 470);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(18,12,34,0.28)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PLATE_W, PLATE_H);
}
