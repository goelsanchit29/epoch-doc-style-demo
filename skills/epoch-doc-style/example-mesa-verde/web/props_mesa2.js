// ---------- Epoch 04 · props for chapters 1–8: cast, room, fire, turkey, corn jar, fields, metate, toeholds, diagrams, map layers ----------
HATS.band = (ctx, hx, hy, hr, lw, o) => { ctx.save(); ctx.beginPath(); ctx.arc(hx, hy, hr * 1.02, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = hr * .2; ctx.strokeStyle = o.hatCol || '#c0392b'; ctx.stroke(); ctx.restore(); };
const YOU = { cols: ['#2f7f86', '#2f7f86'], belt: true, hair: 'long', hairCol: '#1d1a1f', hat: 'band' };
const KIDYOU = { cols: ['#2f7f86', '#2f7f86'], belt: true, hair: 'short', hairCol: '#1d1a1f', hat: 'band' };
const MAMA = { cols: ['#b5683f', '#b5683f'], belt: true, hair: 'long', hairCol: '#1d1a1f' };
const PAPA = { cols: ['#7a5a3a', '#7a5a3a'], belt: true, hair: 'short', hairCol: '#1d1a1f' };
const ELDER = { cols: ['#8a7a6a', '#8a7a6a'], belt: true, hair: 'long', hairCol: '#d9d9d9' };
const PCOL = ['#b5683f', '#7a5a3a', '#c9a06a', '#9a6a4a', '#d2b48a', '#6e5a48', '#a8573a'];
const VIL = i => ({ cols: [PCOL[i % 7], PCOL[i % 7]], belt: true, hair: ['long', 'short', 'long', 'short', 'curly'][i % 5], hairCol: '#1d1a1f' });
const TEDDY = { cols: ['#3d3d44', '#3d3d44'], vest: '#e8e4da', hair: 'short', hairCol: '#6b4a2e', stache: true };
const VISITOR = { cols: ['#d8352c', '#3d4f6e'], hair: 'short', hairCol: '#7a5a3a', hat: 'cowboy', hatCol: '#e0c078' };
const cam0 = (t, s, z1 = 1.06, dx = 0, dy = 0) => kb(t - s.start, s.end - s.start, 1, z1, dx, dy);
const lifeT = (a, y) => `AGE ${a} · ${y}`;

// ---------- fire ----------
function fire(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -40, 10, 0, -40, 320); g.addColorStop(0, 'rgba(255,170,60,.45)'); g.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g; ctx.fillRect(-330, -360, 660, 660); ctx.restore();
  for (const r of [-.5, .5]) { ctx.save(); ctx.rotate(r); rrect(ctx, -70, -10, 140, 22, 10); fillStroke(ctx, '#6b4428', 4); ctx.restore(); }
  for (const [dx, h, w, c] of [[-24, 110, 40, '#ff7a1a'], [20, 130, 44, '#ff8a1a'], [0, 150, 52, '#ff6a10'], [-6, 100, 30, '#ffc23a'], [8, 70, 20, '#fff1a0']]) { const f = 1 + .14 * Math.sin(t * 13 + dx) + .08 * Math.sin(t * 21 + h); ctx.beginPath(); ctx.moveTo(dx - w / 2, -4); ctx.quadraticCurveTo(dx - w * .7, -h * .5 * f, dx + Math.sin(t * 9 + dx) * 8, -h * f); ctx.quadraticCurveTo(dx + w * .7, -h * .5 * f, dx + w / 2, -4); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
  ctx.restore(); }
// night tint that leaves a warm pool round the fire (screen space)
function nightPool(ctx, fx, fy, r = 620, dark = '#2a2440') { ctx.save(); ui(ctx); ctx.globalCompositeOperation = 'multiply'; const g = ctx.createRadialGradient(fx, fy, 40, fx, fy, r); g.addColorStop(0, '#ffe2b0'); g.addColorStop(.55, '#b9886a'); g.addColorStop(1, dark); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ---------- inside a stone room (world coords 1920x1080) ----------
function roomInt(ctx, t, o = {}) {
  ctx.fillStyle = '#c9a77c'; ctx.fillRect(-400, -300, W + 800, 1300);
  const R = rng(o.seed || 5); ctx.strokeStyle = 'rgba(90,50,20,.28)'; ctx.lineWidth = 3;
  for (let y = -280, row = 0; y < 900; y += 54, row++) { line(ctx, -400, y, W + 400, y, 3, 'rgba(90,50,20,.28)'); for (let x = -400 + (row % 2) * 60 + R() * 30; x < W + 400; x += 110 + R() * 40) line(ctx, x, y, x, y + 54, 3, 'rgba(90,50,20,.22)'); }
  ctx.fillStyle = '#4a3020'; for (let x = -300; x < W + 300; x += 150) { rrect(ctx, x, -40, 120, 1, 0); }
  ctx.fillStyle = '#5a3a24'; ctx.fillRect(-400, -300, W + 800, 150); for (let x = -340; x < W + 400; x += 130) { circle(ctx, x, -150, 40); fillStroke(ctx, '#7a5236', 5); circle(ctx, x, -150, 20); ctx.strokeStyle = 'rgba(60,30,10,.5)'; ctx.lineWidth = 3; ctx.stroke(); }
  if (o.door !== undefined) { const dx = o.door; ctx.fillStyle = '#1c120d'; path(ctx, [[dx - 110, 520], [dx + 110, 520], [dx + 110, 640], [dx + 60, 640], [dx + 60, 890], [dx - 60, 890], [dx - 60, 640], [dx - 110, 640]]); ctx.fill(); if (o.dayDoor) { ctx.fillStyle = 'rgba(255,230,170,.18)'; ctx.fill(); } }
  ctx.fillStyle = '#8a6a4a'; ctx.fillRect(-400, 890, W + 800, 500); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-400, 890, W + 800, 14);
  if (o.mats) for (const [x, w, c] of o.mats) { rrect(ctx, x, 930, w, 50, 10); fillStroke(ctx, c, 5); for (let k = x + 20; k < x + w; k += 26) line(ctx, k, 934, k, 976, 3, 'rgba(0,0,0,.15)'); }
}
// a close look at the masonry: sandstone blocks and mud mortar with fingerprints
function masonry(ctx, t, o = {}) { ctx.fillStyle = '#7a5a40'; ctx.fillRect(-300, -300, W + 600, H + 600); const R = rng(11);
  for (let y = -200, r = 0; y < H + 200; y += 150, r++) for (let x = -300 + (r % 2) * 120 + R() * 40; x < W + 300; x += 250 + R() * 30) { rrect(ctx, x + 12, y + 12, 220 + R() * 20, 124, 20); fillStroke(ctx, ['#d3ab7c', '#c99d6c', '#dbb688'][(r + Math.round(x)) % 3], 5); ctx.fillStyle = 'rgba(90,50,20,.12)'; for (let k = 0; k < 6; k++) { ellipse(ctx, x + 40 + R() * 170, y + 40 + R() * 70, 6 + R() * 10, 3 + R() * 4); ctx.fill(); } }
  if (o.prints) for (const [x, y] of o.prints) { ctx.save(); ctx.translate(x, y); for (let k = 1; k < 7; k++) { ellipse(ctx, 0, 0, k * 6, k * 8); ctx.strokeStyle = 'rgba(40,22,10,.55)'; ctx.lineWidth = 2.5; ctx.stroke(); } ctx.restore(); }
}
// ---------- turkey (feet at x,y) ----------
function turkey(ctx, x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); const pk = o.peck ? Math.max(0, Math.sin(t * 6 + x)) * 34 : 0, wb = o.walk ? Math.sin(t * 9 + x) : 0;
  line(ctx, -14, -62, -16 + wb * 8, 0, 7, '#c98a3a'); line(ctx, 12, -62, 14 - wb * 8, 0, 7, '#c98a3a');
  if (o.fan) { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * .1); ctx.save(); ctx.translate(-40, -110); ctx.rotate(a); ellipse(ctx, 70, 0, 72, 22); fillStroke(ctx, i % 2 ? '#7a5236' : '#5a3a24', 4); ctx.fillStyle = '#e8d6b0'; ellipse(ctx, 128, 0, 12, 14); ctx.fill(); ctx.restore(); } }
  else { path(ctx, [[-50, -120], [-118, -96], [-104, -70], [-46, -80]]); fillStroke(ctx, '#4a3020', 5); }
  ellipse(ctx, 0, -98, 64, 48); fillStroke(ctx, '#5a3f2e', 6); ctx.fillStyle = 'rgba(232,214,176,.35)'; for (let k = 0; k < 3; k++) { ellipse(ctx, -14 + k * 14, -86 + k * 4, 30, 5, -.3); ctx.fill(); }
  ellipse(ctx, -8, -100, 40, 26, -.25); fillStroke(ctx, '#3f2a1c', 5);
  ctx.beginPath(); ctx.moveTo(40, -118); ctx.quadraticCurveTo(60, -140 + pk * .4, 56, -160 + pk); ctx.lineWidth = 16; ctx.strokeStyle = '#8aa0b8'; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, 58, -168 + pk, 17); fillStroke(ctx, '#8aa0b8', 5); path(ctx, [[72, -172 + pk], [92, -166 + pk], [72, -160 + pk]]); fillStroke(ctx, '#e0b040', 3);
  ellipse(ctx, 66, -150 + pk, 8, 15); fillStroke(ctx, '#d8352c', 3); circle(ctx, 61, -173 + pk, 4); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
// ---------- corn jar with a cut-away window showing the level ----------
function cornJar(ctx, x, y, s, level, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 140, 18); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-62, -300); ctx.lineTo(-58, -262); ctx.bezierCurveTo(-170, -230, -160, 0, -60, 0); ctx.lineTo(60, 0); ctx.bezierCurveTo(160, 0, 170, -230, 58, -262); ctx.lineTo(62, -300); ctx.closePath(); fillStroke(ctx, '#ece2c8', 7);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-62, -300); ctx.lineTo(-58, -262); ctx.bezierCurveTo(-170, -230, -160, 0, -60, 0); ctx.lineTo(60, 0); ctx.bezierCurveTo(160, 0, 170, -230, 58, -262); ctx.lineTo(62, -300); ctx.closePath(); ctx.clip(); ctx.beginPath(); ctx.rect(-150, -222, 300, 26); ctx.clip(); ctx.fillStyle = INK; for (let k = -150; k < 150; k += 34) { path(ctx, [[k, -196], [k + 17, -222], [k + 34, -196]]); ctx.fill(); } ctx.restore();
  rrect(ctx, -70, -178, 140, 160, 16); fillStroke(ctx, '#2b1d16', 6); const lv = clamp(level), h = 150 * lv;
  ctx.save(); rrect(ctx, -66, -174, 132, 152, 13); ctx.clip(); ctx.fillStyle = '#f2c23a'; ctx.fillRect(-70, -22 - h, 140, h); ctx.fillStyle = '#d89a1c'; const R = rng(4); for (let i = 0; i < 60; i++) { const kx = -62 + R() * 124, ky = -26 - R() * h; if (h > 4) { circle(ctx, kx, ky, 5); ctx.fill(); } } ctx.restore();
  if (lv < .25 && o.warn !== false) { ctx.globalAlpha = .6 + .4 * Math.sin(t * 6); rrect(ctx, -70, -178, 140, 160, 16); ctx.lineWidth = 8; ctx.strokeStyle = '#d8352c'; ctx.stroke(); ctx.globalAlpha = 1; }
  ctx.restore(); if (o.label !== false) chipL(ctx, o.label || `CORN JAR · ${lv > .9 ? 'FULL' : Math.round(lv * 100) + '%'}`, x, y + 60 * s, t, -9); }
// ---------- fields on the mesa top ----------
function stalk(ctx, x, y, s, dead, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 - dead * .45)); const c = dead > .5 ? '#c9a84a' : '#4f8a3a', sw = Math.sin(t * 1.6 + x * .01) * .05 * (1 - dead); ctx.rotate(sw);
  line(ctx, 0, 0, 0, -150, 7, c); for (const [yy, d] of [[-40, 1], [-75, -1], [-110, 1]]) { ctx.beginPath(); ctx.moveTo(0, yy); ctx.quadraticCurveTo(d * 40, yy - 30, d * 62, yy - (dead > .5 ? -10 : 8)); ctx.lineWidth = 6; ctx.strokeStyle = c; ctx.stroke(); }
  if (dead < .5) { ellipse(ctx, 8, -90, 10, 24, .3); fillStroke(ctx, '#f2c23a', 3); } ctx.restore(); }
function fields(ctx, x0, x1, y, s, dead, t, o = {}) { for (let x = x0, i = 0; x < x1; x += 70 * s, i++) { stalk(ctx, x, y, s, dead, t); if (i % 3 === 1 && o.squash !== false) { ellipse(ctx, x + 30 * s, y - 8 * s, 22 * s * (1 - dead * .5), 15 * s * (1 - dead * .5)); fillStroke(ctx, dead > .5 ? '#a89060' : '#e08a2a', 3); } if (i % 3 === 2 && o.beans !== false) { ctx.fillStyle = dead > .5 ? '#9a8a5a' : '#3f7a3a'; for (let k = 0; k < 4; k++) { circle(ctx, x + 22 * s, y - (20 + k * 22) * s, 7 * s); ctx.fill(); } } } }
function cracked(ctx, x0, x1, y0, y1, seed = 3) { const R = rng(seed); ctx.strokeStyle = 'rgba(70,40,20,.45)'; ctx.lineWidth = 3; for (let i = 0; i < 26; i++) { let x = x0 + R() * (x1 - x0), yy = y0 + R() * (y1 - y0); ctx.beginPath(); ctx.moveTo(x, yy); for (let k = 0; k < 4; k++) { x += (R() - .5) * 120; yy += (R() - .2) * 40; ctx.lineTo(x, yy); } ctx.stroke(); } }
// check dam: gully with a low stone wall, water/soil level behind it
function checkDam(ctx, x, y, s, t, water = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#b08a5e'; ctx.fillRect(-520, -60, 1040, 340); path(ctx, [[-520, -60], [-120, 200], [120, 200], [520, -60]]); ctx.fillStyle = '#8a6a48'; ctx.fill();
  if (water > 0) { ctx.save(); path(ctx, [[-520, -60], [-120, 200], [120, 200], [520, -60]]); ctx.clip(); ctx.fillStyle = '#6e4a2c'; ctx.fillRect(-520, 200 - 140 * water, 1040, 200); ctx.fillStyle = 'rgba(80,150,210,.75)'; ctx.fillRect(-520, 200 - 190 * water, 1040, 52 * water + 2); ctx.restore(); }
  const R = rng(6); for (let i = 0; i < 11; i++) { const sx = -230 + i * 46, sy = 150 - Math.abs(i - 5) * 18; ellipse(ctx, sx, sy, 30, 22); fillStroke(ctx, ['#9a8a7a', '#b0a08e', '#8a7a6a'][i % 3], 5); } for (let i = 0; i < 9; i++) { ellipse(ctx, -190 + i * 48, 112 - Math.abs(i - 4) * 18, 28, 20); fillStroke(ctx, ['#b0a08e', '#9a8a7a'][i % 2], 5); }
  ctx.restore(); }
// rain streaks
function rain(ctx, t, n = 80, a = 1) { ui(ctx); ctx.strokeStyle = `rgba(160,200,240,${.7 * a})`; ctx.lineWidth = 3; for (let i = 0; i < n; i++) { const R = rng(i + 50), x = (R() * W + t * 120) % W, y = (R() * H + t * 900) % H; line(ctx, x, y, x - 10, y + 34, 3, `rgba(170,205,240,${.7 * a})`); } }
function cloud(ctx, x, y, s, col = '#f4f6f8') { ctx.fillStyle = col; for (const [dx, dy, r] of [[-60, 0, 50], [0, -30, 70], [70, -6, 56], [20, 14, 60]]) { circle(ctx, x + dx * s, y + dy * s, r * s); ctx.fill(); } }
// ---------- metate + mano ----------
function metate(ctx, x, y, s, t, grind = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); path(ctx, [[-170, 0], [170, 0], [160, -40], [-150, -90]]); fillStroke(ctx, '#9a8a7a', 7); path(ctx, [[-140, -84], [150, -38], [150, -30], [-140, -74]]); ctx.fillStyle = '#b4a492'; ctx.fill();
  ellipse(ctx, 190, -10, 50, 18); fillStroke(ctx, '#f2e2b0', 4); const m = grind ? Math.sin(t * 4) * .5 + .5 : .4; const mx = lerp(-100, 100, m), my = lerp(-84, -48, m);
  ctx.save(); ctx.translate(mx, my); ctx.rotate(.15); rrect(ctx, -46, -30, 92, 34, 14); fillStroke(ctx, '#7a6a5a', 6); ctx.restore(); ctx.restore(); return [x + lerp(-100, 100, m) * s, y + lerp(-84, -48, m) * s - 20 * s]; }
// kneeling grinder at a metate (x = metate centre)
function grinder(ctx, t, B, x, y, s, ph = 0, o = {}) { const g = Math.sin(t * 4 + ph); const hand = metate(ctx, x, y, s * .9, t + ph / 4, o.grind !== false); drawStick(ctx, Object.assign({}, B, { x: x - 210 * s, y: y + 4, s: 300 * s * (o.big || 1), shadow: false, lean: .28 + g * .05, legs: { L: [1.75, -1.75], R: [1.7, -1.8] }, arms: { L: [1.25 + g * .15, -.2], R: [1.2 + g * .15, -.25] }, face: Object.assign({ mouth: 'flat', look: [.6, .5], blink: ((t * 10 + ph * 9) % 37) < 1.2 ? 1 : 0 }, o.face || {}) })); }
// ---------- toehold wall ----------
function toeWall(ctx, t, o = {}) { cliffWall(ctx, -400, W + 400, o.top ?? -400, H + 600, { col: SAND, trees: false, cap: 'rgba(0,0,0,0)', seed: 21 }); const cups = []; for (let i = 0; i < 26; i++) { const x = (o.x ?? 960) + (i % 2 ? 60 : -60) + Math.sin(i * 1.7) * 18, y = (o.y0 ?? 1150) - i * 90; cups.push([x, y]); ellipse(ctx, x, y, 26, 14); ctx.fillStyle = '#6a4a30'; ctx.fill(); ellipse(ctx, x, y - 3, 22, 8); ctx.fillStyle = '#3a2618'; ctx.fill(); } return cups; }
function climber(ctx, t, B, x, y, s, o = {}) { const c = Math.sin(t * 5 + x * .01); drawStick(ctx, Object.assign({}, B, { x, y, s, shadow: false, face: Object.assign({ mouth: 'flat', look: [0, -1], blink: 0 }, o.face || {}), arms: { L: [2.75 + c * .22, .1], R: [2.75 - c * .22, .1] }, legs: { L: [.5 + c * .35, -.9], R: [.5 - c * .35, -.9] } }, o.x || {})); if (o.basket) basket(ctx, x - 70 * s / 400, y - s * .62, s / 400 * .8, o.basket); if (o.baby) cradle(ctx, x - 60 * s / 400, y - s * .45, s / 400 * .5, t); }
// burden basket (x,y = bottom)
function basket(ctx, x, y, s, what = 'corn') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (what === 'corn') for (const [dx, r] of [[-40, -.3], [0, 0], [40, .3]]) corn(ctx, dx, -160, .9, Math.PI / 2 + r, false); if (what === 'turkey') turkey(ctx, 20, -110, .7, 0); if (what === 'water') pot(ctx, 0, -150, 1.2, 'jar');
  path(ctx, [[-80, -160], [80, -160], [24, 0], [-24, 0]]); fillStroke(ctx, '#c49a5a', 6); ctx.strokeStyle = 'rgba(90,50,20,.45)'; ctx.lineWidth = 4; for (let k = 1; k < 5; k++) { const yy = -160 + k * 32, ww = 80 - k * 11; line(ctx, -ww, yy, ww, yy, 4, 'rgba(90,50,20,.45)'); } ctx.restore(); }
// ---------- tree rings, beams, helix, tower ----------
function treeRings(ctx, x, y, r, t, at, o = {}) { const u = pop(t, at, .4); if (u <= .01) return; ctx.save(); ctx.translate(x, y); ctx.scale(u, u); circle(ctx, 0, 0, r); fillStroke(ctx, '#7a5236', 8); circle(ctx, 0, 0, r - 14); ctx.fillStyle = '#e8c890'; ctx.fill();
  let rr = r - 20, k = 0; while (rr > 6) { const thin = o.thin && rr > r * .45 && rr < r * .75; circle(ctx, Math.sin(k) * 3, Math.cos(k) * 3, rr); ctx.lineWidth = thin ? 2 : 4; ctx.strokeStyle = 'rgba(120,70,30,.6)'; ctx.stroke(); rr -= thin ? 6 : 18 + (k % 3) * 4; k++; }
  if (o.thin) { ctx.beginPath(); ctx.arc(0, 0, r * .6, -.6, .3); ctx.lineWidth = r * .32; ctx.strokeStyle = 'rgba(216,53,44,.18)'; ctx.stroke(); } ctx.restore(); }
function logBeam(ctx, x, y, w, t, o = {}) { ctx.save(); ctx.translate(x, y); rrect(ctx, -w / 2, -34, w, 68, 30); fillStroke(ctx, '#8a5a36', 6); for (let k = -w / 2 + 40; k < w / 2 - 40; k += 70) line(ctx, k, -20, k + 40, -18, 3, 'rgba(60,30,10,.35)'); circle(ctx, w / 2, 0, 34); fillStroke(ctx, '#d9b37a', 6); for (const r of [24, 14, 6]) { circle(ctx, w / 2, 0, r); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(120,70,30,.6)'; ctx.stroke(); } ctx.restore(); }
function helix(ctx, x, y, h, t) { for (let i = 0; i < 40; i++) { const q = i / 39, yy = y - h / 2 + q * h, a = q * 12 + t * 2, x1 = x + Math.sin(a) * 70, x2 = x - Math.sin(a) * 70; if (i % 3 === 0) line(ctx, x1, yy, x2, yy, 5, 'rgba(255,255,255,.55)'); circle(ctx, x1, yy, 9); ctx.fillStyle = '#4fb3d9'; ctx.fill(); circle(ctx, x2, yy, 9); ctx.fillStyle = '#e2a92c'; ctx.fill(); } }
function tower(ctx, x, y, s, col = ROOM2) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -60, -300, 120, 300, 20); fillStroke(ctx, col, 6); ctx.fillStyle = 'rgba(80,40,15,.12)'; for (let yy = -280; yy < 0; yy += 24) ctx.fillRect(-60, yy, 120, 3); ctx.fillStyle = '#1c120d'; ctx.fillRect(-14, -220, 28, 34); ctx.fillRect(-14, -110, 28, 34); ctx.restore(); }
// ---------- diagrams ----------
// front cut-away: mesa top (fields) / cliff with village / canyon floor with water
function cutaway(ctx, t, o = {}) { const g = ctx.createLinearGradient(0, -400, 0, 260); g.addColorStop(0, '#7fb6e0'); g.addColorStop(1, '#e8efe6'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 900);
  cliffWall(ctx, -600, W + 600, 270, 940, { cap: '#7d8c57', trees: false, seed: 4 }); for (let x = -500; x < W + 500; x += 260) juniper(ctx, x, 262, .9, '#56683f');
  fields(ctx, 640, 1300, 262, .55, o.dead || 0, t);
  cliffVillage(ctx, 960, 690, .5, t, {});
  ctx.fillStyle = '#9a7a56'; ctx.fillRect(-600, 930, W + 1200, 400); ctx.beginPath(); for (let x = -600; x <= W + 600; x += 40) ctx.lineTo(x, 1000 + Math.sin(x * .02 + t * 2) * 6); ctx.lineTo(W + 600, 1040); ctx.lineTo(-600, 1040); ctx.closePath(); ctx.fillStyle = '#4f9ad0'; ctx.fill();
  return { top: [960, 210], vil: [960, 560], water: [960, 1010] }; }
// dotted commute line: fields -> village -> water
function commute(ctx, t, at, pts, col = '#fff') { if (t < at) return; const k = ease(clamp((t - at) / 1.1)); ctx.save(); ctx.setLineDash([4, 26]); ctx.lineCap = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.beginPath(); const n = pts.length - 1, e = k * n; ctx.moveTo(...pts[0]); for (let i = 1; i <= n; i++) { if (e >= i) ctx.lineTo(...pts[i]); else { const q = e - (i - 1); if (q > 0) ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], q), lerp(pts[i - 1][1], pts[i][1], q)); break; } } ctx.stroke(); ctx.restore(); }
// sun & overhang diagram; mode: 0 summer, 1 winter
function sunDia(ctx, t, s, sumAt, winAt) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fcbea'); g.addColorStop(1, '#f1ead6'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
  path(ctx, [[-200, -200], [1420, -200], [1420, 380], [1300, 430], [980, 450], [780, 520], [740, 640], [740, 860], [1180, 860], [1180, 1300], [-200, 1300]]); fillStroke(ctx, SAND, 8); ctx.fillStyle = 'rgba(90,50,20,.12)'; for (let y = -100; y < 1300; y += 70) ctx.fillRect(-200, y, 1600, 6);
  ctx.fillStyle = '#7d8c57'; ctx.fillRect(-200, -206, 1620, 20);
  for (const [x, w, h] of [[770, 110, 120], [890, 120, 170], [1020, 120, 110]]) { ctx.fillStyle = ROOM; ctx.fillRect(x, 860 - h, w, h); ctx.strokeStyle = 'rgba(80,40,15,.4)'; ctx.lineWidth = 4; ctx.strokeRect(x, 860 - h, w, h); }
  const win = t > winAt; const sp = win ? [1760, 700] : [1640, 90]; const u = pop(t, win ? winAt : sumAt, .4);
  ctx.save(); ctx.translate(...sp); ctx.scale(u, u); for (let k = 0; k < 12; k++) { const a = k * TAU / 12 + t * .4; line(ctx, Math.cos(a) * 80, Math.sin(a) * 80, Math.cos(a) * 110, Math.sin(a) * 110, 8, '#f2b632'); } circle(ctx, 0, 0, 64); fillStroke(ctx, '#ffd23a', 6); ctx.restore();
  if (u > .5) { ctx.setLineDash([28, 18]); const ends = win ? [[760, 700], [760, 780], [900, 820]] : [[1420, 330], [1380, 410], [1300, 425]]; for (const e of ends) line(ctx, sp[0], sp[1], e[0], e[1], 8, win ? 'rgba(255,150,40,.9)' : 'rgba(255,200,40,.9)'); ctx.setLineDash([]); }
  if (!win && t > sumAt + .5) { ctx.save(); path(ctx, [[740, 520], [1300, 440], [1180, 860], [740, 860]]); ctx.fillStyle = 'rgba(60,110,200,.22)'; ctx.fill(); ctx.restore(); }
  if (win) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(780, 760, 10, 780, 760, 260); gg.addColorStop(0, `rgba(255,150,60,${.5 * clamp((t - winAt) / .8)})`); gg.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = gg; ctx.fillRect(500, 500, 600, 600); ctx.restore(); } }
// a modern Pueblo village by a river (adobe, vigas, smoke)
function adobe(ctx, t, o = {}) { const g = ctx.createLinearGradient(0, -300, 0, 700); g.addColorStop(0, '#7fb6e0'); g.addColorStop(1, '#f3e8d2'); ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, 1400); applyCamDummy();
  mesaBand(ctx, 640, 200, '#c9a888', '#8a9a5a', 12, { capH: 8 }); ctx.fillStyle = '#d9bf94'; ctx.fillRect(-500, 760, W + 1000, 600);
  const B = [[260, 260, 170], [500, 300, 250], [780, 260, 330], [1020, 300, 230], [1300, 260, 160], [560, 200, 90], [900, 240, 120]];
  for (const [x, w, h] of B) { rrect(ctx, x, 820 - h, w, h, 14); fillStroke(ctx, '#c98f5f', 6); for (let vx = x + 20; vx < x + w; vx += 46) { ctx.fillStyle = '#6b4428'; ctx.fillRect(vx, 820 - h + 18, 12, 12); } ctx.fillStyle = '#5a3a24'; ctx.fillRect(x + w / 2 - 20, 820 - h + 60, 40, 60); }
  for (const [x, y] of [[640, 570], [880, 490], [1100, 590]]) { ctx.fillStyle = '#b07a50'; ctx.fillRect(x, y - 40, 34, 44); for (let k = 0; k < 5; k++) { const q = ((t * .35 + k / 5) % 1); ctx.globalAlpha = (1 - q) * .55; circle(ctx, x + 17 + Math.sin(q * 6 + k) * 20, y - 50 - q * 220, 16 + q * 34); ctx.fillStyle = '#eef0f2'; ctx.fill(); ctx.globalAlpha = 1; } }
  ladder(ctx, 760, 820, 200, 1, .08); ladder(ctx, 1240, 820, 160, .9, -.06);
  ctx.beginPath(); for (let x = -500; x <= W + 500; x += 40) ctx.lineTo(x, 960 + Math.sin(x * .01 + t) * 8); ctx.lineTo(W + 500, 1300); ctx.lineTo(-500, 1300); ctx.closePath(); ctx.fillStyle = '#5a9fd0'; ctx.fill(); }
function applyCamDummy() { }
// population line with 4 crashes (0..1 progress)
function popLine(ctx, t, at, k, o = {}) { const x0 = 330, x1 = 1590, y0 = 300, y1 = 820; line(ctx, x0, y1, x1, y1, 6, INK); line(ctx, x0, y0, x0, y1, 6, INK); text(ctx, 'people', x0 - 10, y0 - 34, 40, '#3a2f3f', INK, 0, HANDF, 400);
  const P = [[0, .25], [.12, .55], [.2, .2], [.32, .6], [.4, .28], [.55, .75], [.63, .3], [.78, .9], [.92, .05], [1, .02]], n = k * (P.length - 1); ctx.beginPath(); for (let i = 0; i <= n && i < P.length; i++) { const [a, b] = P[i]; ctx.lineTo(lerp(x0, x1, a), lerp(y1, y0, b)); } const fi = Math.floor(n); if (fi < P.length - 1) { const q = n - fi; ctx.lineTo(lerp(x0, x1, lerp(P[fi][0], P[fi + 1][0], q)), lerp(y1, y0, lerp(P[fi][1], P[fi + 1][1], q))); }
  ctx.lineWidth = 12; ctx.strokeStyle = '#d8352c'; ctx.lineJoin = 'round'; ctx.stroke(); const dips = [[.2, .2], [.4, .28], [.63, .3], [.92, .05]]; dips.forEach(([a, b], i) => { if (n / (P.length - 1) >= a) { circle(ctx, lerp(x0, x1, a), lerp(y1, y0, b), 16); fillStroke(ctx, '#ffd23a', 5); text(ctx, String(i + 1), lerp(x0, x1, a), lerp(y1, y0, b) + 52, 42, '#3a2f3f', INK, 0, 'Poppins', 700); } }); }
// newspaper
function paperNews(ctx, x, y, s, head, t, at) { const u = pop(t, at, .4); if (u <= .01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-.04); ctx.scale(u * s, u * s); rrect(ctx, -360, -250, 720, 500, 6); fillStroke(ctx, '#efe6cf', 7); text(ctx, 'THE DAILY HERALD', 0, -200, 40, INK, INK, 0, 'Lora', 700); line(ctx, -320, -170, 320, -170, 4, INK); const L = head.split('\n'); L.forEach((l, i) => text(ctx, l, 0, -100 + i * 70, 62, INK, INK, 0, 'Lora', 700)); for (let k = 0; k < 6; k++) line(ctx, -320, 60 + k * 30, k % 2 ? 300 : 260, 60 + k * 30, 6, 'rgba(40,30,20,.3)'); ctx.restore(); }
// end screen
function endScreen(ctx, t, s, A) { studio(ctx, ...STUDIO.navy); ui(ctx); const st0 = s.start;
  for (const [x, lab, col] of [[560, 'THE ENTIRE HISTORY OF ROME', '#b5473a'], [1360, 'WHY SOUTH KOREA GOT RICH', '#2f6fc4']]) { const u = pop(t, st0 + .3 + (x > 900 ? .2 : 0), .4); ctx.save(); ctx.translate(x, 470); ctx.scale(u, u); rrect(ctx, -330, -190, 660, 380, 22); fillStroke(ctx, col, 8); rrect(ctx, -300, -160, 600, 320, 14); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); text(ctx, '▶', 0, -30, 110, '#fff', INK, 0, 'Poppins', 700); text(ctx, lab, 0, 110, 34, '#fff', INK, 6, 'Poppins', 700); ctx.restore(); }
  const b = pop(t, st0 + 1, .4); ctx.save(); ctx.translate(960, 830); ctx.scale(b, b); rrect(ctx, -190, -48, 380, 96, 48); fillStroke(ctx, '#d8352c', 6); text(ctx, 'SUBSCRIBE', 0, 2, 48, '#fff', INK, 0, 'Poppins', 700); ctx.restore();
  say(ctx, t, st0 + 1.5, st0 + 1.51, { text: 'Where should you be born next? Comment a place.', y: 980, size: 50, col: '#ffe9a8' });
  drawStick(ctx, TT({ x: 1780, y: 1080, s: 380, face: { mouth: 'grin', look: [-.6, 0], blink: ((t * 10) % 37) < 1 ? 1 : 0 }, arms: { L: [.3, -.1], R: [2.5 + Math.sin(t * 10) * .25, .2] } })); }

// ---------- map layers ----------
const STATES = { UT: [[-114.05, 42], [-111.05, 42], [-111.05, 41], [-109.05, 41], [-109.05, 37], [-114.05, 37]], CO: [[-109.05, 41], [-102.05, 41], [-102.05, 37], [-109.05, 37]],
  AZ: [[-114.05, 37], [-109.05, 37], [-109.05, 31.33], [-111.07, 31.33], [-114.82, 32.5], [-114.72, 32.72], [-114.5, 33.0], [-114.6, 34.8], [-114.05, 36.0]], NM: [[-109.05, 37], [-103.0, 37], [-103.0, 32.0], [-106.62, 32.0], [-108.21, 31.78], [-108.21, 31.33], [-109.05, 31.33]] };
const STLAB = { UT: [-111.6, 39.4, 'UTAH'], CO: [-105.6, 39.0, 'COLORADO'], AZ: [-111.7, 34.2, 'ARIZONA'], NM: [-106.1, 34.3, 'NEW MEXICO'] };
const RIVERS = { rio: [[-106.9, 37.8], [-106.4, 37.2], [-105.9, 36.5], [-106.1, 35.9], [-106.6, 35.1], [-106.8, 34.3], [-107.0, 33.5], [-107.3, 32.9], [-106.6, 31.9], [-106.0, 31.4]],
  sanjuan: [[-107.6, 37.3], [-107.4, 36.9], [-108.2, 36.75], [-108.9, 36.9], [-109.5, 37.2], [-110.4, 37.25], [-110.9, 37.2]],
  colorado: [[-107.3, 39.6], [-108.6, 39.1], [-109.6, 38.6], [-110.3, 38.1], [-110.7, 37.6], [-111.4, 36.9], [-112.2, 36.2], [-113.5, 36.1], [-114.5, 36.0], [-114.6, 35.0], [-114.5, 33.5], [-114.7, 32.7]] };
const PL = { mv: [-108.47, 37.18], sand: [-108.79, 37.4], castle: [-108.9, 37.28], fc: [-109.045, 37.0], hopi: [-110.4, 35.85], zuni: [-108.85, 35.07], acoma: [-107.58, 34.9], taos: [-105.55, 36.44], rg: [-106.1, 35.9], coast: [-119.2, 34.1] };
function stateLines(ctx, m, t, at, o = {}) { if (t < at) return; const a = clamp((t - at) / .6); ctx.save(); ui(ctx); for (const k of o.only || Object.keys(STATES)) { const P = STATES[k].map(p => m.at(...p)); if (o.fill && o.fill[k]) { path(ctx, P); ctx.fillStyle = o.fill[k]; ctx.globalAlpha = a * (o.fa ?? .45); ctx.fill(); } ctx.globalAlpha = a; path(ctx, P); ctx.setLineDash([16, 12]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke(); ctx.setLineDash([]); } ctx.restore(); if (o.labels !== false) for (const k of o.only || Object.keys(STATES)) { const [lo, la, n] = STLAB[k]; mapLabel(ctx, n, ...m.at(lo, la), t, at + .3, { size: o.lsize || 34 }); } }
function river(ctx, m, key, t, at, d = 1.2, w = 7) { if (t < at) return; const P = RIVERS[key].map(p => m.at(...p)), k = ease(clamp((t - at) / d)), n = k * (P.length - 1); ctx.save(); ui(ctx); ctx.beginPath(); ctx.moveTo(...P[0]); for (let i = 1; i <= n; i++) ctx.lineTo(...P[i]); const f = Math.floor(n); if (f < P.length - 1) ctx.lineTo(lerp(P[f][0], P[f + 1][0], n - f), lerp(P[f][1], P[f + 1][1], n - f)); ctx.lineWidth = w + 6; ctx.strokeStyle = 'rgba(10,30,60,.45)'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.lineWidth = w; ctx.strokeStyle = '#5fc0f0'; ctx.stroke(); ctx.restore(); }
// village dots of the Mesa Verde region; vis(i,lon,lat) -> 0..1
const DOTS = (() => { const R = rng(77), o = []; for (let i = 0; i < 90; i++) { const lo = -109.6 + R() * 2.6, la = 36.85 + R() * 1.25; o.push([lo, la, R()]); } return o; })();
function regionDots(ctx, m, t, vis) { ui(ctx); DOTS.forEach(([lo, la, r], i) => { const v = clamp(vis(i, lo, la, r)); if (v <= .01) return; const [x, y] = m.at(lo, la); circle(ctx, x, y, 11 * v); ctx.fillStyle = `rgba(255,214,90,${v})`; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(40,20,10,${v})`; ctx.stroke(); }); }
// pin + name pill on the map
function place(ctx, m, key, name, t, at, col = '#d8352c', dy = -70, o = {}) { const p = m.at(...PL[key]); ui(ctx); pinAt(ctx, p, t, at, col); pill(ctx, name, p[0], p[1] + dy, t, at + .15, o.pc || '#2a2a33', { size: o.size || 38 }); return p; }
// Pueblo-style cartoon map walkers along a route (pts in screen)
function walkers(ctx, t, pts, at, d, n = 3) { if (t < at) return; for (let i = 0; i < n; i++) { const k = ease(clamp((t - at - i * .25) / d)); if (k <= 0) continue; const e = k * (pts.length - 1), f = Math.min(pts.length - 2, Math.floor(e)), q = e - f; const x = lerp(pts[f][0], pts[f + 1][0], q), y = lerp(pts[f][1], pts[f + 1][1], q); drawStick(ctx, Object.assign({}, VIL(i), { x, y, s: 90, shadow: false, flip: pts.at(-1)[0] < pts[0][0] ? -1 : 1, legs: walkLegs(t + i, 10, .5), arms: walkArms(t + i, 10), face: { mouth: 'flat', look: [.5, 0] } })); } }
function routeLine(ctx, pts, t, at, d = 1.4, col = '#ffe08a') { if (t < at) return; const k = ease(clamp((t - at) / d)), n = k * (pts.length - 1); ui(ctx); for (const [lw, c] of [[16, 'rgba(10,15,35,.5)'], [9, col]]) { ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i <= n; i++) ctx.lineTo(...pts[i]); const f = Math.floor(n); if (f < pts.length - 1) ctx.lineTo(lerp(pts[f][0], pts[f + 1][0], n - f), lerp(pts[f][1], pts[f + 1][1], n - f)); ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([24, 18]); ctx.stroke(); ctx.setLineDash([]); } }
