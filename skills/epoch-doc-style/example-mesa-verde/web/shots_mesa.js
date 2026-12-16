// Epoch 04 · Mesa Verde · COLD OPEN (0:00–1:15.75, then the title card in a 4.4 s gap). Every shot starts on its spoken phrase.
CURSOR = 0;
const VX = 2700, VY = 640, VS = .9;                 // the village in world coords
const scr = (cam, x, y) => [(x - cam.x) * cam.z + W / 2, (y - cam.y) * cam.z + H / 2];
const vpt = (lx, ly) => [VX + lx * VS, VY + ly * VS];  // village-local point -> world
// the canyon seen from the near rim: far mesas, the opposite wall with the village, the near rim on the left
function canyonWorld(ctx, t, cam, key = 'winter', o = {}) {
  const P = CANYON[key];
  canyonBack(ctx, t, cam, key, { ground: false, sun: o.sun });
  applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, 600, 0, 1300); g.addColorStop(0, '#6b4a36'); g.addColorStop(1, '#2a1c16'); ctx.fillStyle = g; ctx.fillRect(700, 560, 900, 1200);
  villageWall(ctx, t, Object.assign({ snow: P.snow, vx: VX, vy: VY, vs: VS, light: o.light }, o.v || {}));
  if (o.rim !== false) { ctx.fillStyle = P.ground; ctx.beginPath(); ctx.moveTo(-3000, 870); ctx.lineTo(880, 870); ctx.lineTo(930, 940); ctx.lineTo(900, 1040); ctx.lineTo(960, 1400); ctx.lineTo(-3000, 1400); ctx.closePath(); ctx.fill(); ctx.fillStyle = SAND3; ctx.beginPath(); ctx.moveTo(880, 882); ctx.lineTo(930, 940); ctx.lineTo(900, 1040); ctx.lineTo(960, 1400); ctx.lineTo(990, 1400); ctx.lineTo(950, 1040); ctx.lineTo(975, 935); ctx.closePath(); ctx.fill();
    for (const [x, s] of [[-420, 1.1], [60, .9], [380, .7]]) juniper(ctx, x, 878, s, '#56683f', P.snow); }
  if (P.snow && o.fall !== false) snow(ctx, t, 90);
}
const pt = (ctx, cam, x, y) => scr(cam, x, y);

// A · December, 1888 (0–3.3): wide winter canyon, two riders far off
S('December, 1888', (ctx, t, s) => {
  const lt = t - s.start, cam = { x: kf(lt, [[0, 300], [3.6, 380]]), y: 560, z: lerp(.62, .7, ease(clamp(lt / 3.6))) };
  canyonWorld(ctx, t, cam, 'winter'); applyCam(ctx, cam, 1); cowTrack(ctx, -1400, 700, 905);
  rider(ctx, t, lerp(-900, -520, lt / 3.6), 900, .55, RANCHER); rider(ctx, t, lerp(-1120, -740, lt / 3.6), 900, .55, RANCHER2, { horse: '#5a3a24', ph: .7 });
}, { date: 'DECEMBER 18, 1888', tr: 'fade' });

// B · two ranchers, lost cattle (3.3–9.3)
S('Two ranchers are riding', (ctx, t, s, A) => {
  const lt = t - s.start, cam = { x: W / 2 + lt * 22, y: H / 2, z: 1 };
  canyonBack(ctx, t, cam, 'winter', { trees: true }); applyCam(ctx, cam, 1); cowTrack(ctx, -600, 2600, 930);
  const x = 520 + lt * 70; rider(ctx, t, x + 560, 960, 1.35, RANCHER, { face: t > A('looking for') ? { look: [.4, -.4] } : {} }); rider(ctx, t, x, 960, 1.3, RANCHER2, { horse: '#5a3a24', ph: .7 });
  snow(ctx, t, 110);
  thought(ctx, 1500, 330, t, A('lost cattle'), c => { drawCow(c, 30, 44, .75, t, { bob: 0 }); text(c, '?', 92, -6, 70, '#d8352c', INK, 8, 'Poppins', 700); });
}, { date: 'DECEMBER 18, 1888' });

// C · he looks across the canyon… a city inside the cliff (9.3–16.0)
S('Then one of them looks', (ctx, t, s, A) => {
  const a = A('sees a city'), cam = { x: kf(t, [[s.start, 520], [a - .9, 640], [a + .6, 2350]]), y: kf(t, [[s.start, 640], [a + .6, 590]]), z: kf(t, [[s.start, 1.0], [a + .6, .82]]) };
  canyonWorld(ctx, t, cam, 'winter'); applyCam(ctx, cam, 1);
  rider(ctx, t, 640, 880, .95, RANCHER, { still: true, face: { look: [1, -.1], mouth: t > a ? 'o' : 'flat', eyes: t > a ? 'wide' : 'normal' } });
  if (t > a + .2) { const [x, y] = pt(ctx, cam, VX, VY - 200); ringOn(ctx, x, y, 640 * cam.z * .95, 300 * cam.z, t, A('inside the cliff') - .1, .7, '#ffd23a'); }
  if (t > a - .4 && t < a + 1.4) { const [x, y] = pt(ctx, cam, 640, 560); ui(ctx); text(ctx, '?!', x, y - 40 * pop(t, a - .35), 120 * pop(t, a - .35), '#ffd23a', INK, 14, 'Poppins', 700); }
}, { date: 'DECEMBER 18, 1888', tr: 'cut' });

// D · 150 rooms, towers, round rooms, ~100 people (16.0–24.5)
S('A hundred and fifty rooms', (ctx, t, s, A) => {
  const lt = t - s.start, L = s.end - s.start, cam = { x: VX + lerp(-40, 40, lt / L), y: VY - 170, z: lerp(1.42, 1.55, ease(clamp(lt / L))) };
  canyonWorld(ctx, t, cam, 'winter', { rim: false, fall: true }); ui(ctx);
  numCard(ctx, 150, 'rooms', t, A('hundred and fifty'), { x: 300, y: 900, w: 400, col: '#a5622c', count: .8 });
  const [tx, ty] = scr(cam, ...vpt(-252, -330)), [rx, ry] = scr(cam, ...vpt(300, -320)); arrowTo(ctx, tx - 230, ty - 120, tx - 20, ty - 10, t, A('Towers')); arrowTo(ctx, rx + 250, ry - 120, rx + 40, ry - 10, t, A('Towers') + .15); pill(ctx, 'TOWERS', tx - 300, ty - 160, t, A('Towers'), '#1f3a6e', { size: 40 });
  const k1 = scr(cam, ...vpt(-120, 48)), k2 = scr(cam, ...vpt(360, 48)); for (const [k, d] of [[k1, 0], [k2, .15]]) ringOn(ctx, k[0], k[1], 150 * cam.z * VS, 50 * cam.z * VS, t, A('Round rooms') + d, .5, '#ffd23a'); pill(ctx, 'ROUND ROOMS', (k1[0] + k2[0]) / 2, k1[1] + 120, t, A('Round rooms') + .3, '#a5622c', { size: 40 });
  numCard(ctx, '~100', 'people lived here', t, A('Room for about'), { x: 1700, y: 900, w: 430, col: '#2e8b57' });
}, { tr: 'whip' });

// E · …and not one person in it (24.5–34.9)
S('And not one person', (ctx, t, s, A) => {
  const lt = t - s.start, L = s.end - s.start, cam = { x: kf(lt, [[0, 900], [L, 1040]]), y: 600, z: 1 }; studio(ctx, '#3a261c', '#1a100b'); applyCam(ctx, cam, 1);
  cliffVillage(ctx, 960, 900, 2.3, t, { kivas: [-260] }); applyCam(ctx, cam, 1);
  ctx.fillStyle = '#b38a60'; ctx.fillRect(-1200, 1030, 4400, 300);
  const pp = (f, at, x, y, sc, ...a) => { const u = pop(t, at); if (u > .01) f(ctx, x, y + (1 - u) * 40, sc * u, ...a); };
  pp(pot, A('pots'), 520, 1050, 1.7, 'jar'); pp(pot, A('pots') + .1, 720, 1050, 1.4, 'mug'); pp(pot, A('pots') + .2, 1330, 1050, 1.6, 'bowl');
  pp(corn, A('corn cobs'), 890, 1010, 1.25, 1.35, false); pp(corn, A('corn cobs') + .12, 1000, 1030, 1.2, 1.7, false); pp(corn, A('corn cobs') + .2, 1520, 1012, 1.25, 1.2, false);
  if (t > A('ladders')) { ui(ctx); const p = scr(cam, 960 + 140 * 2.3, 900 - 80 * 2.3); ringOn(ctx, p[0], p[1], 120, 260, t, A('ladders'), .5, '#ffd23a'); }
  ui(ctx); for (let i = 0; i < 26; i++) { const R = rng(i + 9); const x = (R() * W + t * (80 + R() * 60)) % (W + 200) - 100, y = 980 + R() * 100 - Math.sin(t + i) * 20; circle(ctx, x, y, 2 + R() * 3); ctx.fillStyle = 'rgba(230,200,160,.5)'; ctx.fill(); }
  rubber(ctx, 'EMPTY', 960, 560, t, A('not one person'), '#ff5a4d', { size: 110, rot: .06 });
  pill(ctx, '~600 YEARS AGO', 960, 300, t, A('six hundred years'), '#7a4bc4', { size: 46 });
}, { tr: 'fade' });

// F · they didn't really discover it (34.9–43.2)
S('Now, those ranchers', (ctx, t, s, A) => {
  const lt = t - s.start, L = s.end - s.start, cam = { x: VX + 120, y: VY - 150, z: lerp(1.15, 1.22, lt / L) };
  const sil = t > A('The people who built'); const ppl = c => { if (!sil) return; [[-360, -200], [-60, -220], [175, -80], [-620, 20], [-250, 20], [560, 20], [300, -230]].forEach(([x, y], i) => { const u = pop(t, A('The people who built') + i * .08); drawStick(c, C(PUEBLO, { x, y, s: 130 * u, shadow: false, sil: t < A('descendants') ? '#2b1d28' : undefined, alpha: t < A('descendants') ? .85 : 1, face: { mouth: 'smile', look: [.3, 0] }, arms: i % 3 === 0 ? { L: [.3, -.1], R: [2.4 + Math.sin(t * 6 + i) * .2, .2] } : undefined })); }); };
  canyonWorld(ctx, t, cam, 'day', { rim: false, v: { people: ppl } }); ui(ctx);
  const k = easeOut(clamp(lt / .7)); drawStick(ctx, TT({ x: lerp(2300, 1560, k), y: 1080, s: 600, face: { mouth: Math.sin(t * 11) > 0 && t < A('descendants') + 1.4 ? 'o' : 'smile', look: [-.7, 0], blink: ((t * 10) % 37) < 1 ? 1 : 0 }, arms: { L: lt > .8 && t < A('The people who built') ? [1.5, -.1] : [.3, -.1], R: [1.3, -1.4] }, legs: k < 1 ? walkLegs(t, 10, .5) : undefined }));
  rubber(ctx, 'DISCOVERED?', 560, 300, t, A('really discover'), '#ff5a4d', { size: 60, rot: -.07 }); cross(ctx, 560, 300, 60, t, A('really discover') + .55);
  pill(ctx, "TODAY: PUEBLO PEOPLES", 700, 960, t, A('descendants') + .3, '#2e8b57', { size: 46 });
}, { tr: 'whip' });

// G · let's be born there (43.2–49.4)
S("So let's do something", (ctx, t, s, A) => {
  const lt = t - s.start; studio(ctx, ...STUDIO.navy); ui(ctx); const b = A("Let's be born"); const spin = kf(t, [[s.start, 0], [b, -.3], [b + 1.6, -11]]);
  ctx.save(); ctx.translate(660, 560); circle(ctx, 0, 0, 330); ctx.fillStyle = 'rgba(244,234,210,.10)'; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(201,162,39,.7)'; ctx.stroke(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; line(ctx, Math.cos(a) * 285, Math.sin(a) * 285, Math.cos(a) * 312, Math.sin(a) * 312, 9, 'rgba(201,162,39,.8)'); } for (const [a, l, w] of [[spin, 250, 10], [spin / 6 - 1, 165, 15]]) line(ctx, 0, 0, Math.sin(a) * l, -Math.cos(a) * l, w, 'rgba(244,234,210,.55)'); ctx.restore();
  applyCam(ctx, kb(lt, 6.2, 1, 1.05), 1); const k = easeOut(clamp(lt / .55)); drawStick(ctx, TT({ x: lerp(2250, 1400, k), y: 1020, s: 680, face: { mouth: t > A('Mesa Verde') && t < b ? 'smirk' : 'grin', look: [-.7, 0], blink: ((t * 10) % 37) < 1 ? 1 : 0 }, arms: { L: t > A('not visit') && t < b ? [1.6, -.2] : [.3, -.1], R: [1.3, -1.4] }, legs: k < 1 ? walkLegs(t, 10, .5) : undefined }));
  if (t > A('not visit') && t < b) cross(ctx, 660, 560, 160, t, A('Mesa Verde') - .1);
  const y = Math.round(kf(t, [[b, 2026], [b + 1.5, 1240]])); ui(ctx); if (t > b - .1) text(ctx, String(y), 660, 570, 190 * pop(t, b - .1, .3), '#ffd978', '#0f1a33', 20, NUMF, 800);
}, { tr: 'whip' });

// H · the questions (49.4–63.7)
const QCARD = [['What did you eat?', 'eat every', 400, 390, -.03], ['No railing?', 'cliff edge', 960, 380, .02], ['Climb to work?', 'climbing a wall', 1520, 390, .03], ['Worn-down teeth?', 'teeth worn', 680, 770, .02], ['The babies?', 'happened to the babies', 1240, 770, -.02]];
function qIcon(ctx, i, t) {
  if (i === 0) { pot(ctx, -70, 60, .9, 'bowl'); corn(ctx, 50, 50, .9, .5, true); corn(ctx, 110, 60, .8, .9, false); }
  if (i === 1) { ctx.fillStyle = SAND; ctx.fillRect(-180, -10, 210, 120); ctx.fillStyle = ALC; ctx.fillRect(30, -10, 150, 120); drawStick(ctx, C(PUEBLO, { x: -6, y: -10, s: 150, hair: 'short', shadow: false, face: { mouth: 'o', eyes: 'wide', look: [1, .6] }, arms: { L: [2.2, .2], R: [2.4, .3] }, lean: -.1 })); text(ctx, '!', 120, -70, 80, '#ff5a4d', INK, 8, 'Poppins', 700); }
  if (i === 2) { ctx.fillStyle = SAND; ctx.fillRect(-120, -110, 240, 220); ctx.fillStyle = 'rgba(60,30,10,.35)'; for (let k = 0; k < 6; k++) { ellipse(ctx, -10 + (k % 2) * 40, 90 - k * 36, 10, 6); ctx.fill(); } const c = Math.sin(t * 5); drawStick(ctx, C(PUEBLO, { x: 10, y: 80 - (t * 18 % 30), s: 150, shadow: false, hair: 'short', face: { mouth: 'flat', look: [0, -1] }, arms: { L: [2.6 + c * .2, .1], R: [2.6 - c * .2, .1] }, legs: { L: [.6 + c * .3, -.9], R: [.6 - c * .3, -.9] } })); }
  if (i === 3) { tooth(ctx, -60, 40, .85, 0); tooth(ctx, 70, 40, .85, .9); text(ctx, '→', 5, 20, 60, INK, INK, 0, 'Poppins', 700); }
  if (i === 4) cradle(ctx, 0, 110, .75, t);
}
S('What did you eat', (ctx, t, s, A) => {
  st(ctx, t, s, 'cream', { floor: false, z1: 1.04 });
  QCARD.forEach(([lab, ph, x, y, r], i) => { cardBox(ctx, x, y, 470, 330, t, A(ph) - .25, { rot: r, label: lab, col: ['#a5622c', '#d8352c', '#1f3a6e', '#7a4bc4', '#2e8b57'][i], ls: 38, draw: c => { c.save(); c.translate(0, -40); qIcon(c, i, t); c.restore(); } }); });
}, { dark: true, tr: 'iris' });

// I · the biggest question (63.7–71.5)
S('And the biggest question', (ctx, t, s, A) => {
  const lt = t - s.start, L = s.end - s.start; studio(ctx, '#3b3358', '#120d1c'); applyCam(ctx, kb(lt, L, 1, 1.06), 1);
  ctx.save(); ctx.globalAlpha = .9; cliffWall(ctx, 200, 1720, 600, 1200, { col: '#6a4a48', cap: '#3d3f2e', trees: true, seed: 8 }); cliffVillage(ctx, 960, 1010, .82, t, {}); mute(ctx, .45, '#3a2f5c'); ctx.restore(); ui(ctx);
  const q = pop(t, A('biggest question') + .2); if (t < A('why did everyone') && q > .01) { ctx.save(); ctx.translate(960, 400); ctx.scale(q * (1 + .05 * Math.sin(t * 5)), q * (1 + .05 * Math.sin(t * 5))); ctx.rotate(Math.sin(t * 3) * .07); text(ctx, '?', 0, 0, 300, '#ffd23a', INK, 24, 'Poppins', 700); ctx.restore(); }
  heroN(ctx, 'WHY DID EVERYONE LEAVE?', 960, 330, t, A('why did everyone'), 104, '#ffd23a');
  pill(ctx, 'LIVED IN FOR < 100 YEARS', 960, 470, t, A('less than'), '#d8352c', { size: 46 });
  chip(ctx, 'the answer is at the end', 960, 560, t, A('less than') + .9);
}, { tr: 'fade' });

// J · this is what your life would have been like (71.5–75.75)
S('This is what your life', (ctx, t, s, A) => {
  const lt = t - s.start, cam = { x: VX - 60 + lt * 20, y: VY - 190, z: lerp(.95, 1.12, ease(clamp(lt / 4.3))) };
  canyonWorld(ctx, t, cam, 'dawn', { rim: false, sun: [2100, 160], }); ui(ctx);
  const u = pop(t, A('your life') + .2); if (u > .01) { ctx.save(); ctx.translate(430, 1040); ctx.rotate(-.05); cradle(ctx, 0, 0, 1.25 * u, t); ctx.restore(); }
  mascotCorner(ctx, t, { at: A('born in Mesa') - .3, react: 'happy', x: 1740, y: 1060 });
}, { tr: 'cut' });

// K · title card: drawn as CARDS n=0 (see final.js)
// K · title (in the gap)
function titleCard(ctx, t, c) { const lt = t - c.start;
  const cam = { x: VX + 40, y: VY - 150, z: lerp(1.08, 1.0, ease(clamp(lt / 4.4))) }; canyonWorld(ctx, t, cam, 'dusk', { rim: false, }); ui(ctx);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(14,9,24,.72)'); g.addColorStop(.55, 'rgba(14,9,24,.35)'); g.addColorStop(1, 'rgba(14,9,24,.75)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const T = (s, y, sz, col, at, f = 'Poppins') => { if (lt < at) return; const k = easeOut(clamp((lt - at) / .3)); ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, y); ctx.scale(lerp(1.35, 1, k), lerp(1.35, 1, k)); text(ctx, s, 0, 0, sz, col, '#0a0f22', sz * .14, f, 700); ctx.restore(); };
  T('WHAT IF YOU WERE BORN IN', 290, 74, '#f4ead2', 0); T('MESA VERDE?', 470, 190, '#ffd23a', .2); T('COLORADO · AROUND 1240', 650, 58, '#f4ead2', .9, 'Lora'); flash(ctx, t, c.start, .25);
}
