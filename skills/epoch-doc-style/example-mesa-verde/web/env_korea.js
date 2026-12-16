// ---------- Epoch · Rome world for the stick-figure engine (16:9, 1920x1080) ----------
// Same look as the engine: bright fills, ink outlines (INK), cel shading, contact shadows.
function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function mix(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; }
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });

function applyCam(ctx, cam, depth = 1) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const z = 1 + (cam.z - 1) * depth;
  ctx.translate(W / 2, H / 2); ctx.rotate((cam.r || 0) * depth); ctx.scale(z, z);
  ctx.translate(-(W / 2 + (cam.x - W / 2) * depth), -(H / 2 + (cam.y - H / 2) * depth));
}
function drawSky(ctx, top = '#3ea6ee', bot = '#c9ecfb', y0 = -300, y1 = 800) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(-3000, y0 - 2000, W + 6000, y1 - y0 + 4000);
}
function drawSun(ctx, x, y, r, t, power = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, r * .2, x, y, r * 4.5);
  g.addColorStop(0, `rgba(255,250,210,${.9 * power})`); g.addColorStop(.25, `rgba(255,230,150,${.35 * power})`); g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
  ctx.translate(x, y); ctx.rotate(t * .15);
  for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(-r * .18, r * 1.2); ctx.lineTo(r * .18, r * 1.2); ctx.lineTo(0, r * (2.6 + (i % 2) * .8)); ctx.closePath(); ctx.fillStyle = `rgba(255,240,170,${.22 * power})`; ctx.fill(); }
  ctx.restore();
  circle(ctx, x, y, r); ctx.fillStyle = '#fffbe6'; ctx.fill(); circle(ctx, x, y, r * .82); ctx.fillStyle = '#fff6c4'; ctx.fill();
}
// rolling Italian hills (a far and a near band) + ground
function drawHills(ctx, base, col = '#7cc56a', dark = '#4f9a4b', seed = 1, amp = 120) {
  const R = rng(seed); const pts = []; for (let x = -1200; x <= W + 1200; x += 160) pts.push([x, base - amp * (.4 + R() * .8)]);
  ctx.beginPath(); ctx.moveTo(-1200, base + 1600); pts.forEach(([x, y], i) => { if (!i) ctx.lineTo(x, y); else { const [px, py] = pts[i - 1]; ctx.quadraticCurveTo(px + 80, py - 30, (px + x) / 2 + 40, (py + y) / 2); } });
  ctx.lineTo(W + 1200, base + 1600); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = dark; ctx.stroke();
}
function cypress(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, -90, 24, 95); fillStroke(ctx, '#2f7a45', 5); line(ctx, 0, 0, 0, -10, 8, '#5a3a24'); ctx.restore(); }
function outdoor(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .06); drawSky(ctx, o.skyTop || '#3ea6ee', o.skyBot || '#d7f0fb');
  if (o.sun !== false) { applyCam(ctx, cam, .08); drawSun(ctx, o.sunX || 1560, o.sunY || 170, 70, t, o.sunPow || .9); }
  applyCam(ctx, cam, .12); drawCloud(ctx, 260 + t * 7, 190, 110, 1); drawCloud(ctx, 1100 + t * 5, 120, 80, 2); drawCloud(ctx, 1750 + t * 6, 280, 70, 3, .9);
  applyCam(ctx, cam, .3); drawHills(ctx, o.far || 640, o.farCol || '#a6d68a', '#79b26a', 3, 90);
  applyCam(ctx, cam, .55); drawHills(ctx, o.near || 760, o.nearCol || '#7cc56a', '#4f9a4b', 7, 70);
  if (o.trees !== false) [[120, 770, .9], [430, 750, .7], [1520, 760, .8], [1820, 775, 1]].forEach(([x, y, s]) => cypress(ctx, x, y, s));
  applyCam(ctx, cam, 1);
  ctx.fillStyle = o.ground || '#8cc96c'; ctx.fillRect(-2000, o.gy || 860, W + 4000, 2000);
  ctx.fillStyle = 'rgba(40,80,30,.12)'; ctx.fillRect(-2000, o.gy || 860, W + 4000, 14);
  line(ctx, -2000, o.gy || 860, W + 4000, o.gy || 860, 5, '#4f9a4b');
}
function darkness(ctx, a, col = '#050407') { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function flat(ctx, top, bot) { ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H * .45, 100, W / 2, H / 2, 1200); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function rays(ctx, t, col = 'rgba(255,255,255,.08)') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(t * .08); for (let i = 0; i < 18; i++) { ctx.rotate(TAU / 18); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1500); ctx.lineTo(90, -1500); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } ctx.restore(); }

// ---------- Roman hats for drawStick (o.hat) ----------
window.HATS = {
  laurel(ctx, hx, hy, hr, lw) { for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + sd * (.55 + i * .28); const x = hx + Math.cos(a) * hr * .98, y = hy + Math.sin(a) * hr * .98; ellipse(ctx, x, y, .042, .02, a + sd * .9); fillStroke(ctx, '#5fae46', lw * .7); } },
  legion(ctx, hx, hy, hr, lw) {
    ctx.beginPath(); ctx.arc(hx, hy, hr * 1.04, Math.PI * 1.02, -Math.PI * .02); ctx.lineTo(hx + hr * 1.1, hy + hr * .05); ctx.lineTo(hx + hr * .78, hy + hr * .05); ctx.lineTo(hx + hr * .78, hy - hr * .22); ctx.lineTo(hx - hr * .78, hy - hr * .22); ctx.lineTo(hx - hr * .78, hy + hr * .05); ctx.lineTo(hx - hr * 1.1, hy + hr * .05); ctx.closePath(); fillStroke(ctx, '#c9ced6', lw);
    ctx.beginPath(); ctx.moveTo(hx - hr * .55, hy - hr * 1.0); ctx.quadraticCurveTo(hx, hy - hr * 1.75, hx + hr * .7, hy - hr * 1.0); ctx.quadraticCurveTo(hx, hy - hr * 1.3, hx - hr * .55, hy - hr * 1.0); fillStroke(ctx, '#d8352c', lw);
  },
  tophat(ctx, hx, hy, hr, lw) { rrect(ctx, hx - hr * 1.25, hy - hr * .95, hr * 2.5, hr * .22, .02); fillStroke(ctx, '#1f2336', lw); rrect(ctx, hx - hr * .75, hy - hr * 2.0, hr * 1.5, hr * 1.1, .02); fillStroke(ctx, '#1f2336', lw); ctx.fillStyle = '#c9a227'; ctx.fillRect(hx - hr * .75, hy - hr * 1.2, hr * 1.5, hr * .2); },
  crown(ctx, hx, hy, hr, lw) { path(ctx, [[hx - hr * .8, hy - hr * .8], [hx - hr * .8, hy - hr * 1.4], [hx - hr * .4, hy - hr * 1.05], [hx, hy - hr * 1.55], [hx + hr * .4, hy - hr * 1.05], [hx + hr * .8, hy - hr * 1.4], [hx + hr * .8, hy - hr * .8]]); fillStroke(ctx, '#f2c230', lw); },
  hood(ctx, hx, hy, hr, lw) { ctx.beginPath(); ctx.arc(hx, hy, hr * 1.12, Math.PI * .92, Math.PI * 2.08); ctx.quadraticCurveTo(hx + hr * .6, hy - hr * .5, hx, hy - hr * .55); ctx.quadraticCurveTo(hx - hr * .6, hy - hr * .5, hx - hr * 1.1, hy + hr * .3); fillStroke(ctx, '#8a6a46', lw); },
};
// cast
const TOGA = ['#f4efe2', '#f4efe2'];
const ROMULUS = { cols: ['#c8372d', '#c8372d'], belt: true }, REMUS = { cols: ['#2f63c9', '#2f63c9'], belt: true };
const LEGION = { cols: ['#c8372d', '#c8372d'], hat: 'legion' };
const SENATOR = { cols: TOGA, vest: '#7a2f8f', belt: false, hat: 'laurel' };
const SHEP = { cols: ['#a9845a', '#a9845a'], hat: 'hood', belt: false };
const TRAVELER = { cols: ['#1f3a6e', '#1f3a6e'], vest: '#c9a227', hat: 'tophat', belt: false };
// small props a hand can hold: prop(ctx,k,hand,ang,side)
const holdShield = (ctx, k, h, a, side) => { if (k !== 'L') return; ctx.save(); ctx.translate(h[0], h[1]); rrect(ctx, -.07, -.12, .14, .24, .03); fillStroke(ctx, '#c8372d', .012); circle(ctx, 0, 0, .025); fillStroke(ctx, '#f2c230', .01); ctx.restore(); };
const holdSpear = (ctx, k, h, a, side) => { if (k !== 'R') return; line(ctx, h[0], h[1] + .25, h[0], h[1] - .45, .014, '#6b4426'); path(ctx, [[h[0] - .03, h[1] - .45], [h[0], h[1] - .55], [h[0] + .03, h[1] - .45]]); fillStroke(ctx, '#d6dbe2', .01); };
const holdWatch = (ctx, k, h) => { if (k !== 'R') return; circle(ctx, h[0] + .03, h[1] - .04, .055); fillStroke(ctx, '#f2c230', .012); circle(ctx, h[0] + .03, h[1] - .04, .04); ctx.fillStyle = '#fffbe6'; ctx.fill(); line(ctx, h[0] + .03, h[1] - .04, h[0] + .03, h[1] - .07, .008); };
const legionProps = (ctx, k, h, a, s) => { holdShield(ctx, k, h, a, s); holdSpear(ctx, k, h, a, s); };

// ---------- buildings & props (x,y = bottom centre, s = scale; designed ~300 px tall at s=1) ----------
function drawHut(ctx, x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -90, -110, 180, 110, 26); fillStroke(ctx, '#b88a5a', 6);
  ctx.save(); rrect(ctx, -90, -110, 180, 110, 26); ctx.clip(); ctx.fillStyle = 'rgba(60,30,10,.18)'; ctx.fillRect(20, -120, 100, 130); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-115, -95); ctx.quadraticCurveTo(0, -260, 115, -95); ctx.closePath(); fillStroke(ctx, '#d9b25c', 6);
  for (let i = -3; i <= 3; i++) line(ctx, i * 26, -110, i * 18, -200 + Math.abs(i) * 18, 3, '#a8873a');
  rrect(ctx, -24, -70, 48, 70, 8); fillStroke(ctx, '#4a2c1a', 5);
  for (let k = 0; k < 2; k++) { const q = (t * .35 + k / 2) % 1; puff(ctx, 30 + Math.sin(q * 5) * 10, -230 - q * 140, 14 + q * 22, t, '#eeeeea', 9 + k, .7 * (1 - q)); }
  ctx.restore();
}
function drawColosseum(ctx, x, y, s, crack = 0, crowd = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const body = () => { ctx.beginPath(); ctx.moveTo(-460, 0); ctx.lineTo(-460, -330); ctx.quadraticCurveTo(0, -400, 460, -330); ctx.lineTo(460, 0); ctx.closePath(); };
  body(); fillStroke(ctx, mix('#ecdcb8', '#a8a29a', crack), 7);
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = 'rgba(80,50,20,.16)'; ctx.fillRect(150, -420, 400, 430);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { const ax = -420 + i * 76, ay = -25 - r * 105; if (crack > .3 && (i * 7 + r * 5) % 4 === 0) continue; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, ay - 50); ctx.arc(ax + 24, ay - 50, 24, Math.PI, 0); ctx.lineTo(ax + 48, ay); ctx.closePath(); fillStroke(ctx, '#5b3d27', 4); }
  if (crack > 0) { const cut = crack * 1; ctx.fillStyle = mix('#9fd3f2', '#c9c9cf', .3); ctx.beginPath(); ctx.moveTo(120, -420); ctx.lineTo(180 - 60 * cut, -330 + 140 * cut); ctx.lineTo(300, -260 + 60 * cut); ctx.lineTo(340, -330 + 200 * cut); ctx.lineTo(470, -150 * cut - 200); ctx.lineTo(470, -420); ctx.closePath(); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
  for (let i = 0; i < 15; i++) { if (!crowd) break; const bx = -400 + i * 57, bob = Math.abs(Math.sin(t * 9 + i * 1.7)) * 18 * crowd; const by = -392 - bob + (i % 2) * 8;
    rrect(ctx, bx - 16, by + 10, 32, 40, 10); fillStroke(ctx, ['#e0392f', '#2f63c9', '#f2b52a', '#3fa35b', '#7a4bc4'][i % 5], 4);
    line(ctx, bx - 14, by + 18, bx - 26, by - 10 - 10 * crowd, 6); line(ctx, bx + 14, by + 18, bx + 26, by - 10 - 10 * crowd, 6);
    circle(ctx, bx, by, 18); fillStroke(ctx, HEAD, 4); circle(ctx, bx - 6, by - 2, 2.5); circle(ctx, bx + 6, by - 2, 2.5); ctx.fillStyle = INK; ctx.fill(); }
  ctx.restore();
}
function drawInsula(ctx, x, y, s, col = '#e2a463') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -110, -380, 220, 380, 6); fillStroke(ctx, col, 6);
  ctx.save(); rrect(ctx, -110, -380, 220, 380, 6); ctx.clip(); ctx.fillStyle = 'rgba(80,30,10,.16)'; ctx.fillRect(40, -390, 90, 400); ctx.restore();
  for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) { rrect(ctx, -80 + i * 62, -350 + r * 78, 36, 44, 5); fillStroke(ctx, '#5b3b2b', 4); }
  path(ctx, [[-125, -380], [0, -440], [125, -380]]); fillStroke(ctx, '#c4512e', 6);
  ctx.restore();
}
function drawAqueduct(ctx, x, y, s, t = 0, flow = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 5; i++) { const ax = -500 + i * 200; ctx.beginPath(); ctx.moveTo(ax, 0); ctx.lineTo(ax, -260); ctx.lineTo(ax + 200, -260); ctx.lineTo(ax + 200, 0); ctx.lineTo(ax + 170, 0); ctx.lineTo(ax + 170, -150); ctx.arc(ax + 100, -150, 70, 0, Math.PI, true); ctx.lineTo(ax + 30, 0); ctx.closePath(); fillStroke(ctx, '#e1cfa6', 6); }
  rrect(ctx, -520, -300, 1040, 44, 6); fillStroke(ctx, '#ecdcb8', 6);
  ctx.save(); ctx.beginPath(); ctx.rect(-520, -300, 1040 * flow, 20); ctx.clip(); ctx.fillStyle = '#5ab8f0'; ctx.fillRect(-520, -298, 1040, 14);
  ctx.strokeStyle = '#d8f2ff'; ctx.lineWidth = 4; ctx.setLineDash([40, 50]); ctx.lineDashOffset = -t * 160; ctx.beginPath(); ctx.moveTo(-520, -291); ctx.lineTo(520, -291); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  ctx.restore();
}
function drawRoad(ctx, x0, x1, y, built = 1) {
  const xe = lerp(x0, x1, built); rrect(ctx, x0, y - 30, xe - x0, 60, 10); fillStroke(ctx, '#b9b2a6', 5);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y - 30, xe - x0, 60); ctx.clip(); for (let x = x0; x < xe; x += 46) for (let r = 0; r < 2; r++) { rrect(ctx, x + (r % 2) * 23, y - 26 + r * 28, 42, 24, 6); fillStroke(ctx, '#d3ccbf', 3); } ctx.restore();
}
function drawTablet(ctx, x, y, s, rot = 0, txt = 'XII') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -70, -100, 140, 200, 14); fillStroke(ctx, '#c9965a', 6);
  for (let i = 0; i < 5; i++) line(ctx, -45, -50 + i * 26, 45, -50 + i * 26, 5, '#8a5f2c');
  text(ctx, txt, 0, -78, 28, '#4a2c1a', INK, 0, 'Lora', 700); ctx.restore();
}
function drawElephant(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s);
  const w = Math.sin(t * 5) * 8;
  for (const [lx, ph] of [[-90, 0], [-40, 1], [50, 1], [100, 0]]) { rrect(ctx, lx - 22, -95, 44, 95 + (ph ? w : -w) * .4, 14); fillStroke(ctx, '#8e8f9c', 6); }
  ellipse(ctx, 0, -150, 150, 85); fillStroke(ctx, '#a3a4b2', 6);
  ctx.save(); ellipse(ctx, 0, -150, 150, 85); ctx.clip(); ctx.fillStyle = 'rgba(40,20,60,.14)'; ctx.fillRect(-160, -150, 320, 100); ctx.restore();
  circle(ctx, 150, -185, 70); fillStroke(ctx, '#a3a4b2', 6);
  ellipse(ctx, 110, -185, 40, 55); fillStroke(ctx, '#9192a1', 5);
  ctx.beginPath(); ctx.moveTo(200, -160); ctx.quadraticCurveTo(250 + w, -80, 215 + w, -20); ctx.lineWidth = 30; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = '#a3a4b2'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(205, -150); ctx.quadraticCurveTo(245, -140, 250, -105); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#fffbe6'; ctx.stroke();
  circle(ctx, 165, -205, 9); ctx.fillStyle = '#fff'; ctx.fill(); circle(ctx, 167, -205, 5); ctx.fillStyle = INK; ctx.fill();
  if (o.snow) { ellipse(ctx, -10, -228, 120, 18); fillStroke(ctx, '#ffffff', 4); }
  ctx.restore();
}
function drawMountain(ctx, x, y, w, h, snow = .35) {
  path(ctx, [[x - w / 2, y], [x - w * .08, y - h], [x + w * .05, y - h * .92], [x + w / 2, y]]); fillStroke(ctx, '#8a95ad', 6);
  ctx.save(); path(ctx, [[x - w / 2, y], [x - w * .08, y - h], [x + w * .05, y - h * .92], [x + w / 2, y]]); ctx.clip();
  ctx.fillStyle = 'rgba(30,30,60,.18)'; ctx.fillRect(x - w * .06, y - h, w, h);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h * (1 - snow)); for (let i = 0; i <= 8; i++) ctx.lineTo(x - w / 2 + i * w / 8, y - h * (1 - snow) + (i % 2) * 26); ctx.lineTo(x + w / 2, y - h * 1.2); ctx.lineTo(x - w / 2, y - h * 1.2); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore();
  path(ctx, [[x - w / 2, y], [x - w * .08, y - h], [x + w * .05, y - h * .92], [x + w / 2, y]]); fillStroke(ctx, null, 6);
}
function drawDagger(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); path(ctx, [[0, -160], [16, -30], [-16, -30]]); fillStroke(ctx, '#dfe4ea', 5); rrect(ctx, -44, -34, 88, 14, 5); fillStroke(ctx, '#f2c230', 4); rrect(ctx, -9, -20, 18, 50, 5); fillStroke(ctx, '#6b4426', 4); ctx.restore(); }
function drawCrownProp(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); path(ctx, [[-60, 0], [-60, -55], [-30, -28], [0, -70], [30, -28], [60, -55], [60, 0]]); fillStroke(ctx, '#f2c230', 6); circle(ctx, 0, -20, 9); fillStroke(ctx, '#d8352c', 4); ctx.restore(); }
function drawSheep(ctx, x, y, s, t, seed = 0) { ctx.save(); ctx.translate(x, y + Math.abs(Math.sin(t * 4 + seed)) * -4); ctx.scale(s, s); for (const lx of [-30, -10, 14, 32]) line(ctx, lx, -30, lx, 0, 8); puff(ctx, 0, -55, 52, t, '#fbfaf5', 21 + seed, 1); ellipse(ctx, 50, -62, 20, 16); fillStroke(ctx, '#3a3236', 4); circle(ctx, 56, -66, 3); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
function stamp(ctx, str, x, y, t, at, o = {}) {
  if (t < at) return; const k = clamp((t - at) / .22); const sc = lerp(2.4, 1, easeOut(k)); const sz = o.size || 120;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -.06); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 2) * (o.out && t > o.out ? clamp(1 - (t - o.out) / .2) : 1);
  ctx.font = `700 ${sz}px ${o.font || 'Poppins'}`; const w = ctx.measureText(str).width;
  if (o.box !== false) { rrect(ctx, -w / 2 - sz * .35, -sz * .72, w + sz * .7, sz * 1.44, sz * .2); fillStroke(ctx, o.bg || '#d8352c', sz * .08); }
  text(ctx, str, 0, sz * .04, sz, o.fg || '#fff', INK, o.box === false ? sz * .14 : 0, o.font || 'Poppins', 700); ctx.restore();
}
function label(ctx, str, x, y, t, at, o = {}) { // engine-style pop label (white, ink outline)
  if (t < at || (o.out && t > o.out + .2)) return; const k = clamp((t - at) / .3); const sc = .4 + .6 * backOut(k);
  ctx.save(); ctx.translate(x, y + Math.sin((t - at) * 2.2) * 4); ctx.rotate(o.rot ?? -.03); ctx.scale(sc, sc); ctx.globalAlpha = o.out && t > o.out ? clamp(1 - (t - o.out) / .2) : 1;
  text(ctx, str, 0, 0, o.size || 64, o.col || '#fff', INK, (o.size || 64) * .18, o.font || 'Poppins', 700); ctx.restore();
}
function flash(ctx, t, at, dur = .18) { const a = t > at && t < at + dur ? 1 - (t - at) / dur : 0; if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * .7; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ---------- the satellite map (Rome map from the Remotion build) ----------
const IMG = {}; const IMG_LIST = ['sw-day', 'world', 'fill-usa'];
const MAPG = { W: 4800, H: 2250, LON0: -128, LAT1: 52, PXLON: 4800 / 64, PXLAT: 2250 / 30 };
window.READY = Promise.all(IMG_LIST.map(n => new Promise(res => { const im = new Image(); im.onload = () => { IMG[n] = im; res(); }; im.onerror = () => res(); im.src = `img/${n}.${n.startsWith('fill') ? 'png' : 'jpg'}`; })));
const TINT = {};
function tinted(name, col) {
  const key = name + col; if (TINT[key]) return TINT[key]; const im = IMG[name]; if (!im) return null;
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d');
  g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); TINT[key] = c; return c;
}
function mapXY(lon, lat) { return [(lon - MAPG.LON0) * MAPG.PXLON, (MAPG.LAT1 - lat) * MAPG.PXLAT]; }
function drawMap(ctx, lon, lat, span, fills = [], t = 0, base = window.MAPBASE || 'sw-day') {
  const s = W / (span * MAPG.PXLON); const [cx, cy] = mapXY(lon, lat);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = base === 'night' ? '#04060d' : '#0d3b7a'; ctx.fillRect(0, 0, W, H);
  ctx.setTransform(s, 0, 0, s, W / 2 - cx * s, H / 2 - cy * s);
  if (IMG[base]) ctx.drawImage(IMG[base], 0, 0, MAPG.W, MAPG.H);
  for (const f of fills) { const a = f.a ?? 1; if (a <= 0) continue; const tc = tinted(f.st, f.col || '#e0524a'); if (!tc) continue; ctx.globalAlpha = a * .62; ctx.drawImage(tc, 0, 0, MAPG.W, MAPG.H); ctx.globalAlpha = 1; }
  return { s, at: (lo, la) => { const [x, y] = mapXY(lo, la); return [W / 2 + (x - cx) * s, H / 2 + (y - cy) * s]; } };
}
// ---------- the suspect board ----------
const SUSPECTS = ['barbarians', 'plague', 'christianity', 'bad emperors', 'money', '?'];
function drawBoard(ctx, t, o = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#5b3c22'; ctx.fillRect(0, 0, W, H);
  applyCam(ctx, o.cam || { x: W / 2, y: H / 2, z: 1 }, 1);
  rrect(ctx, 160, 90, 1600, 900, 18); fillStroke(ctx, '#c99a5e', 14);
  const pos = i => [460 + (i % 3) * 500, 330 + Math.floor(i / 3) * 400];
  ctx.lineWidth = 5; ctx.strokeStyle = '#c4302b';
  for (const [a, b] of [[0, 1], [1, 2], [3, 4], [4, 5], [0, 4], [2, 4], [1, 5]]) { const [x1, y1] = pos(a), [x2, y2] = pos(b); if ((o.drop || 0) < Math.max(a, b) + 1) continue; ctx.beginPath(); ctx.moveTo(x1, y1 - 130); ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 - 40, x2, y2 - 130); ctx.stroke(); }
  SUSPECTS.forEach((nm, i) => {
    const at = (o.dropAt ?? -9) + i * .3; const k = clamp((t - at) / .35); if (k <= 0) return; const [x, y] = pos(i);
    const glow = (o.glow || []).includes(i), dim = (o.dim || []).includes(i), q = i === 5;
    const sh = q && o.shake ? Math.sin(t * 40) * 6 : 0;
    ctx.save(); ctx.translate(x + sh, y - (1 - easeOut(k)) * 500); ctx.rotate((i % 2 ? .03 : -.03)); ctx.globalAlpha = dim ? .45 : 1;
    if (glow) { ctx.shadowColor = q ? '#ffd23a' : '#ff6a3d'; ctx.shadowBlur = 40 + 20 * Math.sin(t * 8); }
    rrect(ctx, -200, -140, 400, 280, 16); fillStroke(ctx, q ? '#26222c' : '#fdf8ec', 7); ctx.shadowBlur = 0;
    if (q) text(ctx, '?', 0, 10, 190, '#ffd23a', INK, 14, 'Lora', 700);
    else { suspectIcon(ctx, i, 0, -30, t); text(ctx, nm, 0, 90, 46, INK, INK, 0, 'Poppins', 700); }
    circle(ctx, 0, -140, 18); fillStroke(ctx, '#d8352c', 5); ctx.restore();
  });
}
function suspectIcon(ctx, i, x, y, t) {
  ctx.save(); ctx.translate(x, y);
  if (i === 0) { drawStick(ctx, { x: 0, y: 75, s: 150, cols: ['#4f7a3a', '#4f7a3a'], hat: 'hood', hatCol: 0, shadow: false, face: { mouth: 'teeth', browAng: .4 }, arms: { L: [.3, -.1], R: [2.6, .2] } }); }
  else if (i === 1) { circle(ctx, 0, 0, 46); fillStroke(ctx, '#5fbf5a', 6); for (let k = 0; k < 8; k++) { const a = k * TAU / 8; line(ctx, Math.cos(a) * 46, Math.sin(a) * 46, Math.cos(a) * 66, Math.sin(a) * 66, 6); circle(ctx, Math.cos(a) * 70, Math.sin(a) * 70, 9); fillStroke(ctx, '#5fbf5a', 4); } }
  else if (i === 2) { rrect(ctx, -14, -60, 28, 120, 6); fillStroke(ctx, '#f2c230', 6); rrect(ctx, -46, -30, 92, 26, 6); fillStroke(ctx, '#f2c230', 6); }
  else if (i === 3) { drawCrownProp(ctx, 0, 40, 1.2, Math.sin(t * 2) * .08); }
  else if (i === 4) { circle(ctx, 0, 0, 58); fillStroke(ctx, '#d6dbe2', 6); circle(ctx, 0, 0, 42); fillStroke(ctx, null, 3); text(ctx, 'AR', 0, 4, 40, INK, INK, 0, 'Lora', 700); }
  ctx.restore();
}
