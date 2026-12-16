// ---------- Epoch "documentary cartoon" style layer (see Reference/Style Breakdown - Ziro …md) ----------
// Thin-limbed stick people with faces, flat muted backgrounds without outlines, a handwritten text system typed on with the voice,
// name pills, date tag, number cards, chips, badges, stamps, source pills, a paint-bucket map fill and the corner mascot.
window.STICK_LW = .011; window.STICK_LIMB = .016; window.SHOW_CAPS = false;
const HANDF = 'Hand', NUMF = 'InterTight';
const PAL2 = { sand: '#d9c39a', olive: '#8f9a6a', dust: '#a9b4c2', cream: '#f4ead2', ink: '#2a2530', rome: '#d8352c', gold: '#e2a92c', teal: '#3d9a8b', purple: '#7a4bc4', navy: '#1f3a6e' };

// ---------- faces: hair + facial hair (drawStick hooks) ----------
window.HAIR = (ctx, hx, hy, hr, lw, o) => {
  if (!o.hair || o.hat === 'legion' || o.hat === 'tophat') return; const c = o.hairCol || '#3a2a20';
  if (o.hair === 'short') { ctx.beginPath(); ctx.arc(hx, hy, hr * 1.01, Math.PI * 1.05, Math.PI * 1.95); ctx.quadraticCurveTo(hx + hr * .3, hy - hr * .55, hx - hr * .1, hy - hr * .62); ctx.quadraticCurveTo(hx - hr * .6, hy - hr * .55, hx - hr * .98, hy - hr * .2); fillStroke(ctx, c, lw); }
  if (o.hair === 'curly') { for (let i = 0; i < 7; i++) { const a = Math.PI * (1.05 + i * .15); circle(ctx, hx + Math.cos(a) * hr * .95, hy + Math.sin(a) * hr * .95, hr * .2); fillStroke(ctx, c, lw * .8); } }
  if (o.hair === 'long') { ctx.beginPath(); ctx.arc(hx, hy, hr * 1.03, Math.PI * .9, Math.PI * 2.1); ctx.lineTo(hx + hr * 1.05, hy + hr * .9); ctx.lineTo(hx + hr * .75, hy + hr * .9); ctx.lineTo(hx + hr * .8, hy - hr * .3); ctx.quadraticCurveTo(hx, hy - hr * .7, hx - hr * .8, hy - hr * .3); ctx.lineTo(hx - hr * .75, hy + hr * .9); ctx.lineTo(hx - hr * 1.05, hy + hr * .9); ctx.closePath(); fillStroke(ctx, c, lw); }
  if (o.hair === 'bald') { ctx.beginPath(); ctx.arc(hx, hy, hr * 1.01, Math.PI * .85, Math.PI * 1.1); ctx.lineWidth = hr * .22; ctx.strokeStyle = o.hairCol || '#cfcfcf'; ctx.stroke(); ctx.beginPath(); ctx.arc(hx, hy, hr * 1.01, -Math.PI * .1, Math.PI * .15); ctx.stroke(); }
};
window.FACEX = (ctx, hx, hy, hr, o) => {
  const f = o.face || {}; const t = f.turn || 0; const mx = hx + t * .06; const c = o.beardCol || o.hairCol || '#3a2a20';
  if (o.stache) { ctx.beginPath(); ctx.moveTo(mx, hy + .045); ctx.quadraticCurveTo(mx - .05, hy + .03, mx - .075, hy + .07); ctx.quadraticCurveTo(mx - .03, hy + .075, mx, hy + .06); ctx.quadraticCurveTo(mx + .03, hy + .075, mx + .075, hy + .07); ctx.quadraticCurveTo(mx + .05, hy + .03, mx, hy + .045); ctx.fillStyle = c; ctx.fill(); }
  if (o.beard) { ctx.beginPath(); ctx.moveTo(hx - hr * .92, hy + hr * .1); ctx.quadraticCurveTo(hx - hr * .7, hy + hr * 1.25, hx, hy + hr * 1.3); ctx.quadraticCurveTo(hx + hr * .7, hy + hr * 1.25, hx + hr * .92, hy + hr * .1); ctx.quadraticCurveTo(hx + hr * .5, hy + hr * .55, hx, hy + hr * .62); ctx.quadraticCurveTo(hx - hr * .5, hy + hr * .55, hx - hr * .92, hy + hr * .1); ctx.fillStyle = c; ctx.fill(); }
  if (o.wrinkle) { line(ctx, hx - hr * .5, hy - hr * .55, hx - hr * .2, hy - hr * .6, .008, 'rgba(40,30,30,.45)'); line(ctx, hx + hr * .2, hy - hr * .6, hx + hr * .5, hy - hr * .55, .008, 'rgba(40,30,30,.45)'); }
};

// ---------- flat, muted backgrounds (no outlines) ----------
function flatBand(ctx, base, amp, col, seed, step = 220, sharp = false) {
  const R = rng(seed); ctx.beginPath(); ctx.moveTo(-1500, base + 2000);
  for (let x = -1500; x <= W + 1500; x += step) { const y = base - amp * (.3 + R() * .9); if (sharp) { ctx.lineTo(x - step * .25, y + amp * .15); ctx.lineTo(x, y); } else ctx.quadraticCurveTo(x - step / 2, y - amp * .2, x, y); }
  ctx.lineTo(W + 1500, base + 2000); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
}
function flatTree(ctx, x, y, s, col = '#5f7a4a', kind = 'cypress') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
  if (kind === 'cypress') { ellipse(ctx, 0, -70, 16, 70); ctx.fill(); ctx.fillRect(-3, -6, 6, 8); }
  else if (kind === 'pine') { ctx.beginPath(); ctx.ellipse(0, -60, 50, 22, 0, 0, TAU); ctx.fill(); ctx.fillRect(-4, -60, 8, 60); }
  ctx.restore();
}
// scene presets: sky top, sky bottom, far band, mid band, near band, ground
const SCENE = {
  latium: ['#9cc7e3', '#e9f1ec', '#b7c9b9', '#93ae8a', '#7d9a6d', '#c9b88f'],
  dusk:   ['#e3a07c', '#f6dcc0', '#c9a59a', '#a8857c', '#8a6d64', '#b39878'],
  rome:   ['#a9cde6', '#f1efe6', '#c8c4b8', '#b3ab98', '#9c9178', '#d2c4a2'],
  alps:   ['#a7bfd6', '#eef2f6', '#c7d1de', '#a9b6c8', '#e9eef4', '#f3f6f9'],
  grey:   ['#8f98a3', '#c9ccd0', '#a7a9aa', '#8f9190', '#7b7c7a', '#9d968a'],
  night:  ['#1b2440', '#3a4566', '#2c3552', '#252d47', '#1f263c', '#2b2f3c'],
};
function scene(ctx, t, cam, key = 'latium', o = {}) {
  const P = SCENE[key];
  applyCam(ctx, cam, .05); const g = ctx.createLinearGradient(0, -200, 0, 700); g.addColorStop(0, P[0]); g.addColorStop(1, P[1]); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, W + 6000, 6000);
  if (o.sun !== false) { applyCam(ctx, cam, .07); const sx = o.sunX ?? 1480, sy = o.sunY ?? 190; ctx.save(); const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 260); sg.addColorStop(0, 'rgba(255,248,220,.75)'); sg.addColorStop(1, 'rgba(255,248,220,0)'); ctx.fillStyle = sg; ctx.fillRect(sx - 300, sy - 300, 600, 600); circle(ctx, sx, sy, 46); ctx.fillStyle = key === 'night' ? '#f1efe0' : '#fff7dc'; ctx.fill(); ctx.restore(); }
  if (key === 'night') { for (let i = 0; i < 70; i++) { const R = rng(i + 50); circle(ctx, R() * W * 1.2 - 100, R() * 560, 1.5 + R() * 1.5); ctx.fillStyle = `rgba(255,255,255,${.4 + .4 * Math.sin(t * 2 + i)})`; ctx.fill(); } }
  applyCam(ctx, cam, .1); for (const [x, y, s] of [[260, 170, 1], [1150, 120, .8], [1750, 240, .7]]) { const cx = x + t * 6; ctx.fillStyle = 'rgba(255,255,255,.85)'; ellipse(ctx, cx, y, 110 * s, 26 * s); ctx.fill(); ellipse(ctx, cx - 30 * s, y - 18 * s, 60 * s, 30 * s); ctx.fill(); ellipse(ctx, cx + 40 * s, y - 12 * s, 50 * s, 24 * s); ctx.fill(); }
  applyCam(ctx, cam, .22); flatBand(ctx, o.farY ?? 640, 150, P[2], 3, 260, key === 'alps');
  applyCam(ctx, cam, .4); flatBand(ctx, o.midY ?? 720, 110, P[3], 7, 200, key === 'alps');
  if (o.trees !== false) [[140, 742, 1], [380, 730, .7], [1560, 735, .8], [1830, 748, 1.1]].forEach(([x, y, s]) => flatTree(ctx, x, y, s, key === 'night' ? '#1a2034' : '#5d7550'));
  applyCam(ctx, cam, .65); flatBand(ctx, o.nearY ?? 800, 60, P[4], 11, 300);
  applyCam(ctx, cam, 1); ctx.fillStyle = P[5]; ctx.fillRect(-3000, o.gy ?? 870, W + 6000, 3000);
  ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(-3000, o.gy ?? 870, W + 6000, 10);
}
function studio(ctx, top, bot) { ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H * .42, 80, W / 2, H / 2, 1250); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
const STUDIO = { cream: ['#f7efdc', '#dccaa4'], grey: ['#e4e4e4', '#b9b9b9'], dusk: ['#5a4a72', '#231a33'], brown: ['#6b5138', '#2c2016'], navy: ['#2a4176', '#0f1a33'], red: ['#c9473a', '#5e1712'] };

// ---------- the text system ----------
function wordsBetween(a, b) { return WORDS.filter(w => w.s >= a - .01 && w.s < b - .01); }
// a line typed on word by word with the voice; layout is fixed so nothing shifts while it types
function say(ctx, t, a, b, o = {}) {
  const ws = o.text ? o.text.split(' ').map((w, i, arr) => ({ w, s: a + (b - a) * i / arr.length })) : wordsBetween(a, b);
  if (!ws.length || t < ws[0].s) return; const size = o.size || 58, font = `${size}px ${HANDF}`;
  if (o.out && t > o.out + .3) return; const fade = o.out && t > o.out ? 1 - (t - o.out) / .3 : 1;
  const txt = w => (o.upper ? w.w.toUpperCase() : (o.lower ? w.w.toLowerCase() : w.w)).replace(/[—]/g, '–');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = font; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  if (o.spacing) ctx.letterSpacing = o.spacing + 'px';
  let sp = ctx.measureText(' ').width; let widths = ws.map(w => ctx.measureText(txt(w)).width); let total = widths.reduce((s, x) => s + x, 0) + sp * (ws.length - 1);
  const maxW = o.maxW ?? 1500; let size2 = size;
  if (total > maxW) { size2 = Math.max(30, size * maxW / total); ctx.font = `${size2}px ${HANDF}`; sp = ctx.measureText(' ').width; widths = ws.map(w => ctx.measureText(txt(w)).width); total = widths.reduce((s, x) => s + x, 0) + sp * (ws.length - 1); }
  let x = (o.x ?? W / 2) - (o.align === 'left' ? 0 : total / 2); const y = o.y ?? 92;
  ctx.globalAlpha = fade;
  ws.forEach((w, i) => {
    if (t >= w.s) { const str = txt(w); const n = Math.max(1, Math.ceil(str.length * clamp((t - w.s) / Math.max(.06, Math.min(.22, str.length * .03))))); const part = str.slice(0, n);
      ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
      ctx.lineWidth = size2 * .09; ctx.strokeStyle = o.stroke || 'rgba(30,24,34,.7)'; ctx.strokeText(part, x, y);
      ctx.shadowColor = 'transparent'; ctx.fillStyle = o.col || '#ffffff'; ctx.fillText(part, x, y); }
    x += widths[i] + sp;
  });
  ctx.restore();
}
function sub(ctx, t, a, b, o = {}) { say(ctx, t, a, b, Object.assign({ size: 40, y: 150, col: '#ffe9a8' }, o)); }
function mapLabel(ctx, str, x, y, t, at, o = {}) { if (t < at) return; say(ctx, t, at, at + .01, Object.assign({ text: str, x, y, size: o.size || 46, upper: true, spacing: 6 }, o)); }
function pill(ctx, str, x, y, t, at, col = PAL2.rome, o = {}) {
  if (t < at || (o.out && t > o.out + .25)) return; const k = clamp((t - at) / .3), sc = lerp(.6, 1, backOut(k)) * (o.out && t > o.out ? 1 - (t - o.out) / .25 : 1); const sz = o.size || 40;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, x, y); ctx.scale(sc, sc); ctx.font = `700 ${sz}px Poppins`; const w = ctx.measureText(str).width + sz * 1.1;
  ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; rrect(ctx, -w / 2, -sz * .78, w, sz * 1.56, sz * .45); ctx.fillStyle = col; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.stroke(); text(ctx, str, 0, 2, sz, '#fff', INK, 0, 'Poppins', 700); ctx.restore();
}
function dateTag(ctx, str, t, at = -9) { if (t < at) return; const k = clamp((t - at) / .3); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.font = `30px ${HANDF}`; const w = ctx.measureText(str).width + 34; rrect(ctx, 34, 30, w, 50, 12); ctx.fillStyle = 'rgba(25,22,32,.72)'; ctx.fill(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f4ead2'; ctx.fillText(str, 51, 56); ctx.restore(); }
function numCard(ctx, num, unit, t, at, o = {}) {
  if (t < at || (o.out && t > o.out + .3)) return; const k = clamp((t - at) / .35); const x = o.x ?? 1560, y = o.y ?? 170, w = o.w ?? 420, h = 210;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, x, y - (1 - easeOut(k)) * 60); ctx.globalAlpha = k * (o.out && t > o.out ? 1 - (t - o.out) / .3 : 1);
  ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; rrect(ctx, -w / 2, -h / 2, w, h, 16); ctx.fillStyle = '#f7f0de'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, 16); ctx.clip(); ctx.fillStyle = o.col || PAL2.teal; ctx.fillRect(-w / 2, -h / 2, w, 16); ctx.restore();
  rrect(ctx, -w / 2, -h / 2, w, h, 16); ctx.lineWidth = 4; ctx.strokeStyle = '#2a2530'; ctx.stroke();
  const shown = typeof num === 'number' ? Math.round(lerp(0, num, easeOut(clamp((t - at) / (o.count ?? .8))))).toLocaleString('en-US') + (o.suffix || '') : num;
  text(ctx, shown, 0, -14, o.size || 92, o.col || PAL2.teal, INK, 0, NUMF, 800); ctx.font = `34px ${HANDF}`; ctx.fillStyle = '#3a3340'; ctx.textAlign = 'center'; ctx.fillText(unit, 0, 64); ctx.restore();
}
function chip(ctx, str, x, y, t, at) { if (t < at) return; const k = clamp((t - at) / .25); ctx.save(); ctx.setTransform(1, 0, 0, 1, x, y); ctx.scale(lerp(.7, 1, backOut(k)), lerp(.7, 1, backOut(k))); ctx.globalAlpha = k; ctx.font = `30px ${HANDF}`; const w = ctx.measureText(str).width + 30; rrect(ctx, -w / 2, -24, w, 48, 14); ctx.fillStyle = 'rgba(32,36,52,.86)'; ctx.fill(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(str, 0, 2); ctx.restore(); }
function rubber(ctx, str, x, y, t, at, col = '#c0392b', o = {}) {
  if (t < at) return; const k = clamp((t - at) / .18); const sc = lerp(1.9, 1, easeOut(k)); const sz = o.size || 54;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, x, y); ctx.rotate(o.rot ?? -.1); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 1.5) * .92;
  ctx.font = `700 ${sz}px Poppins`; const w = ctx.measureText(str).width + sz * .9;
  rrect(ctx, -w / 2, -sz * .8, w, sz * 1.6, sz * .18); ctx.lineWidth = sz * .1; ctx.strokeStyle = col; ctx.stroke();
  rrect(ctx, -w / 2 + sz * .14, -sz * .66, w - sz * .28, sz * 1.32, sz * .12); ctx.lineWidth = sz * .04; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, 0, sz * .05); ctx.restore();
}
function badge(ctx, str, x, y, t, at, col = '#2e8b57') { pill(ctx, str, x, y, t, at, col, { size: 34 }); }

// ---------- the corner mascot (our Time Traveler, small, reacts) ----------
function mascotCorner(ctx, t, o = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const pop = o.at !== undefined ? backOut(clamp((t - o.at) / .4)) : 1; if (pop <= 0) { ctx.restore(); return; }
  const react = o.react || 'idle';
  drawStick(ctx, Object.assign({}, TRAVELER, { x: o.x ?? 1800, y: o.y ?? 1060, s: 170 * pop, shadow: false, prop: holdWatch, stache: true, hairCol: '#5a3a24',
    face: { mouth: react === 'shock' ? 'o' : react === 'happy' ? 'grin' : 'smile', eyes: react === 'shock' ? 'wide' : 'normal', look: [-.7, -.2], blink: ((t * 10 + 3) % 41) < 1 ? 1 : 0 },
    arms: react === 'point' ? { L: [2.0, .1], R: [1.3, -1.4] } : react === 'happy' ? { L: [2.6 + Math.sin(t * 10) * .2, .2], R: [1.3, -1.4] } : { L: [.3, -.1], R: [1.3, -1.4] } }));
  if (react === 'shock') { sweat(ctx, (o.x ?? 1800) + 30, (o.y ?? 1060) - 150, 12, 1); }
  ctx.restore();
}

// ---------- paint-bucket fill on the map ----------
function bucket(ctx, x, y, s, tilt, col, label) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
  path(ctx, [[-36, -50], [36, -50], [28, 40], [-28, 40]]); fillStroke(ctx, '#f4f4f2', 4);
  ctx.save(); path(ctx, [[-36, -50], [36, -50], [28, 40], [-28, 40]]); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(-40, -12, 80, 26); ctx.restore();
  ellipse(ctx, 0, -50, 36, 9); fillStroke(ctx, col, 4); ctx.beginPath(); ctx.arc(0, -50, 46, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  if (label) { ctx.save(); ctx.translate(0, 0); ctx.rotate(-Math.PI / 2); text(ctx, label, 0, 0, 13, '#fff', INK, 0, 'Poppins', 700); ctx.restore(); }
  ctx.restore();
}
function pour(ctx, t, at, dur, x, y, col, label) { // a bucket tips in, pours a stream, leaves
  if (t < at - .3 || t > at + dur + .4) return; const k = clamp((t - (at - .3)) / .3), out = clamp((t - (at + dur)) / .4);
  const tilt = lerp(0, 2.0, easeOut(k)) * (1 - out); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1 - out;
  if (k >= 1 && out <= 0) { ctx.beginPath(); ctx.moveTo(x + 40, y - 70); ctx.quadraticCurveTo(x + 60, y - 20, x + 12, y + 10); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
  bucket(ctx, x + 70, y - 110 - (1 - k) * 80, 1.1, tilt, col, label); ctx.restore();
}
// map scene in the reference style: satellite map, date tag, fills that wipe in from a point
function docMap(ctx, t, lon, lat, span, fills, o = {}) {
  const m = drawMap(ctx, lon, lat, span, fills.map(f => ({ st: f.st, col: f.col, a: f.a })), t);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const v = ctx.createRadialGradient(W / 2, H / 2, 600, W / 2, H / 2, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,10,30,.35)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  return m;
}
// soldiers in rows (Ziro-style army in the background)
function army(ctx, t, x0, x1, y, s, n, o = {}) { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, i / Math.max(1, n - 1)) + (o.walk ? (t * o.walk) % 160 : 0); drawStick(ctx, Object.assign({}, o.base || LEGION, { x, y: y + (i % 2) * 8, s, shadow: false, prop: o.prop || legionProps, legs: o.walk ? walkLegs(t + i * .2) : undefined, face: { mouth: 'flat', look: [o.look ?? 1, 0] } })); } }
// Ken Burns on any drawing function
const kb = (lt, dur, z0 = 1, z1 = 1.08, dx = 0, dy = 0) => ({ x: W / 2 + dx * lt / dur, y: H / 2 + dy * lt / dur, z: lerp(z0, z1, ease(clamp(lt / dur))) });
