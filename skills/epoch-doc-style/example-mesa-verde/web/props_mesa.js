// ---------- Epoch 04 · Mesa Verde world: canyon, cliff village, ranchers, pots, corn, ladders, cradleboard ----------
const SAND = '#d3ab7c', SAND2 = '#bf9264', SAND3 = '#a67a50', ROOM = '#dcbf93', ROOM2 = '#c7a274', ALC = '#4a3226';
HATS.cowboy = (ctx, hx, hy, hr, lw, o) => {
  const c = o.hatCol || '#6b4a2e';
  ctx.beginPath(); ctx.moveTo(hx - hr * .82, hy - hr * .7); ctx.quadraticCurveTo(hx - hr * .9, hy - hr * 1.75, hx - hr * .25, hy - hr * 1.62); ctx.quadraticCurveTo(hx, hy - hr * 1.42, hx + hr * .25, hy - hr * 1.62); ctx.quadraticCurveTo(hx + hr * .9, hy - hr * 1.75, hx + hr * .82, hy - hr * .7); ctx.closePath(); fillStroke(ctx, c, lw);
  ctx.beginPath(); ctx.ellipse(hx, hy - hr * .72, hr * 1.85, hr * .28, 0, 0, TAU); fillStroke(ctx, c, lw);
  line(ctx, hx - hr * .8, hy - hr * .9, hx + hr * .8, hy - hr * .9, lw * 2.4, '#3a2414');
};
const RANCHER = { cols: ['#8a3b2c', '#3d4f6e'], vest: '#6b4a2e', hat: 'cowboy', belt: true, stache: true, hairCol: '#4a3020' };
const RANCHER2 = { cols: ['#45607a', '#4a3f35'], hat: 'cowboy', hatCol: '#3f3a33', belt: true, beard: true, hairCol: '#7a5a3a' };
const PUEBLO = { cols: ['#c9a06a', '#c9a06a'], belt: true, hair: 'long', hairCol: '#1d1a1f' };
const TT = (x) => C(TRAVELER, Object.assign({ prop: holdWatch, stache: true, hairCol: '#5a3a24' }, x));

// juniper / piñon blob tree
function juniper(ctx, x, y, s, col = '#5c7046', snow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#5a4030'; ctx.fillRect(-5, -22, 10, 24); ctx.fillStyle = col; for (const [dx, dy, r] of [[-22, -40, 26], [20, -44, 28], [0, -66, 30], [-6, -36, 24]]) { circle(ctx, dx, dy, r); ctx.fill(); } if (snow) { ctx.fillStyle = `rgba(255,255,255,${.85 * snow})`; for (const [dx, dy, r] of [[0, -88, 16], [20, -66, 14], [-22, -62, 12]]) { ellipse(ctx, dx, dy, r * 1.2, r * .5); ctx.fill(); } } ctx.restore(); }
// a band of flat-topped mesas (far scenery)
function mesaBand(ctx, base, h, col, cap, seed, o = {}) {
  const R = rng(seed); let x = -1600; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, base + 3000);
  const tops = [];
  while (x < W + 1800) { const w = 260 + R() * 520, hh = h * (.55 + R() * .5), sl = 40 + R() * 70; ctx.lineTo(x, base); ctx.lineTo(x + sl, base - hh); ctx.lineTo(x + w - sl, base - hh); ctx.lineTo(x + w, base); tops.push([x + sl, x + w - sl, base - hh]); x += w + R() * 120; ctx.lineTo(x, base); }
  ctx.lineTo(x, base + 3000); ctx.closePath(); ctx.fill();
  if (cap) for (const [a, b, y] of tops) { ctx.fillStyle = cap; ctx.fillRect(a, y - 2, b - a, o.capH || 10); }
  if (o.strata) for (const [a, b, y] of tops) { ctx.fillStyle = 'rgba(0,0,0,.07)'; for (let k = 1; k < 4; k++) ctx.fillRect(a - k * 12, y + k * (h * .14), b - a + k * 24, 5); }
}
const CANYON = {
  winter: { sky: ['#8ea6bd', '#dfe4e6'], far: '#b9a99a', mid: '#a98a6c', cap: '#eef2f4', ground: '#e9ecee', snow: 1 },
  day: { sky: ['#7fb6e0', '#e8efe6'], far: '#c9a888', mid: '#b98a5e', cap: '#7d8c57', ground: '#b5a27a', snow: 0 },
  dawn: { sky: ['#f0a77a', '#fbe0bd'], far: '#c58f72', mid: '#a8704f', cap: '#8a7a4c', ground: '#b58f68', snow: 0 },
  dusk: { sky: ['#3b3358', '#d88b6a'], far: '#7a5560', mid: '#5e4048', cap: '#4b5038', ground: '#5d4640', snow: 0 },
};
// sky + far mesas + near ground; cam = {x,y,z}
function canyonBack(ctx, t, cam, key = 'day', o = {}) {
  const P = CANYON[key];
  applyCam(ctx, cam, .05); const g = ctx.createLinearGradient(0, -300, 0, 760); g.addColorStop(0, P.sky[0]); g.addColorStop(1, P.sky[1]); ctx.fillStyle = g; ctx.fillRect(-4000, -3000, W + 8000, 6000);
  if (o.sun) { applyCam(ctx, cam, .07); const [sx, sy] = o.sun; const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 300); sg.addColorStop(0, 'rgba(255,240,200,.85)'); sg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = sg; ctx.fillRect(sx - 320, sy - 320, 640, 640); circle(ctx, sx, sy, 52); ctx.fillStyle = '#fff3d0'; ctx.fill(); }
  applyCam(ctx, cam, .1); if (!P.snow) for (const [x, y, s] of [[300, 160, 1], [1250, 110, .8], [1800, 230, .7]]) { const cx = x + t * 6; ctx.fillStyle = 'rgba(255,255,255,.75)'; ellipse(ctx, cx, y, 110 * s, 24 * s); ctx.fill(); ellipse(ctx, cx - 30 * s, y - 16 * s, 60 * s, 28 * s); ctx.fill(); }
  applyCam(ctx, cam, .22); mesaBand(ctx, o.farY ?? 620, 230, P.far, P.cap, 4, { capH: 8 });
  applyCam(ctx, cam, .45); mesaBand(ctx, o.midY ?? 740, 220, P.mid, P.cap, 9, { capH: 12, strata: true });
  if (o.ground !== false) { applyCam(ctx, cam, 1); ctx.fillStyle = P.ground; ctx.fillRect(-4000, o.gy ?? 870, W + 8000, 3000); ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(-4000, o.gy ?? 870, W + 8000, 10);
    if (o.trees !== false) for (const [x, s] of [[-200, 1.1], [120, .8], [1500, .9], [1880, 1.2], [2500, 1], [3100, .9]]) juniper(ctx, x, (o.gy ?? 870) + 8, s, '#56683f', P.snow); }
}
// cliff wall with strata and a mesa-top fringe; x0..x1, top y, bottom y
function cliffWall(ctx, x0, x1, top, bot, o = {}) {
  ctx.fillStyle = o.col || SAND; ctx.fillRect(x0, top, x1 - x0, bot - top);
  const R = rng(o.seed || 3); ctx.fillStyle = 'rgba(90,50,20,.10)'; for (let y = top + 40; y < bot; y += 34 + R() * 40) ctx.fillRect(x0, y, x1 - x0, 4 + R() * 6);
  ctx.fillStyle = 'rgba(60,30,10,.07)'; for (let i = 0; i < 14; i++) { const x = x0 + R() * (x1 - x0); ctx.fillRect(x, top, 6 + R() * 16, (bot - top) * (.3 + R() * .7)); }
  ctx.fillStyle = o.cap || '#7d8c57'; ctx.fillRect(x0, top - 14, x1 - x0, 18); if (o.snow) { ctx.fillStyle = '#f2f5f6'; ctx.fillRect(x0, top - 22, x1 - x0, 12); }
  if (o.trees !== false) for (let x = x0 + 60; x < x1; x += 170 + R() * 160) juniper(ctx, x, top - 10, .8 + R() * .4, '#56683f', o.snow ? 1 : 0);
}
// the cliff village in its alcove; (cx, cy) = centre of the alcove floor; s = scale
function cliffVillage(ctx, cx, cy, s, t, o = {}) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  // alcove hollow
  const g = ctx.createLinearGradient(0, -430, 0, 40); g.addColorStop(0, '#2c1d16'); g.addColorStop(1, ALC); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-760, 40); ctx.bezierCurveTo(-760, -330, -420, -440, 0, -440); ctx.bezierCurveTo(420, -440, 760, -330, 760, 40); ctx.closePath(); ctx.fill();
  // buildings: [x, w, h, layer]
  const B = o.B || [[-560, 120, 120, 0], [-430, 140, 190, 0], [-280, 120, 150, 0], [-140, 160, 210, 0], [40, 140, 170, 0], [190, 150, 220, 0], [350, 130, 160, 0], [480, 150, 130, 0],
    [-520, 150, 80, 1], [-360, 120, 110, 1], [-200, 110, 90, 1], [110, 130, 100, 1], [300, 140, 90, 1], [470, 120, 70, 1]];
  for (const [x, w, h, l] of B) { const y = l ? 20 : -10; ctx.fillStyle = l ? ROOM : ROOM2; ctx.fillRect(x, y - h, w, h); ctx.fillStyle = 'rgba(80,40,15,.10)'; for (let yy = y - h + 18; yy < y; yy += 22) ctx.fillRect(x, yy, w, 3);
    ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(x + w - 10, y - h, 10, h); ctx.fillStyle = '#7a5a3a'; for (let bx = x + 14; bx < x + w - 6; bx += 26) ctx.fillRect(bx, y - h - 6, 7, 10);
    // T door + small window
    const dx = x + w * .5; ctx.fillStyle = '#231510'; ctx.fillRect(dx - 13, y - h * .62, 26, h * .3); ctx.fillRect(dx - 22, y - h * .62, 44, h * .12); if (h > 140) ctx.fillRect(x + w * .25, y - h * .9, 14, 12); }
  // square tower (left) + round tower (right)
  ctx.fillStyle = ROOM2; ctx.fillRect(-300, -330, 96, 320); ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(-214, -330, 10, 320); ctx.fillStyle = '#231510'; ctx.fillRect(-268, -270, 30, 26); ctx.fillRect(-268, -170, 30, 26);
  ctx.fillStyle = ROOM; ctx.beginPath(); ctx.moveTo(250, -10); ctx.lineTo(250, -300); ctx.quadraticCurveTo(300, -318, 350, -300); ctx.lineTo(350, -10); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.10)'; ctx.fillRect(325, -305, 25, 295); ctx.fillStyle = '#231510'; ctx.fillRect(286, -230, 22, 20);
  // plaza ledge + kivas
  ctx.fillStyle = '#b38a60'; ctx.fillRect(-760, 20, 1520, 60); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-760, 20, 1520, 8);
  for (const kx of (o.kivas || [-120, 360])) { ellipse(ctx, kx, 48, 82, 20); ctx.fillStyle = '#3a2418'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#8f6a45'; ctx.stroke(); ladder(ctx, kx + 8, 52, 150, .9, -.08); }
  // ladders against the walls
  ladder(ctx, -380, 20, 200, 1, .18); ladder(ctx, 140, 20, 170, 1, -.15);
  // overhang shadow
  const sh = ctx.createLinearGradient(0, -440, 0, -200); sh.addColorStop(0, 'rgba(20,10,5,.55)'); sh.addColorStop(1, 'rgba(20,10,5,0)'); ctx.fillStyle = sh; ctx.beginPath(); ctx.moveTo(-760, 40); ctx.bezierCurveTo(-760, -330, -420, -440, 0, -440); ctx.bezierCurveTo(420, -440, 760, -330, 760, 40); ctx.closePath(); ctx.fill();
  if (o.light) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = o.light; ctx.fillRect(-800, -460, 1600, 560); ctx.restore(); }
  if (o.people) o.people(ctx);
  ctx.restore();
}
function ladder(ctx, x, y, h, s = 1, rot = 0, col = '#8a6038') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (const lx of [-18, 18]) line(ctx, lx, 0, lx * .9, -h - 16, 7, col); for (let k = 18; k < h; k += 26) line(ctx, -18, -k, 18, -k, 5, '#6d4a2a'); ctx.restore(); }
// a whole canyon wall with the village in it (wall from x0 to x1, top y)
function villageWall(ctx, t, o = {}) { const x0 = o.x0 ?? 1300, x1 = o.x1 ?? 4200, top = o.top ?? 160; cliffWall(ctx, x0, x1, top, 1600, { snow: o.snow, seed: 6 }); cliffVillage(ctx, o.vx ?? 2700, o.vy ?? 640, o.vs ?? .9, t, o); }
// black-on-white pottery
function pot(ctx, x, y, s, kind = 'jar', rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (kind === 'mug') { ctx.beginPath(); ctx.moveTo(-34, -90); ctx.lineTo(-38, 0); ctx.lineTo(38, 0); ctx.lineTo(34, -90); ctx.closePath(); fillStroke(ctx, '#efe8da', 5); ctx.beginPath(); ctx.arc(46, -46, 20, -1.4, 1.4); ctx.lineWidth = 9; ctx.strokeStyle = '#efe8da'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
  else if (kind === 'bowl') { ctx.beginPath(); ctx.moveTo(-70, -46); ctx.quadraticCurveTo(-66, 4, 0, 4); ctx.quadraticCurveTo(66, 4, 70, -46); ctx.closePath(); fillStroke(ctx, '#efe8da', 5); }
  else { ctx.beginPath(); ctx.moveTo(-26, -120); ctx.lineTo(-24, -104); ctx.bezierCurveTo(-80, -90, -80, 0, -30, 0); ctx.lineTo(30, 0); ctx.bezierCurveTo(80, 0, 80, -90, 24, -104); ctx.lineTo(26, -120); ctx.closePath(); fillStroke(ctx, '#efe8da', 5); }
  ctx.save(); ctx.clip(); ctx.fillStyle = '#1d1a1f'; const y0 = kind === 'jar' ? -80 : kind === 'mug' ? -70 : -40; ctx.fillRect(-90, y0 - 8, 180, 7); ctx.fillRect(-90, y0 + 30, 180, 7);
  ctx.beginPath(); for (let k = -5; k <= 5; k++) { ctx.lineTo(k * 16, y0 + (k % 2 ? 8 : 26)); } ctx.lineWidth = 6; ctx.strokeStyle = '#1d1a1f'; ctx.stroke(); ctx.restore(); ctx.restore(); }
function corn(ctx, x, y, s, rot = 0, husk = true) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (husk) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 50); ctx.quadraticCurveTo(sd * 46, 10, sd * 30, -50); ctx.quadraticCurveTo(sd * 14, 0, 0, 50); fillStroke(ctx, '#9fae5c', 4); }
  ellipse(ctx, 0, -10, 20, 56); fillStroke(ctx, '#f2c14a', 4); ctx.fillStyle = 'rgba(160,100,20,.35)'; for (let r = -50; r < 40; r += 11) for (const c of [-9, 0, 9]) { circle(ctx, c, r, 3); ctx.fill(); } ctx.restore(); }
function cradle(ctx, x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  rrect(ctx, -60, -230, 120, 260, 40); fillStroke(ctx, '#a8784a', 6); ctx.beginPath(); ctx.arc(0, -190, 74, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 10; ctx.strokeStyle = '#6d4a2a'; ctx.stroke();
  circle(ctx, 0, -168, 34); fillStroke(ctx, '#f6f2ea', 5); const bl = ((t * 10) % 33) < 1.2; if (bl) { line(ctx, -14, -170, -6, -170, 4); line(ctx, 6, -170, 14, -170, 4); } else { circle(ctx, -10, -170, 3.5); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 10, -170, 3.5); ctx.fill(); } ctx.beginPath(); ctx.arc(0, -158, 7, .2, Math.PI - .2); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, -50, -132, 100, 150, 24); fillStroke(ctx, '#d9c3a0', 5); ctx.fillStyle = '#8a5730'; for (let k = -110; k < 10; k += 24) { ctx.fillRect(-48, k, 96, 4); line(ctx, -44, k, 44, k + 18, 3, '#6d4a2a'); } ctx.restore(); }
function tooth(ctx, x, y, s, worn = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const top = -80 + worn * 46; ctx.beginPath(); ctx.moveTo(-46, top + 20); ctx.quadraticCurveTo(-48, top, -20, top); ctx.quadraticCurveTo(0, top + 8, 20, top); ctx.quadraticCurveTo(48, top, 46, top + 20); ctx.lineTo(40, 40); ctx.quadraticCurveTo(30, 90, 16, 70); ctx.lineTo(4, 30); ctx.lineTo(-4, 30); ctx.lineTo(-16, 70); ctx.quadraticCurveTo(-30, 90, -40, 40); ctx.closePath(); fillStroke(ctx, '#f7f3ea', 5); if (worn > .4) line(ctx, -10, top + 6, 6, top + 34, 3, '#b08a6a'); ctx.restore(); }
// a horse + rider facing right (x, y = ground)
function horse(ctx, t, x, y, s, col = '#7a4a2a', ph = 0, still = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const dk = mix(col, '#000000', .25), g = still ? 0 : Math.sin(t * 6 + ph);
  for (const [lx, p, far] of [[-80, 1, 1], [70, -1, 1], [-60, -1, 0], [90, 1, 0]]) { ctx.save(); ctx.translate(lx, -128); ctx.rotate(g * .32 * p); line(ctx, 0, 0, 0, 120, 17, far ? dk : col); line(ctx, 0, 0, 0, 120, 0); rrect(ctx, -11, 112, 22, 14, 4); ctx.fillStyle = '#2a1c14'; ctx.fill(); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-118, -150); ctx.quadraticCurveTo(-170, -120, -150, -40 + g * 6); ctx.lineWidth = 16; ctx.strokeStyle = '#3a2414'; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, 0, -150, 128, 50); fillStroke(ctx, col, 5);
  ctx.save(); ctx.translate(96, -170); ctx.rotate(-.75 + g * .04); rrect(ctx, -26, -120, 56, 140, 26); fillStroke(ctx, col, 5); ctx.restore();
  ctx.save(); ctx.translate(178, -262 + g * 3); ctx.rotate(.55); ellipse(ctx, 0, 0, 58, 26); fillStroke(ctx, col, 5); circle(ctx, -14, -8, 5); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 44, 6, 3); ctx.fill(); ctx.restore();
  path(ctx, [[140, -286], [150, -322], [164, -290]]); fillStroke(ctx, col, 4);
  ctx.beginPath(); ctx.moveTo(150, -284); ctx.quadraticCurveTo(100, -250, 70, -180); ctx.lineWidth = 16; ctx.strokeStyle = '#3a2414'; ctx.stroke();
  rrect(ctx, -46, -206, 92, 22, 8); fillStroke(ctx, '#8a3b2c', 4); ctx.restore(); }
function rider(ctx, t, x, y, s, B, o = {}) { const ph = o.ph || 0, still = o.still; horse(ctx, t, x, y, s, o.horse || '#7a4a2a', ph, still);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const b = still ? 0 : Math.abs(Math.sin(t * 6 + ph)) * 5;
  drawStick(ctx, Object.assign({}, B, { x: -10, y: -122 - b, s: 240, shadow: false, legs: { L: [1.0, -1.25], R: [.95, -1.2] }, arms: o.arms || { L: [.75, -.9], R: [.95, -1.05] }, face: Object.assign({ mouth: 'flat', look: [.8, 0], blink: ((t * 10 + ph * 7) % 37) < 1.2 ? 1 : 0 }, o.face || {}) })); ctx.restore(); }
function cowTrack(ctx, x0, x1, y) { ctx.fillStyle = 'rgba(80,90,100,.28)'; for (let x = x0; x < x1; x += 46) { ellipse(ctx, x, y + (x % 92 ? 0 : 10), 7, 4); ctx.fill(); ellipse(ctx, x + 10, y + (x % 92 ? 0 : 10), 7, 4); ctx.fill(); } }
function thought(ctx, x, y, t, at, inner) { if (t < at) return; const u = pop(t, at); ctx.save(); ui(ctx); ctx.translate(x, y); ctx.scale(u, u); for (const [dx, dy, r] of [[-70, 120, 12], [-40, 90, 18]]) { circle(ctx, dx, dy, r); fillStroke(ctx, '#fff', 5); } ctx.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; ctx.arc(Math.cos(a) * 110, Math.sin(a) * 62, 38, a - 1.2, a + 1.2); } ctx.closePath(); fillStroke(ctx, '#fff', 5); inner(ctx); ctx.restore(); }
