// paint-scenes.js — procedural painters for the six atlas plates.
// paintPlate(ctx, scene, flip): flip is the set of difference ids active in
// this panel (empty for the original, every id for the twin). Seeded scatter
// is identical in both panels, so only the planted differences change.

import {
  PLATE_W, PLATE_H, seededRandom, skyGradient, disc, ring, ellipse,
  roundRect, poly, strokePath, cloud, star, scatterStars, pineTree,
  leafyTree, lampPost, bunting, windowPane, vignette,
} from './art-kit.js';

function groundBand(ctx, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, y, PLATE_W, PLATE_H - y);
}

function cobbles(ctx, rand, y, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 14; i++) {
      const x = i * 46 + (row % 2) * 22 + rand() * 6;
      ctx.beginPath();
      ctx.ellipse(x, y + row * 22, 20, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

function roofTiles(ctx, x, y, w, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  for (let i = 0; i < w / 18; i++) {
    ctx.beginPath();
    ctx.arc(x + 9 + i * 18, y, 9, 0, Math.PI);
    ctx.stroke();
  }
}

// Plate I — Dawn Bakery Lane
function paintBakeryLane(ctx, flip, rand) {
  skyGradient(ctx, [[0, '#2e3a67'], [0.45, '#c96f4a'], [0.72, '#f2b879'], [1, '#f7d9a0']]);
  scatterStars(ctx, rand, 40, 150, '#ffe9c9');
  // Sun (difference: sleepy face)
  disc(ctx, 512, 74, 46, 'rgba(255,196,96,0.35)');
  disc(ctx, 512, 74, 34, '#ffd166');
  if (!flip.has('sun-face')) {
    strokePath(ctx, [[496, 70], [504, 74], [512, 70]], '#a85b2a', 3);
    strokePath(ctx, [[516, 70], [524, 74], [532, 70]], '#a85b2a', 3);
    ctx.strokeStyle = '#a85b2a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(514, 84, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    disc(ctx, 494, 82, 5, 'rgba(240,120,90,0.7)');
    disc(ctx, 534, 82, 5, 'rgba(240,120,90,0.7)');
  }
  cloud(ctx, 120, 66, 0.9, 'rgba(255,214,178,0.85)');
  cloud(ctx, 330, 48, 0.7, 'rgba(255,224,196,0.8)');
  for (let i = 0; i < 5; i++) {
    const bx = 60 + rand() * 380, by = 60 + rand() * 90;
    strokePath(ctx, [[bx - 8, by], [bx, by - 5], [bx + 8, by]], '#3a2c4a', 2.5);
  }
  // Far rooftops
  poly(ctx, [[0, 250], [90, 190], [190, 250]], '#5a4468');
  poly(ctx, [[360, 250], [470, 180], [600, 250]], '#52406a');
  // Left house with chimney (difference: smoke curl)
  roundRect(ctx, 40, 230, 170, 190, 6, '#e8b48c');
  poly(ctx, [[28, 236], [125, 158], [222, 236]], '#9c4a3c');
  roofTiles(ctx, 44, 222, 170, 'rgba(90,40,34,0.55)');
  roundRect(ctx, 112, 140, 32, 52, 4, '#8a5a4a');
  if (!flip.has('chimney-smoke')) {
    ring(ctx, 128, 118, 13, 'rgba(255,244,230,0.9)', 6);
    ring(ctx, 140, 92, 17, 'rgba(255,244,230,0.75)', 7);
    ring(ctx, 118, 62, 12, 'rgba(255,244,230,0.6)', 6);
  } else {
    ring(ctx, 128, 118, 13, 'rgba(255,244,230,0.9)', 6);
    ring(ctx, 118, 62, 12, 'rgba(255,244,230,0.6)', 6);
  }
  windowPane(ctx, 66, 262, 34, 44, '#ffd98a', '#6b4632');
  windowPane(ctx, 150, 262, 34, 44, '#ffe4a8', '#6b4632');
  // Bakery centre with pretzel sign (difference: sign colour)
  roundRect(ctx, 222, 210, 180, 210, 6, '#f3d9ae');
  poly(ctx, [[208, 216], [312, 140], [416, 216]], '#7a4a5e');
  roofTiles(ctx, 232, 204, 160, 'rgba(60,34,48,0.5)');
  strokePath(ctx, [[302, 140], [302, 150]], '#4a3428', 4);
  disc(ctx, 302, 168, 30, '#5e3a2e');
  ring(ctx, 302, 168, 30, '#d9a45b', 4);
  const pretzel = flip.has('sign-pretzel') ? '#ffd166' : '#c98a4b';
  ring(ctx, 302, 164, 15, pretzel, 8);
  strokePath(ctx, [[290, 178], [314, 156]], pretzel, 7);
  strokePath(ctx, [[314, 178], [290, 156]], pretzel, 7);
  windowPane(ctx, 244, 238, 40, 52, '#ffedb8', '#6b4632');
  windowPane(ctx, 336, 238, 40, 52, '#ffd98a', '#6b4632');
  roundRect(ctx, 288, 330, 48, 90, 20, '#8a4a3c');
  disc(ctx, 326, 378, 4, '#ffd166');
  // Right house with flower box (difference: flower colour)
  roundRect(ctx, 410, 240, 160, 180, 6, '#d9a0a8');
  poly(ctx, [[398, 246], [490, 176], [582, 246]], '#5e4a72');
  windowPane(ctx, 444, 272, 36, 46, '#ffe4a8', '#5e3a4a');
  windowPane(ctx, 512, 272, 36, 46, '#ffd98a', '#5e3a4a');
  roundRect(ctx, 404, 238, 48, 12, 4, '#6b8a5a');
  const flower = flip.has('flower-box') ? '#ffd166' : '#f27d9d';
  for (let i = 0; i < 6; i++) {
    disc(ctx, 412 + i * 8, 234 - (i % 2) * 5, 6, flower);
    disc(ctx, 412 + i * 8, 234 - (i % 2) * 5, 2.4, '#fff3d6');
  }
  // Awning over bakery stall (difference: stripe colour)
  const stripeA = flip.has('awning-stripes') ? '#2a9d8f' : '#c94f4f';
  for (let i = 0; i < 8; i++) {
    poly(ctx, [[88 + i * 20, 326], [108 + i * 20, 326], [104 + i * 20, 292], [96 + i * 20, 292]],
      i % 2 ? '#fdf3e0' : stripeA);
    disc(ctx, 98 + i * 20, 326, 10, i % 2 ? '#fdf3e0' : stripeA);
  }
  roundRect(ctx, 92, 288, 156, 8, 4, '#6b4632');
  strokePath(ctx, [[96, 322], [96, 420]], '#6b4632', 5);
  strokePath(ctx, [[240, 322], [240, 420]], '#6b4632', 5);
  // Street
  groundBand(ctx, 420, '#8a6a72');
  cobbles(ctx, rand, 434, 'rgba(60,40,54,0.45)');
  // Bread cart (difference: missing loaf)
  roundRect(ctx, 52, 430, 140, 14, 5, '#7a4a34');
  disc(ctx, 78, 458, 15, '#4a3428'); disc(ctx, 78, 458, 6, '#d9a45b');
  disc(ctx, 168, 458, 15, '#4a3428'); disc(ctx, 168, 458, 6, '#d9a45b');
  const loaves = flip.has('bread-loaf') ? [66, 96, 152] : [66, 96, 124, 152];
  for (const lx of loaves) {
    ellipse(ctx, lx + 12, 424, 16, 10, '#e0a458');
    strokePath(ctx, [[lx + 4, 420], [lx + 10, 416]], '#b87a3a', 2.5);
    strokePath(ctx, [[lx + 12, 420], [lx + 18, 416]], '#b87a3a', 2.5);
  }
  // Wall + cat (difference: cat absent)
  roundRect(ctx, 420, 404, 150, 16, 4, '#a86a72');
  for (let i = 0; i < 6; i++) roundRect(ctx, 428 + i * 24, 408, 18, 8, 3, 'rgba(80,44,54,0.5)');
  if (!flip.has('wall-cat')) {
    ellipse(ctx, 486, 392, 24, 13, '#3a3348');
    disc(ctx, 464, 384, 11, '#3a3348');
    poly(ctx, [[456, 378], [458, 366], [466, 376]], '#3a3348');
    poly(ctx, [[466, 376], [472, 366], [474, 378]], '#3a3348');
    strokePath(ctx, [[508, 396], [528, 384], [526, 368]], '#3a3348', 6);
    disc(ctx, 461, 383, 2, '#ffd166');
  }
  lampPost(ctx, 262, 470, 84, 'rgba(255,209,102,0.35)');
  leafyTree(ctx, 566, 430, 120, '#5e4034', '#7a9a5a', '#93b56e');
  vignette(ctx);
}

// Plate II — Clocktower Kite Fair
function paintKiteFair(ctx, flip, rand) {
  skyGradient(ctx, [[0, '#7ec8e3'], [0.55, '#bfe6f2'], [1, '#fdf3d8']]);
  cloud(ctx, 90, 60, 1, 'rgba(255,255,255,0.95)');
  cloud(ctx, 480, 52, 0.85, 'rgba(255,255,255,0.9)');
  cloud(ctx, 350, 110, 0.6, 'rgba(255,255,255,0.8)');
  // Big kite (difference: colour)
  const kite = flip.has('red-kite') ? '#2a9d8f' : '#e4572e';
  poly(ctx, [[96, 52], [132, 92], [96, 140], [60, 92]], kite);
  poly(ctx, [[96, 52], [132, 92], [96, 92]], 'rgba(255,255,255,0.35)');
  strokePath(ctx, [[96, 140], [84, 190], [104, 238], [90, 292]], '#5e4a72', 2.5);
  for (let i = 0; i < 4; i++) {
    poly(ctx, [[88 + (i % 2) * 14, 168 + i * 34], [104 + (i % 2) * 14, 176 + i * 34],
      [88 + (i % 2) * 14, 184 + i * 34]], i % 2 ? '#ffd166' : '#f27d9d');
  }
  // Small kites
  for (const [kx, ky, kc] of [[196, 70, '#f2b134'], [470, 130, '#7a5ea8'], [548, 76, '#4a9e6b']]) {
    poly(ctx, [[kx, ky - 22], [kx + 18, ky], [kx, ky + 30], [kx - 18, ky]], kc);
    strokePath(ctx, [[kx, ky + 30], [kx - 8, ky + 66]], '#5e4a72', 2);
  }
  // Clocktower
  roundRect(ctx, 252, 170, 96, 260, 6, '#e8d3ae');
  for (let i = 0; i < 6; i++) roundRect(ctx, 260, 196 + i * 38, 80, 4, 2, 'rgba(140,110,70,0.4)');
  poly(ctx, [[240, 176], [300, 92], [360, 176]], '#8a4a5e');
  // Weathervane (difference: direction)
  strokePath(ctx, [[300, 92], [300, 52]], '#3a3348', 4);
  const vane = flip.has('weathervane') ? -1 : 1;
  poly(ctx, [[300, 40], [300 + 26 * vane, 48], [300, 56]], '#d9a45b');
  poly(ctx, [[300, 42], [300 - 16 * vane, 36], [300 - 16 * vane, 58], [300, 54]], '#b87a3a');
  disc(ctx, 300, 48, 5, '#3a3348');
  // Clock face (difference: hands)
  disc(ctx, 300, 128, 38, '#fdf6e0');
  ring(ctx, 300, 128, 38, '#6b4632', 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, 300 + Math.cos(a) * 30, 128 + Math.sin(a) * 30, 2.6, '#6b4632');
  }
  const hourAngle = flip.has('clock-hands') ? -Math.PI / 2 + 4.2 : -Math.PI / 2 + 2.6;
  strokePath(ctx, [[300, 128], [300 + Math.cos(hourAngle) * 20, 128 + Math.sin(hourAngle) * 20]], '#3a3348', 6);
  strokePath(ctx, [[300, 128], [300, 102]], '#3a3348', 4);
  disc(ctx, 300, 128, 5, '#c94f4f');
  // Bell arch (difference: bell colour)
  roundRect(ctx, 272, 188, 56, 58, 24, '#5e4632');
  const bell = flip.has('tower-bell') ? '#c9d4e0' : '#e8b34b';
  poly(ctx, [[300, 196], [318, 232], [282, 232]], bell);
  disc(ctx, 300, 238, 6, bell);
  windowPane(ctx, 284, 286, 32, 44, '#bfe6f2', '#6b4632');
  roundRect(ctx, 280, 368, 40, 62, 18, '#7a4a34');
  // Bunting (difference: missing flag on right string)
  bunting(ctx, 252, 196, 60, 250, ['#e4572e', '#ffd166', '#2a9d8f', '#f27d9d'], 9);
  bunting(ctx, 348, 196, 552, 244, ['#2a9d8f', '#f27d9d', '#ffd166', '#7a5ea8'], 9,
    flip.has('bunting-flag') ? 4 : -1);
  // Ground + fair stalls
  groundBand(ctx, 430, '#8fbf6e');
  for (let i = 0; i < 60; i++) {
    const gx = rand() * PLATE_W, gy = 436 + rand() * 56;
    strokePath(ctx, [[gx, gy], [gx + 3, gy - 8]], '#6a9a4e', 2);
  }
  // Stall umbrella (difference: stripes)
  strokePath(ctx, [[128, 430], [128, 340]], '#6b4632', 5);
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i / 6) * Math.PI, a2 = Math.PI + ((i + 1) / 6) * Math.PI;
    poly(ctx, [[128, 330], [128 + Math.cos(a1) * 66, 330 + Math.sin(a1) * 40],
      [128 + Math.cos(a2) * 66, 330 + Math.sin(a2) * 40]],
      flip.has('stall-umbrella') ? '#f2b134' : (i % 2 ? '#fdf3e0' : '#c94f4f'));
  }
  roundRect(ctx, 76, 396, 104, 34, 5, '#a86a4a');
  for (let i = 0; i < 5; i++) disc(ctx, 92 + i * 20, 392, 9, ['#e4572e', '#ffd166', '#f27d9d', '#2a9d8f', '#e4572e'][i]);
  // Balloons (difference: one missing)
  const balloons = flip.has('balloons')
    ? [[506, 286, '#f27d9d'], [544, 268, '#ffd166']]
    : [[506, 286, '#f27d9d'], [524, 258, '#2a9d8f'], [544, 286, '#ffd166']];
  for (const [bx, by, bc] of balloons) {
    ellipse(ctx, bx, by, 19, 24, bc);
    ellipse(ctx, bx - 6, by - 8, 6, 9, 'rgba(255,255,255,0.55)');
    strokePath(ctx, [[bx, by + 24], [524, 368]], '#5e4a72', 2);
  }
  roundRect(ctx, 502, 368, 44, 62, 6, '#7a5ea8');
  disc(ctx, 524, 356, 13, '#f2c49b');
  poly(ctx, [[508, 350], [540, 350], [524, 332]], '#e4572e');
  // Fair dog (difference: spot)
  ellipse(ctx, 404, 448, 30, 17, '#e8d3ae');
  disc(ctx, 434, 436, 14, '#e8d3ae');
  ellipse(ctx, 442, 430, 7, 12, '#b87a3a', 0.5);
  if (!flip.has('fair-dog')) ellipse(ctx, 398, 444, 13, 10, '#b87a3a');
  strokePath(ctx, [[376, 440], [362, 424]], '#e8d3ae', 7);
  strokePath(ctx, [[388, 462], [388, 478]], '#d9bd8f', 7);
  strokePath(ctx, [[420, 462], [420, 478]], '#d9bd8f', 7);
  disc(ctx, 438, 434, 2.6, '#3a3348');
  leafyTree(ctx, 44, 440, 130, '#5e4034', '#5a9a5e', '#7ab56e');
  leafyTree(ctx, 566, 436, 110, '#5e4034', '#6aa85e', '#8ac47a');
  vignette(ctx);
}

// Plate III — The Sunken Post Office
function paintSunkenPost(ctx, flip, rand) {
  skyGradient(ctx, [[0, '#0e4a6e'], [0.55, '#146b8a'], [1, '#1d8a9e']]);
  for (let i = 0; i < 5; i++) {
    poly(ctx, [[70 + i * 120, 0], [130 + i * 120, 0], [90 + i * 120, 300], [30 + i * 120, 300]],
      'rgba(180,240,255,0.07)');
  }
  for (let i = 0; i < 70; i++) {
    ctx.globalAlpha = 0.25 + rand() * 0.5;
    disc(ctx, rand() * PLATE_W, rand() * 420, 1 + rand() * 2.4, '#cfeeff');
  }
  ctx.globalAlpha = 1;
  // Distant reef silhouettes
  poly(ctx, [[0, 500], [0, 380], [70, 330], [140, 400], [150, 500]], 'rgba(10,60,84,0.8)');
  poly(ctx, [[600, 500], [600, 360], [520, 320], [460, 410], [450, 500]], 'rgba(10,60,84,0.8)');
  // Post office hut
  roundRect(ctx, 196, 220, 208, 190, 14, '#2e7d8c');
  poly(ctx, [[180, 228], [300, 152], [420, 228]], '#c96f4a');
  for (let i = 0; i < 8; i++) disc(ctx, 216 + i * 24, 216 - Math.abs(i - 3.5) * 4, 9, '#e08a5a');
  // Big letter sign with stamp (difference: stamp)
  roundRect(ctx, 238, 158, 124, 76, 8, '#fdf6e0');
  poly(ctx, [[238, 166], [300, 210], [362, 166]], '#e8dcc0');
  strokePath(ctx, [[238, 226], [288, 192]], '#d9c9a0', 3);
  strokePath(ctx, [[362, 226], [312, 192]], '#d9c9a0', 3);
  roundRect(ctx, 278, 172, 44, 44, 5, flip.has('stamp') ? '#2a9d8f' : '#e4572e');
  star(ctx, 300, 194, 14, '#fdf6e0');
  // Porthole (difference: light out)
  disc(ctx, 300, 300, 34, '#123a4e');
  ring(ctx, 300, 300, 34, '#d9a45b', 7);
  if (!flip.has('porthole')) {
    disc(ctx, 300, 300, 26, '#ffd98a');
    ellipse(ctx, 300, 312, 12, 8, '#e08a5a');
    disc(ctx, 292, 294, 3, '#3a3348'); disc(ctx, 308, 294, 3, '#3a3348');
  } else {
    disc(ctx, 300, 300, 26, '#1d4a5e');
  }
  windowPane(ctx, 222, 268, 36, 44, '#ffe4a8', '#1d4a5e');
  windowPane(ctx, 344, 268, 36, 44, '#ffd98a', '#1d4a5e');
  roundRect(ctx, 278, 348, 44, 62, 20, '#8a4a3c');
  // Mailbox (difference: flag down)
  strokePath(ctx, [[470, 420], [470, 356]], '#5e4632', 7);
  roundRect(ctx, 438, 316, 64, 42, 18, '#c94f4f');
  roundRect(ctx, 438, 338, 64, 6, 3, '#a83a3a');
  if (!flip.has('mailbox-flag')) {
    strokePath(ctx, [[498, 330], [498, 296]], '#ffd166', 5);
    poly(ctx, [[498, 296], [524, 304], [498, 314]], '#ffd166');
  } else {
    strokePath(ctx, [[498, 330], [498, 362]], '#ffd166', 5);
    poly(ctx, [[498, 362], [524, 354], [498, 346]], '#ffd166');
  }
  // Lantern fish (difference: glow colour)
  ellipse(ctx, 104, 150, 34, 22, '#3a5a8c');
  poly(ctx, [[136, 150], [162, 132], [162, 168]], '#2e4a72');
  disc(ctx, 88, 144, 5, '#fdf6e0'); disc(ctx, 88, 144, 2.6, '#123a4e');
  strokePath(ctx, [[104, 130], [92, 106], [76, 100]], '#2e4a72', 4);
  disc(ctx, 72, 100, 15, flip.has('lantern-fish') ? 'rgba(90,255,170,0.4)' : 'rgba(255,209,102,0.4)');
  disc(ctx, 72, 100, 8, flip.has('lantern-fish') ? '#5affaa' : '#ffd166');
  // Small fish school
  for (let i = 0; i < 7; i++) {
    const fx = 420 + rand() * 150, fy = 70 + rand() * 110;
    ellipse(ctx, fx, fy, 13, 7, i % 2 ? '#f2b134' : '#f27d9d');
    poly(ctx, [[fx + 12, fy], [fx + 22, fy - 7], [fx + 22, fy + 7]], i % 2 ? '#d99a2a' : '#d95f83');
  }
  // Bubble trail (difference: missing)
  if (!flip.has('bubble-trail')) {
    for (let i = 0; i < 6; i++) {
      ring(ctx, 540 + Math.sin(i * 1.4) * 12, 190 - i * 26, 5 + i * 1.6, 'rgba(220,245,255,0.85)', 2.5);
    }
  }
  // Sandy floor, coral, seaweed (difference: seaweed height)
  groundBand(ctx, 440, '#e8d9a8');
  for (let i = 0; i < 40; i++) disc(ctx, rand() * PLATE_W, 446 + rand() * 48, 2 + rand() * 3, '#d9c48a');
  const weedH = flip.has('seaweed') ? 44 : 96;
  for (let i = 0; i < 4; i++) {
    const wx = 178 + i * 14;
    strokePath(ctx, [[wx, 452], [wx - 8, 452 - weedH * 0.5], [wx + 6, 452 - weedH]], '#2e8a5e', 7);
  }
  for (const [cx, cc] of [[140, '#f27d9d'], [548, '#e4572e'], [36, '#f2b134']]) {
    strokePath(ctx, [[cx, 470], [cx, 428]], cc, 9);
    strokePath(ctx, [[cx, 448], [cx - 20, 424]], cc, 7);
    strokePath(ctx, [[cx, 442], [cx + 20, 418]], cc, 7);
    disc(ctx, cx, 424, 7, cc); disc(ctx, cx - 20, 420, 6, cc); disc(ctx, cx + 20, 414, 6, cc);
  }
  // Anchor (difference: rope)
  strokePath(ctx, [[84, 384], [84, 452]], '#5a6a7a', 9);
  ring(ctx, 84, 376, 11, '#5a6a7a', 6);
  strokePath(ctx, [[58, 402], [110, 402]], '#5a6a7a', 8);
  ctx.strokeStyle = '#5a6a7a'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(84, 424, 34, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  poly(ctx, [[50, 440], [38, 416], [64, 424]], '#5a6a7a');
  poly(ctx, [[118, 440], [130, 416], [104, 424]], '#5a6a7a');
  if (!flip.has('anchor')) {
    ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(84, 372);
    ctx.bezierCurveTo(52, 344, 66, 306, 104, 300);
    ctx.stroke();
    ring(ctx, 112, 302, 9, '#c9a86a', 4);
  }
  // Crab (difference: raised claw side)
  ellipse(ctx, 392, 458, 30, 19, '#e4572e');
  disc(ctx, 380, 438, 5, '#fdf6e0'); disc(ctx, 404, 438, 5, '#fdf6e0');
  disc(ctx, 380, 438, 2.4, '#3a3348'); disc(ctx, 404, 438, 2.4, '#3a3348');
  const raised = flip.has('crab-claw') ? 1 : -1;
  disc(ctx, 392 + raised * 42, 424, 15, '#e4572e');
  poly(ctx, [[392 + raised * 42, 424], [392 + raised * 60, 406], [392 + raised * 34, 404]], '#c94a24');
  disc(ctx, 392 - raised * 40, 452, 12, '#e4572e');
  for (let i = 0; i < 3; i++) {
    strokePath(ctx, [[368, 466 + i * 4], [346, 474 + i * 5]], '#c94a24', 5);
    strokePath(ctx, [[416, 466 + i * 4], [438, 474 + i * 5]], '#c94a24', 5);
  }
  // Shell + pearl (difference: pearl gone)
  ellipse(ctx, 512, 466, 34, 16, '#f2c4d8');
  ellipse(ctx, 512, 450, 30, 18, '#f7d3e4', -0.35);
  if (!flip.has('shell-pearl')) {
    disc(ctx, 512, 452, 11, '#fdf6ff');
    disc(ctx, 508, 448, 4, 'rgba(255,255,255,0.9)');
  }
  star(ctx, 250, 472, 13, '#f2b134');
  star(ctx, 60, 482, 10, '#f27d9d');
  vignette(ctx);
}

// Plate IV — Desert Caravan Camp
function paintCaravanCamp(ctx, flip, rand) {
  skyGradient(ctx, [[0, '#1d2340'], [0.5, '#4a3560'], [0.78, '#b85c48'], [1, '#e89a5e']]);
  scatterStars(ctx, rand, 90, 240, '#ffe9c9');
  // Moon (difference: crescent)
  disc(ctx, 96, 78, 40, 'rgba(255,233,201,0.25)');
  disc(ctx, 96, 78, 30, '#f7e3b8');
  disc(ctx, 84, 68, 6, '#e8d0a0'); disc(ctx, 106, 90, 5, '#e8d0a0');
  if (flip.has('moon-phase')) disc(ctx, 112, 68, 26, '#2a2c4e');
  // Constellation (difference: extra star)
  const starsPts = [[392, 60], [420, 84], [448, 66], [468, 100], [436, 118]];
  ctx.strokeStyle = 'rgba(255,233,201,0.5)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  starsPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  for (const [x, y] of starsPts) star(ctx, x, y, 7, '#ffe9c9');
  if (flip.has('constellation')) star(ctx, 402, 108, 8, '#ffd166');
  // Dunes
  poly(ctx, [[0, 360], [160, 300], [340, 352], [600, 310], [600, 500], [0, 500]], '#c97e52');
  poly(ctx, [[0, 420], [220, 368], [430, 416], [600, 388], [600, 500], [0, 500]], '#e0a468');
  for (let i = 0; i < 30; i++) {
    const dx = rand() * PLATE_W, dy = 400 + rand() * 90;
    strokePath(ctx, [[dx, dy], [dx + 26, dy - 4]], 'rgba(160,100,60,0.5)', 2.5);
  }
  // Palm with dates (difference: cluster size)
  strokePath(ctx, [[84, 420], [92, 330], [84, 262]], '#7a5238', 11);
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.05 + i * 0.15);
    strokePath(ctx, [[84, 258], [84 + Math.cos(a) * -78, 258 - Math.sin(a) * 44 + 18],
      [84 + Math.cos(a) * -104, 258 - Math.sin(a) * 30 + 52]], '#3e7d4e', 6);
  }
  const dates = flip.has('palm-dates') ? 4 : 9;
  for (let i = 0; i < dates; i++) disc(ctx, 70 + (i % 3) * 13, 272 + Math.floor(i / 3) * 13, 7, '#e08a3a');
  // Tent (difference: flag colour)
  poly(ctx, [[196, 420], [300, 252], [404, 420]], '#a84a5e');
  poly(ctx, [[252, 420], [300, 322], [348, 420]], '#5e2c3a');
  poly(ctx, [[300, 252], [348, 420], [404, 420]], 'rgba(255,220,190,0.18)');
  for (let i = 0; i < 5; i++) {
    strokePath(ctx, [[222 + i * 8, 386 - i * 26], [378 - i * 8, 386 - i * 26]], 'rgba(255,220,190,0.35)', 3);
  }
  strokePath(ctx, [[300, 252], [300, 208]], '#5e4632', 4);
  poly(ctx, [[300, 208], [338, 218], [300, 230]], flip.has('tent-flag') ? '#2a9d8f' : '#ffd166');
  disc(ctx, 300, 204, 5, '#ffd166');
  // Lanterns on a line (difference: one dark)
  strokePath(ctx, [[120, 300], [196, 330]], 'rgba(40,32,54,0.7)', 2.5);
  const lanternXs = [132, 158, 184];
  lanternXs.forEach((lx, i) => {
    const ly = 308 + i * 7;
    const dark = flip.has('lantern-count') && i === 1;
    if (!dark) disc(ctx, lx, ly + 14, 20, 'rgba(255,190,90,0.35)');
    roundRect(ctx, lx - 8, ly, 16, 26, 6, dark ? '#5a4a52' : '#ffb85e');
    roundRect(ctx, lx - 10, ly - 5, 20, 6, 3, '#8a4a3c');
  });
  // Camel (difference: saddle colour)
  ellipse(ctx, 452, 352, 62, 34, '#d9a468');
  disc(ctx, 438, 322, 24, '#d9a468'); disc(ctx, 472, 322, 24, '#d9a468');
  strokePath(ctx, [[504, 340], [528, 300], [524, 272]], '#d9a468', 17);
  ellipse(ctx, 530, 266, 19, 12, '#e0b078', -0.3);
  poly(ctx, [[518, 256], [522, 242], [530, 254]], '#c98f52');
  disc(ctx, 534, 262, 3, '#3a3348');
  roundRect(ctx, 420, 300, 64, 30, 8, flip.has('camel-saddle') ? '#2a9d8f' : '#c94f4f');
  roundRect(ctx, 420, 322, 64, 8, 4, '#ffd166');
  for (const lx of [408, 436, 472, 496]) {
    strokePath(ctx, [[lx, 378], [lx - 3, 420], [lx + 2, 452]], '#c98f52', 11);
  }
  strokePath(ctx, [[392, 344], [378, 384]], '#c98f52', 7);
  disc(ctx, 378, 390, 7, '#8a5a34');
  // Cactus (difference: flower)
  roundRect(ctx, 540, 356, 22, 96, 11, '#3e7d4e');
  roundRect(ctx, 516, 380, 14, 42, 7, '#3e7d4e');
  roundRect(ctx, 516, 380, 30, 14, 7, '#3e7d4e');
  roundRect(ctx, 568, 372, 14, 36, 7, '#35704a');
  roundRect(ctx, 554, 372, 28, 14, 7, '#35704a');
  if (flip.has('cactus-flower')) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      disc(ctx, 551 + Math.cos(a) * 10, 348 + Math.sin(a) * 8, 7, '#f27d9d');
    }
    disc(ctx, 551, 348, 6, '#ffd166');
  }
  // Rug (difference: stripe), teapot (difference: colour), campfire (flame)
  poly(ctx, [[228, 440], [372, 440], [392, 478], [208, 478]], '#7a3a5e');
  poly(ctx, [[240, 448], [360, 448], [370, 464], [230, 464]], '#c94f4f');
  if (!flip.has('rug-stripe')) poly(ctx, [[252, 466], [348, 466], [356, 474], [244, 474]], '#ffd166');
  const pot = flip.has('teapot') ? '#d98a4a' : '#8a9ab0';
  ellipse(ctx, 196, 428, 22, 16, pot);
  poly(ctx, [[216, 422], [236, 410], [220, 434]], pot);
  ctx.strokeStyle = pot; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(178, 424, 11, Math.PI * 0.4, Math.PI * 1.5); ctx.stroke();
  disc(ctx, 196, 410, 6, pot);
  ellipse(ctx, 392, 452, 34, 10, '#6b4632');
  strokePath(ctx, [[366, 452], [418, 444]], '#5e3a26', 7);
  strokePath(ctx, [[418, 452], [366, 444]], '#7a4a30', 7);
  const flameH = flip.has('campfire') ? 58 : 34;
  poly(ctx, [[392, 448 - flameH], [410, 448], [374, 448]], '#e4572e');
  poly(ctx, [[392, 448 - flameH * 0.66], [403, 448], [381, 448]], '#ffb85e');
  poly(ctx, [[392, 448 - flameH * 0.36], [398, 448], [386, 448]], '#ffe9a8');
  for (let i = 0; i < 8; i++) disc(ctx, 380 + rand() * 26, 420 - rand() * 40, 2, '#ffd166');
  vignette(ctx);
}

// Plate V — Frozen Lake Rink
function paintFrozenRink(ctx, flip, rand) {
  skyGradient(ctx, [[0, '#24365e'], [0.5, '#4a6a9e'], [0.8, '#a8c8e0'], [1, '#dceef8']]);
  scatterStars(ctx, rand, 70, 200, '#ffffff');
  // Moon (difference: ring)
  disc(ctx, 524, 70, 30, '#f4f0dc');
  disc(ctx, 514, 62, 6, '#ddd6bc'); disc(ctx, 534, 82, 5, '#ddd6bc');
  if (flip.has('rink-moon')) ring(ctx, 524, 70, 42, 'rgba(220,238,248,0.85)', 5);
  // Aurora ribbons
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = ['rgba(90,255,190,0.35)', 'rgba(120,200,255,0.3)', 'rgba(200,140,255,0.28)'][i];
    ctx.lineWidth = 16 - i * 4;
    ctx.beginPath();
    ctx.moveTo(-20, 90 + i * 26);
    ctx.bezierCurveTo(160, 40 + i * 26, 340, 130 + i * 22, 620, 60 + i * 26);
    ctx.stroke();
  }
  // Snow hills + pines
  poly(ctx, [[0, 320], [140, 262], [320, 312], [480, 268], [600, 316], [600, 500], [0, 500]], '#eef6fc');
  pineTree(ctx, 40, 340, 130, '#5e4632', '#2e5e4e');
  pineTree(ctx, 150, 326, 96, '#5e4632', '#35705c');
  pineTree(ctx, 560, 336, 120, '#5e4632', '#2e5e4e');
  // Decorated pine (difference: ornament colour)
  pineTree(ctx, 84, 372, 190, '#5e4632', '#2e6e54');
  const orn = flip.has('pine-ornaments') ? '#ffd166' : '#e4572e';
  for (let i = 0; i < 12; i++) {
    const oy = 230 + i * 11;
    const spread = 8 + i * 3.4;
    disc(ctx, 84 + ((i % 3) - 1) * spread, oy, 5, i % 2 ? orn : '#7ec8e3');
  }
  star(ctx, 84, 196, 11, '#ffd166');
  // Cabin (difference: window dark)
  roundRect(ctx, 386, 216, 96, 76, 6, '#8a5a42');
  poly(ctx, [[374, 222], [434, 172], [494, 222]], '#5e3a4a');
  poly(ctx, [[374, 222], [434, 172], [494, 222], [482, 222], [434, 186], [386, 222]], '#ffffff');
  windowPane(ctx, 416, 238, 36, 40, flip.has('cabin-window') ? '#33455e' : '#ffd98a', '#5e3a2e');
  roundRect(ctx, 452, 248, 22, 44, 4, '#6b4232');
  ring(ctx, 462, 196, 10, 'rgba(255,255,255,0.8)', 5);
  ring(ctx, 472, 172, 13, 'rgba(255,255,255,0.65)', 6);
  // Rink flag pole (difference: star on flag)
  strokePath(ctx, [[300, 330], [300, 138]], '#5e4a72', 5);
  poly(ctx, [[300, 138], [348, 152], [300, 168]], '#c94f4f');
  if (!flip.has('rink-flag')) star(ctx, 316, 153, 8, '#fdf6e0');
  // Rink lamp (difference: dim)
  lampPost(ctx, 300, 340, 66, flip.has('lamp-glow') ? 'rgba(255,209,102,0.08)' : 'rgba(255,209,102,0.4)');
  // Ice
  ellipse(ctx, 300, 428, 292, 76, '#cfe8f6');
  ellipse(ctx, 300, 424, 292, 72, '#e2f2fc');
  ring(ctx, 300, 424, 0, '#fff', 0);
  ctx.strokeStyle = 'rgba(120,170,210,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(300, 424, 200, 48, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(300, 424, 110, 26, 0, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 26; i++) {
    disc(ctx, 40 + rand() * 520, 372 + rand() * 104, 1.6, 'rgba(255,255,255,0.9)');
  }
  // Ice crack (difference: present)
  if (flip.has('ice-crack')) {
    strokePath(ctx, [[268, 452], [306, 440], [330, 458], [366, 446]], '#7ab0d4', 3.5);
    strokePath(ctx, [[306, 440], [318, 424]], '#7ab0d4', 2.5);
    strokePath(ctx, [[330, 458], [342, 472]], '#7ab0d4', 2.5);
  }
  // Skater (difference: scarf colour)
  strokePath(ctx, [[210, 392], [188, 428]], '#33455e', 9);
  strokePath(ctx, [[210, 392], [238, 420]], '#33455e', 9);
  strokePath(ctx, [[180, 432], [198, 432]], '#8a9ab0', 3.5);
  strokePath(ctx, [[232, 424], [250, 424]], '#8a9ab0', 3.5);
  poly(ctx, [[192, 392], [228, 392], [220, 338], [200, 338]], '#c94f4f');
  strokePath(ctx, [[204, 352], [172, 332]], '#c94f4f', 9);
  strokePath(ctx, [[218, 352], [250, 338]], '#c94f4f', 9);
  disc(ctx, 210, 322, 15, '#f2c49b');
  poly(ctx, [[194, 318], [226, 318], [210, 296]], '#2a9d8f');
  disc(ctx, 210, 294, 6, '#fdf6e0');
  const scarf = flip.has('skater-scarf') ? '#7a5ea8' : '#ffd166';
  roundRect(ctx, 194, 334, 34, 11, 5, scarf);
  poly(ctx, [[196, 342], [172, 356], [190, 362], [202, 350]], scarf);
  // Snowman (difference: nose direction)
  disc(ctx, 486, 420, 34, '#ffffff');
  disc(ctx, 486, 368, 24, '#ffffff');
  disc(ctx, 478, 362, 3, '#33455e'); disc(ctx, 494, 362, 3, '#33455e');
  if (!flip.has('snowman-nose')) poly(ctx, [[486, 368], [518, 374], [486, 378]], '#e4572e');
  else poly(ctx, [[482, 366], [492, 336], [494, 368]], '#e4572e');
  disc(ctx, 486, 408, 4, '#33455e'); disc(ctx, 486, 426, 4, '#33455e');
  roundRect(ctx, 464, 384, 44, 10, 5, '#2a9d8f');
  strokePath(ctx, [[458, 404], [428, 384]], '#7a5238', 5);
  strokePath(ctx, [[514, 404], [542, 390]], '#7a5238', 5);
  // Penguins (difference: one missing)
  const penguinAt = (x, y, s) => {
    ellipse(ctx, x, y, 15 * s, 20 * s, '#33455e');
    ellipse(ctx, x, y + 5 * s, 9 * s, 13 * s, '#ffffff');
    disc(ctx, x - 4 * s, y - 12 * s, 2.2 * s, '#fff');
    poly(ctx, [[x - 4 * s, y - 8 * s], [x + 5 * s, y - 8 * s], [x, y - 3 * s]], '#f2b134');
  };
  penguinAt(96, 442, 1);
  if (!flip.has('penguins')) penguinAt(132, 452, 0.8);
  penguinAt(160, 438, 0.9);
  // Sled (difference: colour)
  const sled = flip.has('sled') ? '#3e9e5e' : '#c94f4f';
  roundRect(ctx, 362, 414, 70, 10, 4, sled);
  strokePath(ctx, [[366, 432], [436, 432]], '#8a9ab0', 4);
  strokePath(ctx, [[374, 424], [374, 432]], sled, 5);
  strokePath(ctx, [[420, 424], [420, 432]], sled, 5);
  roundRect(ctx, 384, 396, 30, 20, 5, '#ffd166');
  // Snow rabbit (difference: ears)
  ellipse(ctx, 540, 460, 20, 14, '#ffffff');
  disc(ctx, 522, 448, 11, '#ffffff');
  if (!flip.has('snow-rabbit')) {
    ellipse(ctx, 516, 428, 5, 14, '#ffffff', -0.25);
    ellipse(ctx, 528, 428, 5, 14, '#ffffff', 0.25);
    ellipse(ctx, 516, 428, 2.4, 9, '#f2b8cc', -0.25);
  } else {
    ellipse(ctx, 508, 442, 5, 13, '#ffffff', 1.1);
    ellipse(ctx, 536, 442, 5, 13, '#ffffff', -1.1);
  }
  disc(ctx, 518, 446, 2.2, '#33455e');
  // Falling snow
  for (let i = 0; i < 50; i++) {
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    disc(ctx, rand() * PLATE_W, rand() * PLATE_H, 1.6 + rand() * 2.2, '#ffffff');
  }
  ctx.globalAlpha = 1;
  vignette(ctx);
}

// Plate VI — Volcano Firefly Jungle
function paintVolcanoJungle(ctx, flip, rand) {
  skyGradient(ctx, [[0, '#1a2e4a'], [0.45, '#5e3a5e'], [0.72, '#c96f4a'], [1, '#3e5e3a']]);
  scatterStars(ctx, rand, 60, 180, '#ffe9c9');
  // Butterfly (difference: wing colour)
  const wing = flip.has('butterfly') ? '#f28a2e' : '#7a9ae0';
  ellipse(ctx, 526, 112, 15, 10, wing, -0.6);
  ellipse(ctx, 554, 112, 15, 10, wing, 0.6);
  ellipse(ctx, 528, 130, 11, 8, wing, 0.5);
  ellipse(ctx, 552, 130, 11, 8, wing, -0.5);
  ellipse(ctx, 540, 122, 4, 13, '#2c2438');
  // Volcano
  poly(ctx, [[150, 400], [262, 128], [338, 128], [450, 400]], '#5e4450');
  poly(ctx, [[262, 128], [338, 128], [326, 160], [274, 160]], '#7a5a62');
  ellipse(ctx, 300, 132, 38, 11, '#e4572e');
  ellipse(ctx, 300, 132, 24, 7, '#ffb85e');
  // Lava stream (difference: fork)
  strokePath(ctx, [[300, 140], [288, 210], [306, 286], [292, 372]], '#e4572e', 13);
  strokePath(ctx, [[300, 140], [288, 210], [306, 286], [292, 372]], '#ffb85e', 6);
  if (flip.has('lava-fork')) {
    strokePath(ctx, [[296, 226], [340, 272], [352, 340]], '#e4572e', 10);
    strokePath(ctx, [[296, 226], [340, 272], [352, 340]], '#ffb85e', 4.5);
  }
  // Smoke (difference: ring)
  disc(ctx, 282, 96, 17, 'rgba(220,205,215,0.75)');
  disc(ctx, 314, 82, 21, 'rgba(220,205,215,0.65)');
  if (flip.has('smoke-ring')) ring(ctx, 300, 52, 17, 'rgba(240,228,238,0.9)', 7);
  else disc(ctx, 300, 56, 14, 'rgba(220,205,215,0.55)');
  // Temple on the slope (difference: window lit)
  roundRect(ctx, 138, 196, 60, 52, 5, '#8a7a62');
  poly(ctx, [[130, 200], [168, 164], [206, 200]], '#6b5a48');
  roundRect(ctx, 156, 214, 24, 34, 10, flip.has('temple-window') ? '#ffd98a' : '#3a3348');
  // Jungle layers
  poly(ctx, [[0, 500], [0, 330], [90, 290], [180, 350], [260, 320], [380, 360], [470, 316], [600, 356], [600, 500]],
    '#2e5e3a');
  poly(ctx, [[0, 500], [0, 410], [140, 378], [300, 420], [460, 384], [600, 420], [600, 500]], '#24492e');
  for (let i = 0; i < 26; i++) {
    const lx = rand() * PLATE_W, ly = 350 + rand() * 130;
    ellipse(ctx, lx, ly, 16 + rand() * 18, 7 + rand() * 6, i % 2 ? '#35704a' : '#2e633e', rand() - 0.5);
  }
  // Waterfall (difference: width)
  const fallW = flip.has('waterfall') ? 14 : 30;
  roundRect(ctx, 84 - fallW / 2, 300, fallW, 150, 8, 'rgba(168,216,240,0.9)');
  roundRect(ctx, 84 - fallW / 4, 300, fallW / 2, 150, 6, 'rgba(240,250,255,0.9)');
  ellipse(ctx, 84, 456, 44, 13, '#7ec8e3');
  ellipse(ctx, 84, 452, 30, 9, '#bfe6f2');
  // Fireflies (difference: heart cluster)
  if (!flip.has('fireflies')) {
    for (let i = 0; i < 14; i++) {
      const fx = 60 + rand() * 130, fy = 250 + rand() * 110;
      disc(ctx, fx, fy, 7, 'rgba(255,240,150,0.3)');
      disc(ctx, fx, fy, 3, '#fff3a0');
    }
  } else {
    for (let i = 0; i < 28; i++) rand(); // keep seeded scatter aligned with the original
    const heart = [[120, 268], [100, 256], [82, 266], [86, 288], [104, 308], [120, 324],
      [136, 308], [154, 288], [158, 266], [140, 256]];
    for (const [fx, fy] of heart) {
      disc(ctx, fx, fy, 8, 'rgba(255,240,150,0.35)');
      disc(ctx, fx, fy, 3.4, '#fff3a0');
    }
  }
  // Toucan branch (difference: beak colour)
  strokePath(ctx, [[420, 268], [540, 240]], '#5e4632', 10);
  ellipse(ctx, 476, 222, 24, 30, '#24304a', 0.25);
  disc(ctx, 488, 192, 17, '#24304a');
  ellipse(ctx, 482, 216, 13, 19, '#fdf6e0', 0.25);
  const beak = flip.has('toucan-beak') ? '#4a9ee0' : '#f2a12e';
  poly(ctx, [[500, 182], [548, 196], [502, 206]], beak);
  poly(ctx, [[502, 204], [532, 210], [500, 216]], flip.has('toucan-beak') ? '#3574b0' : '#d97e1e');
  disc(ctx, 490, 190, 4.5, '#7ec8e3'); disc(ctx, 490, 190, 2.2, '#12202e');
  strokePath(ctx, [[466, 248], [458, 292]], '#24304a', 9);
  // Monkey (difference: tail curl)
  strokePath(ctx, [[340, 330], [452, 306]], '#5e4632', 9);
  ellipse(ctx, 392, 292, 21, 25, '#8a5a42');
  disc(ctx, 392, 260, 16, '#8a5a42');
  disc(ctx, 392, 264, 11, '#e8c49b');
  disc(ctx, 388, 260, 2.4, '#2c2438'); disc(ctx, 396, 260, 2.4, '#2c2438');
  disc(ctx, 375, 258, 7, '#8a5a42'); disc(ctx, 409, 258, 7, '#8a5a42');
  ellipse(ctx, 392, 298, 12, 15, '#e8c49b');
  if (!flip.has('monkey-tail')) {
    ctx.strokeStyle = '#8a5a42'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(428, 292, 17, Math.PI * 0.9, Math.PI * 2.5); ctx.stroke();
  } else {
    strokePath(ctx, [[410, 306], [448, 330], [470, 322]], '#8a5a42', 7);
  }
  // Rope bridge (difference: missing plank)
  strokePath(ctx, [[196, 404], [404, 404]], '#c9a86a', 4);
  strokePath(ctx, [[196, 436], [404, 436]], '#a8874e', 4);
  for (let i = 0; i < 9; i++) {
    if (flip.has('bridge-plank') && i === 4) continue;
    roundRect(ctx, 204 + i * 23, 408, 18, 26, 3, '#8a6a48');
  }
  strokePath(ctx, [[196, 404], [196, 448]], '#5e4632', 8);
  strokePath(ctx, [[404, 404], [404, 448]], '#5e4632', 8);
  // Orchid (difference: colour)
  strokePath(ctx, [[210, 468], [210, 428]], '#2e7d4e', 5);
  const orchid = flip.has('orchid') ? '#fdf6ff' : '#f27d9d';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ellipse(ctx, 210 + Math.cos(a) * 13, 416 + Math.sin(a) * 11, 11, 7, orchid, a);
  }
  disc(ctx, 210, 416, 6, '#ffd166');
  // Mushrooms (difference: spots)
  roundRect(ctx, 502, 452, 16, 26, 6, '#f3e2c8');
  poly(ctx, [[478, 454], [542, 454], [510, 420]], '#c94f4f');
  const spots = flip.has('mushroom-spots')
    ? [[496, 444], [512, 434], [526, 446], [504, 450], [520, 452], [510, 442]]
    : [[500, 446], [522, 444]];
  for (const [sx, sy] of spots) disc(ctx, sx, sy, 4.5, '#fdf6e0');
  roundRect(ctx, 552, 464, 12, 18, 5, '#f3e2c8');
  poly(ctx, [[536, 466], [580, 466], [558, 442]], '#e08a5a');
  // Frog (difference: crown)
  ellipse(ctx, 430, 460, 24, 16, '#4a9e5e');
  disc(ctx, 418, 446, 8, '#4a9e5e'); disc(ctx, 442, 446, 8, '#4a9e5e');
  disc(ctx, 418, 446, 3.4, '#fdf6e0'); disc(ctx, 442, 446, 3.4, '#fdf6e0');
  disc(ctx, 418, 446, 1.8, '#12202e'); disc(ctx, 442, 446, 1.8, '#12202e');
  ctx.strokeStyle = '#2e6e3e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(430, 456, 11, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  if (flip.has('frog')) {
    poly(ctx, [[416, 440], [420, 424], [428, 436], [434, 422], [440, 436], [446, 424], [446, 440]], '#ffd166');
  }
  for (let i = 0; i < 16; i++) {
    const fx = 240 + rand() * 340, fy = 120 + rand() * 300;
    disc(ctx, fx, fy, 6, 'rgba(255,240,150,0.25)');
    disc(ctx, fx, fy, 2.6, '#fff3a0');
  }
  // Foreground jungle fringe framing the plate.
  for (const [lx, flipLeaf] of [[26, 1], [574, -1]]) {
    for (let i = 0; i < 5; i++) {
      ellipse(ctx, lx + flipLeaf * i * 7, 486 - i * 16, 34 - i * 3, 11,
        i % 2 ? '#1d3d26' : '#265233', flipLeaf * (0.5 + i * 0.16));
    }
  }
  leafyTree(ctx, 566, 372, 104, '#4a3628', '#2e633e', '#3e7d4e');
  vignette(ctx);
}

const PAINTERS = {
  'bakery-lane': paintBakeryLane,
  'kite-fair': paintKiteFair,
  'sunken-post': paintSunkenPost,
  'caravan-camp': paintCaravanCamp,
  'frozen-rink': paintFrozenRink,
  'volcano-jungle': paintVolcanoJungle,
};

export function paintPlate(ctx, scene, flip) {
  const rand = seededRandom(scene.seed);
  PAINTERS[scene.id](ctx, flip, rand);
}

export function twinFlipSet(scene) {
  return new Set(scene.differences.map((d) => d.id));
}
