// ---------- Epoch 03 · Korea props (x,y = bottom centre unless noted) ----------
Object.assign(window.HATS, {
  officer(ctx, hx, hy, hr, lw, o) { const c = o.hatCol || '#7d7a4c'; ctx.beginPath(); ctx.ellipse(hx, hy - hr * 1.0, hr * 1.12, hr * .42, 0, 0, TAU); fillStroke(ctx, c, lw); rrect(ctx, hx - hr * .86, hy - hr * .95, hr * 1.72, hr * .36, .02); fillStroke(ctx, '#5f5c38', lw); ctx.beginPath(); ctx.moveTo(hx - hr * .8, hy - hr * .6); ctx.quadraticCurveTo(hx, hy - hr * .3, hx + hr * .8, hy - hr * .6); ctx.closePath(); fillStroke(ctx, '#2b2a22', lw); circle(ctx, hx, hy - hr * .95, hr * .13); fillStroke(ctx, '#e8c04a', lw * .7); },
  trucker(ctx, hx, hy, hr, lw, o) { ctx.beginPath(); ctx.arc(hx, hy - hr * .25, hr * .95, Math.PI, 0); ctx.closePath(); fillStroke(ctx, o.hatCol || '#2f63c9', lw); rrect(ctx, hx + hr * .1, hy - hr * .38, hr * 1.25, hr * .18, .02); fillStroke(ctx, o.hatCol || '#2f63c9', lw); },
});
function drawBulb(ctx, x, y, s, on, name, t, o = {}) { // hanging bulb; on 0..1; x,y = centre of the glass
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.3 + x) * .025); ctx.scale(s, s);
  line(ctx, 0, -900, 0, -190, 8, '#15131c');
  if (on > .02) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 480); g.addColorStop(0, `rgba(255,214,110,${.75 * on})`); g.addColorStop(.35, `rgba(255,180,60,${.26 * on})`); g.addColorStop(1, 'rgba(255,160,40,0)'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 1000, 1000); ctx.restore(); }
  const glass = () => { ctx.beginPath(); ctx.moveTo(-44, -120); ctx.bezierCurveTo(-50, -70, -125, -50, -125, 25); ctx.arc(0, 25, 125, Math.PI, 0, true); ctx.bezierCurveTo(125, -50, 50, -70, 44, -120); ctx.closePath(); };
  glass(); fillStroke(ctx, mix('#4a4f63', '#ffe27a', on), 8); ctx.save(); glass(); ctx.clip(); if (on > .3) { circle(ctx, 0, 30, 70); ctx.fillStyle = `rgba(255,250,215,${on * .8})`; ctx.fill(); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(-26, -118); ctx.lineTo(-34, 0); for (let i = 0; i < 6; i++) ctx.lineTo(-34 + (i + .5) * 13, i % 2 ? 0 : 32); ctx.lineTo(34, 0); ctx.lineTo(26, -118); ctx.lineWidth = 6; ctx.strokeStyle = mix('#23222d', '#e07a12', on); ctx.stroke();
  ellipse(ctx, -62, -18, 14, 30, .5); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
  rrect(ctx, -50, -192, 100, 78, 12); fillStroke(ctx, '#8f95a3', 8); for (let i = 0; i < 3; i++) line(ctx, -48, -174 + i * 22, 48, -168 + i * 22, 5, '#4b4f5c');
  if (name) { rrect(ctx, -125, 190, 250, 72, 18); fillStroke(ctx, o.col || '#1f3a6e', 6); text(ctx, name, 0, 229, 44, '#fff', INK, 0, 'Poppins', 700); }
  ctx.restore();
}
function lightRoom(ctx, t, n, s) { studio(ctx, '#2b2f4a', '#0d0f1c'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [x, a, c] of [[580, n, '255,190,80'], [1340, s, '255,190,80']]) { const g = ctx.createRadialGradient(x, 500, 50, x, 500, 900); g.addColorStop(0, `rgba(${c},${.22 * a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore(); }
function drawFactory(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [cx, h, sd] of [[-120, 330, 1], [-50, 390, 5]]) { for (let k = 0; k < 4; k++) { const q = (t * .22 + k / 4 + sd * .1) % 1; puff(ctx, cx + q * 130, -h - 20 - q * 190, 24 + q * 52, t, '#c9ccd2', sd + k, .85 * (1 - q)); } path(ctx, [[cx - 28, 0], [cx - 20, -h], [cx + 20, -h], [cx + 28, 0]]); fillStroke(ctx, '#a85a44', 6); ctx.fillStyle = '#e9dfd0'; ctx.fillRect(cx - 21, -h + 24, 42, 22); }
  const roof = [[-170, 0], [-170, -170]]; for (let i = 0; i < 4; i++) roof.push([-170 + i * 95, -235], [-170 + (i + 1) * 95, -170]); roof.push([210, 0]); path(ctx, roof); fillStroke(ctx, o.col || '#8d97a8', 6);
  for (let i = 0; i < 5; i++) { rrect(ctx, -145 + i * 70, -130, 44, 46, 5); fillStroke(ctx, '#ffd978', 5); } rrect(ctx, -20, -62, 80, 62, 5); fillStroke(ctx, '#4d4a58', 5); ctx.restore();
}
function drawDam(ctx, x, y, s, t) { // concrete dam with three spillways + pylons
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  path(ctx, [[-290, 0], [-250, -290], [250, -290], [290, 0]]); fillStroke(ctx, '#c3c8cf', 6); rrect(ctx, -270, -320, 540, 40, 6); fillStroke(ctx, '#dfe3e8', 6);
  for (const g of [-150, 0, 150]) { path(ctx, [[g - 40, -270], [g + 40, -270], [g + 52, 0], [g - 52, 0]]); fillStroke(ctx, '#78c4ee', 5); for (let k = 0; k < 4; k++) { const q = (t * 1.3 + k / 4 + g * .37 + 100) % 1; line(ctx, g - 24 + k * 16, -265 + q * 220, g - 24 + k * 16, -225 + q * 220, 6, 'rgba(255,255,255,.85)'); } puff(ctx, g, -8, 46, t, '#fff', 4 + g, .9); }
  ctx.restore();
}
function drawPylon(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const a of [[-50, 0, -14, -300], [50, 0, 14, -300], [-80, -230, 80, -230], [-60, -275, 60, -275], [-40, -80, 30, -160], [40, -80, -30, -160], [-14, -300, 14, -300]]) line(ctx, ...a, 8, '#4a4f5f'); ctx.restore(); }
function drawCow(ctx, x, y, s, t, o = {}) { // Korean brown cow (hanwoo), facing right
  ctx.save(); ctx.translate(x, y + Math.abs(Math.sin(t * 5 + x)) * -(o.bob ?? 3)); ctx.scale(s * (o.flip || 1), s); const c = '#c27a3e', d = '#a5622c';
  if (!o.noLegs) for (const lx of [-70, -42, 34, 62]) { rrect(ctx, lx - 9, -62, 18, 62, 6); fillStroke(ctx, d, 5); }
  rrect(ctx, -92, -142, 186, 94, 42); fillStroke(ctx, c, 6); ctx.beginPath(); ctx.moveTo(-90, -118); ctx.quadraticCurveTo(-122, -90, -108 + Math.sin(t * 4) * 8, -50); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.save(); ctx.translate(104, -150); ctx.rotate(Math.sin(t * 2.2 + x) * .07); for (const k of [-1, 1]) { ellipse(ctx, k * 45, -18, 22, 11, k * .3); fillStroke(ctx, d, 5); ctx.beginPath(); ctx.moveTo(k * 22, -34); ctx.quadraticCurveTo(k * 36, -52, k * 24, -66); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#f2e6cc'; ctx.stroke(); }
  rrect(ctx, -36, -42, 72, 82, 28); fillStroke(ctx, c, 6); rrect(ctx, -32, 10, 64, 40, 20); fillStroke(ctx, '#f1c9a5', 5); circle(ctx, -12, 28, 4); circle(ctx, 12, 28, 4); ctx.fillStyle = INK; ctx.fill();
  for (const k of [-16, 16]) { circle(ctx, k, -8, 9.5); fillStroke(ctx, '#fff', 3.5); circle(ctx, k + 2, -7, 4.5); ctx.fillStyle = INK; ctx.fill(); } ctx.restore(); ctx.restore();
}
function drawCowTruck(ctx, x, y, s, t, seed = 0) { // drives right
  ctx.save(); ctx.translate(x, y + Math.sin(t * 15 + seed) * 2.2); ctx.scale(s, s);
  for (let i = 0; i < 3; i++) drawCow(ctx, -250 + i * 118, -92, .78, t + i + seed, { noLegs: true, bob: 4 });
  for (let r = 0; r < 2; r++) { rrect(ctx, -375, -168 + r * 42, 420, 20, 4); fillStroke(ctx, '#f3f3ef', 5); } for (let i = 0; i < 6; i++) { rrect(ctx, -375 + i * 80, -182, 18, 110, 4); fillStroke(ctx, '#e0e2e4', 5); }
  rrect(ctx, -385, -84, 560, 34, 6); fillStroke(ctx, '#5b6170', 6);
  ctx.beginPath(); ctx.moveTo(62, -72); ctx.lineTo(62, -248); ctx.lineTo(150, -248); ctx.quadraticCurveTo(178, -246, 188, -168); ctx.lineTo(212, -150); ctx.lineTo(212, -56); ctx.lineTo(62, -56); ctx.closePath(); fillStroke(ctx, '#fafaf7', 7);
  path(ctx, [[84, -228], [148, -228], [166, -162], [84, -162]]); fillStroke(ctx, '#9fd4ee', 5); circle(ctx, 120, -186, 17); fillStroke(ctx, HEAD, 4); ctx.fillStyle = '#2f9e5f'; ctx.fillRect(66, -132, 142, 13); circle(ctx, 203, -100, 10); fillStroke(ctx, '#ffe28a', 4);
  for (const wx of [-300, -215, 135]) { circle(ctx, wx, -40, 42); fillStroke(ctx, '#2c2b33', 6); circle(ctx, wx, -40, 19); fillStroke(ctx, '#c4c8cf', 5); const a = t * 8; line(ctx, wx - Math.cos(a) * 17, -40 - Math.sin(a) * 17, wx + Math.cos(a) * 17, -40 + Math.sin(a) * 17, 4); }
  ctx.restore();
}
function drawWig(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2) * .03); ctx.scale(s, s); rrect(ctx, -70, -22, 140, 22, 8); fillStroke(ctx, '#7a4d2c', 6); rrect(ctx, -11, -90, 22, 74, 4); fillStroke(ctx, '#96633a', 6);
  ellipse(ctx, 0, -180, 74, 92); fillStroke(ctx, '#f0dfc6', 6);
  ctx.beginPath(); ctx.moveTo(-64, -150); ctx.bezierCurveTo(-110, -60, -155, -80, -140, -20); ctx.bezierCurveTo(-190, -90, -160, -260, -70, -292); ctx.bezierCurveTo(-20, -318, 60, -316, 92, -270); ctx.bezierCurveTo(165, -230, 178, -90, 138, -22); ctx.bezierCurveTo(150, -80, 108, -70, 66, -150); ctx.bezierCurveTo(60, -215, 30, -235, -10, -240); ctx.bezierCurveTo(-30, -215, -62, -205, -64, -150); ctx.closePath(); fillStroke(ctx, '#3a2420', 7);
  for (const [a, b, c, d] of [[-110, -210, -125, -80], [-80, -250, -100, -140], [108, -210, 130, -85], [84, -240, 100, -130], [20, -292, 70, -230]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2 + (c < 0 ? -18 : 18), (b + d) / 2, c, d); ctx.lineWidth = 6; ctx.strokeStyle = '#7c5245'; ctx.stroke(); }
  ctx.restore();
}
function drawGhostShip(ctx, x, y, s, t) { // a tanker that is only a blueprint
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.4) * 6); ctx.rotate(Math.sin(t * 1.7) * .018); ctx.scale(s, s); ctx.setLineDash([22, 14]); ctx.lineDashOffset = -t * 40;
  const P = (p, f) => { path(ctx, p); ctx.fillStyle = f; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke(); };
  P([[-250, -110], [270, -110], [215, 0], [-215, 0]], 'rgba(255,255,255,.16)'); P([[-215, -110], [-215, -235], [-110, -235], [-110, -110]], 'rgba(255,255,255,.16)'); P([[-185, -235], [-185, -290], [-145, -290], [-145, -235]], 'rgba(255,255,255,.16)');
  ctx.setLineDash([]); for (let i = 0; i < 4; i++) { circle(ctx, -50 + i * 78, -128, 17); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke(); } ctx.restore();
}
function drawRing(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.8) * .06); ctx.scale(s, s); for (const [w, c] of [[44, INK], [30, '#f2c230'], [9, '#fff0b0']]) { ctx.beginPath(); ctx.ellipse(0, -110, 94, 102, 0, 0, TAU); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.stroke(); } ctx.restore(); sparkle(ctx, x + 66 * s, y - 190 * s, (22 + Math.sin(t * 7) * 8) * s); sparkle(ctx, x - 92 * s, y - 60 * s, (14 + Math.cos(t * 6) * 6) * s); }
function drawGate(ctx, x, y, s, up) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const gx of [-190, 190]) { rrect(ctx, gx - 26, -420, 52, 420, 6); fillStroke(ctx, '#8b8f98', 7); } rrect(ctx, -250, -470, 500, 62, 8); fillStroke(ctx, '#5f6572', 7); ctx.restore(); }
function drawFence(ctx, x0, x1, y, h) { for (let x = x0; x <= x1; x += 90) line(ctx, x, y, x, y - h, 9, '#4a4d55'); for (const k of [.3, .6, .92]) line(ctx, x0, y - h * k, x1, y - h * k, 4, '#6e727c'); ctx.beginPath(); for (let x = x0; x < x1; x += 4) ctx.lineTo(x, y - h * 1.02 + Math.sin(x * .16) * 13); ctx.lineWidth = 4; ctx.strokeStyle = '#8c909a'; ctx.stroke(); }
function ricebowl(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, -34, 46, 26); fillStroke(ctx, '#fff', 5); ctx.beginPath(); ctx.arc(0, -32, 52, 0, Math.PI); ctx.closePath(); fillStroke(ctx, '#d9e4ea', 5); for (let i = 0; i < 2; i++) { const q = (t * .6 + i * .5) % 1; ctx.beginPath(); ctx.moveTo(-14 + i * 28, -66 - q * 40); ctx.quadraticCurveTo(-28 + i * 28, -84 - q * 40, -14 + i * 28, -102 - q * 40); ctx.lineWidth = 5; ctx.strokeStyle = `rgba(255,255,255,${.8 * (1 - q)})`; ctx.stroke(); } ctx.restore(); }
function bubble(ctx, str, x, y, t, at, out, o = {}) { if (t < at || t > out) return; const k = backOut(clamp((t - at) / .3)); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); rrect(ctx, -105, -62, 210, 104, 40); fillStroke(ctx, '#fff', 6); path(ctx, [[-20, 39], [22, 39], [(o.tip || 0) , 78]], false); fillStroke(ctx, '#fff', 6); ctx.fillStyle = '#fff'; ctx.fillRect(-18, 28, 38, 12); text(ctx, str, 0, -8, 52, INK, INK, 0, '"Apple SD Gothic Neo"', 800); ctx.restore(); }
function coinStack(ctx, x, y, n, shown, o = {}) { const h = o.h || 17; for (let i = 0; i < Math.min(n, Math.floor(shown)); i++) { const yy = y - i * h; ctx.beginPath(); ctx.ellipse(x, yy, 92, 22, 0, 0, Math.PI); ctx.lineTo(x - 92, yy - h); ctx.ellipse(x, yy - h, 92, 22, 0, Math.PI, 0, true); ctx.closePath(); fillStroke(ctx, '#d99f1f', 4); ellipse(ctx, x, yy - h, 92, 22); fillStroke(ctx, '#f7cd4b', 4); } }
