// The page round cutaway's own three examples: https://github.com/Nyxera0x/cutaway (MIT, see ../vendor/LICENSE).
// The robots, their materials, colours and lighting are cutaway's files in ../vendor, unchanged. This file replaces the
// film they were made for (sims/kit/runtime.js and the consoles) with a viewer the reader drives: a list of parts, a
// slider, a camera that keeps everything in view. All words come from the page (_pages/cutaway-robots.html).
import * as THREE from 'three';
import {retint, ORANGE_TO, PAPER_GREEN} from '../vendor/green/look.js';
import {PAL as PAL_T} from '../vendor/tarantula-shared/parts.js';
import {PAL as PAL_P} from '../vendor/piranha-shared/parts.js';
import {PAL as PAL_W} from '../vendor/wasp-shared/parts.js';
import {createStage as stageT, PAPER as PAPER_T} from '../vendor/tarantula-shared/stage.js';
import {createStage as stageP, PAPER as PAPER_P} from '../vendor/piranha-shared/stage.js';
import {createStage as stageW, PAPER as PAPER_W} from '../vendor/wasp-shared/stage.js';
import {buildSpider, FLOOR_Y as FLOOR_T} from '../vendor/tarantula-shared/spider.js';
import {buildPiranha, FLOOR_Y as FLOOR_P} from '../vendor/piranha-shared/piranha.js';
import {buildBee} from '../vendor/wasp-shared/bee.js';

// the green of cutaway's published films
for (const p of [PAL_T, PAL_P, PAL_W]) p.orange = ORANGE_TO;
for (const p of [PAPER_T, PAPER_P, PAPER_W]) Object.assign(p, PAPER_GREEN);

const root = document.getElementById('itm');
const $ = (s, e = root) => e.querySelector(s), $$ = (s, e = root) => [...e.querySelectorAll(s)];
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), D2R = Math.PI / 180;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// view: the side the camera looks from; dot: the anchor in cutaway's model that carries the part's number
const ROBOTS = {
  tarantula: {
    stage: (canvas) => stageT({canvas, floorY: FLOOR_T, guides: {centre: [-0.3, 0.1, 0], scale: 1.3}}), build: () => buildSpider(), home: [66, 10], apart: [72, 20],
    parts: {eyes: {view: [78, 8], dot: 'lens'}, leg: {view: [44, 14], dot: 'kneeR1'}, abdomen: {view: [56, 32], dot: 'core'}, head: {view: [84, 16], dot: 'visor'}},
    pose: (m, o, s) => m.pose({explode: s.ex, spinT: s.spin, spinA: s.spinA, t: s.t, sub: o, reach: 0.7}),
  },
  piranha: {
    stage: (canvas) => stageP({canvas, floorY: FLOOR_P, span: 3.8}), build: () => { const f = buildPiranha(); f.root.scale.x = -1; return f; }, home: [-32, 8], apart: [-52, 8],
    parts: {optics: {view: [-62, 14], dot: 'lens'}, wing: {view: [-24, 13], dot: 'fin'}, leg: {view: [28, 14], dot: 'tailHub'}, thorax: {view: [-14, 34], dot: 'gear'}, abdomen: {view: [-48, 0], dot: 'jaw'}},
    pose: (m, o, s) => m.pose({t: s.t, idle: 1, eye: o.optics, fin: o.wing, finFlip: o.wing, lure: o.leg, rib: o.thorax, flare: 0.6 * o.thorax, drop: o.abdomen, explode: s.ex, spinT: s.spin}),
  },
  wasp: {
    stage: (canvas) => stageW({canvas, floorY: -1.85}), build: () => buildBee({lightFan: true}), home: [34, 10], apart: [40, 18],
    parts: {optics: {view: [82, 6], dot: 'lens'}, wing: {view: [48, 18], dot: 'wing'}, leg: {view: [26, 6], dot: 'knee2'}, thorax: {view: [22, 34], dot: 'gears'}, abdomen: {view: [-16, 14], dot: 'capsule'}},
    pose: (m, o, s) => m.pose({explode: s.ex, flap: s.t * 2 * Math.PI * 7.5, flapAmp: s.beat * 32, t: s.spin, spinT: s.spin, reach: 0.62, sub: {thorax: o.thorax, abdomen: o.abdomen}, eye: o.optics, wingOut: o.wing, wingFlip: o.wing, legK: o.leg, stingK: clamp(o.abdomen * 2 - 1)}),
  },
};

function webgl() { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } }
if (root && webgl()) start();

function start() {
  const text = {};
  for (const sec of $$('[data-device]')) text[sec.dataset.device] = {name: sec.dataset.name, intro: $('.itm-intro', sec), parts: Object.fromEntries($$('[data-part]', sec).map((li) => [li.dataset.part, {name: $('h3', li).textContent, node: li}]))};
  document.documentElement.classList.add('itm-on');
  const S = {dev: null, part: null, mode: 'whole', amount: 0, run: !calm.matches, auto: null};

  const ui = el('div', 'itm-ui');
  ui.innerHTML = `<div class="itm-stage"><div class="itm-dots"></div></div><p class="itm-wait" role="status">Building the robot</p>
    <div class="itm-tabs" role="group" aria-label="Choose a robot"></div>
    <nav class="itm-list" aria-label="Parts"></nav>
    <div class="itm-card" aria-live="polite"><div class="itm-card-in"></div><div class="itm-step"><button type="button" class="itm-prev">Previous</button><span class="itm-count"></span><button type="button" class="itm-next">Next</button></div></div>
    <div class="itm-bar"><button type="button" class="itm-main"></button><label class="itm-range"><span>Together</span><input type="range" min="0" max="100" value="0" aria-label="How far apart the parts are"><span>Apart</span></label><button type="button" class="itm-run"></button></div>`;
  root.append(ui);
  const stageEl = $('.itm-stage', ui), dots = $('.itm-dots', ui), list = $('.itm-list', ui), card = $('.itm-card-in', ui), range = $('input', ui), mainB = $('.itm-main', ui), runB = $('.itm-run', ui), tabs = $('.itm-tabs', ui);

  // ---- one robot at a time: its own canvas, stage and model, let go when another is chosen
  let R = null; // {id, def, st, m, order, open, ex, t, spin, spinA, beat, canvas}
  const LEVELS = [{samples: 8, ao: false, shadow: 4096, pr: 2}, {samples: 4, ao: false, shadow: 2048, pr: 1.5}, {samples: 4, ao: false, shadow: 2048, pr: 1.25}, {samples: 2, ao: false, shadow: 1024, pr: 1}];
  let level = matchMedia('(max-width: 860px)').matches || (navigator.hardwareConcurrency || 8) < 5 ? 2 : 1, times = [];
  const quality = () => { const {pr, ...q} = LEVELS[level]; R.st.setQuality?.(q); };
  function build(id) {
    if (R) { R.st.renderer.dispose(); R.st.renderer.forceContextLoss(); R.canvas.remove(); }
    const canvas = el('canvas'), def = ROBOTS[id]; stageEl.prepend(canvas); hands(canvas);
    const st = def.stage(canvas), m = def.build(), order = Object.keys(def.parts);
    (st.addBee || st.addBody)(m); m.root.rotation.order = 'YXZ'; retint(m.root);
    R = {id, def, st, m, order, canvas, open: Object.fromEntries(order.map((p) => [p, 0])), ex: 0, t: 0, spin: 0, spinA: 0, beat: S.run ? 1 : 0, kept: {}};
    pose(); retint(m.root); quality(); times = [];
  }
  const smooth = (x) => x * x * (3 - 2 * x);
  const pose = (open = R.open, ex = R.ex, beat = R.beat) => R.def.pose(R.m, Object.fromEntries(R.order.map((p) => [p, smooth(clamp(open[p]))])), {ex, t: R.t, spin: R.spin, spinA: R.spinA, beat});
  const goalOf = (p) => (S.mode === 'part' && p === S.part ? 1 : 0), goalEx = () => (S.mode === 'apart' ? S.amount : 0), goalBeat = () => (S.run && S.mode === 'whole' ? 1 : 0);

  // ---- what the camera has to hold: the outermost points of the robot as it will stand once it has settled
  const v = new THREE.Vector3(), bb = new THREE.Box3(), DIRS = [];
  for (let i = 0; i < 110; i++) { const y = 1 - (2 * (i + 0.5)) / 110, r = Math.sqrt(1 - y * y), a = i * 2.39996; DIRS.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)); }
  const seen = (o) => { while (o) { if (!o.visible) return false; o = o.parent; } return true; };
  const meshes = () => { const out = []; R.m.root.traverse((o) => { if (o.isMesh) out.push(o); }); return out; };
  function hull(use) {
    const best = DIRS.map(() => [-1e9, null]);
    for (const o of use) {
      if (o.isInstancedMesh) { o.computeBoundingBox(); bb.copy(o.boundingBox); } else { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox); }
      if (bb.isEmpty()) continue;
      // a big piece, such as a wing, by points on its surface; a small one by the ball round it, which is quicker
      const at = o.geometry.attributes.position, e = o.matrixWorld.elements;
      if (!o.isInstancedMesh && bb.min.distanceTo(bb.max) > 0.4) {
        for (let i = 0, by = Math.max(1, Math.floor(at.count / 160)); i < at.count; i += by) {
          v.fromBufferAttribute(at, i).applyMatrix4(o.matrixWorld); let keep = null;
          for (let k = 0; k < DIRS.length; k++) { const q = v.x * DIRS[k].x + v.y * DIRS[k].y + v.z * DIRS[k].z; if (q > best[k][0]) { best[k][0] = q; best[k][1] = keep ??= v.clone(); } }
        }
      } else {
        const rad = (bb.min.distanceTo(bb.max) / 2) * Math.hypot(e[0], e[1], e[2]); bb.getCenter(v).applyMatrix4(o.matrixWorld);
        for (let k = 0; k < DIRS.length; k++) { const q = v.x * DIRS[k].x + v.y * DIRS[k].y + v.z * DIRS[k].z + rad; if (q > best[k][0]) { best[k][0] = q; best[k][1] = v.clone().addScaledVector(DIRS[k], rad); } }
      }
    }
    return [...new Set(best.map((b) => b[1]).filter(Boolean))];
  }
  const NONE = () => Object.fromEntries(R.order.map((p) => [p, 0]));
  function movedBy(p) { // the meshes that move when a part opens
    const all = meshes(); pose(NONE(), 0, 0); R.m.root.updateMatrixWorld(true); const was = all.map((o) => o.matrixWorld.elements.slice());
    pose({...NONE(), [p]: 1}, 0, 0); R.m.root.updateMatrixWorld(true);
    return all.filter((o, i) => seen(o) && o.matrixWorld.elements.reduce((s, x, k) => s + Math.abs(x - was[i][k]), 0) > 0.05);
  }
  function outline() { // at five moments of its sway, so a tail or a fan never swings out of view; kept, since it is slow work
    const key = `${S.mode} ${S.part} ${goalBeat()}`, {t, spin} = R, out = []; if (R.kept[key]) return R.kept[key];
    for (let k = 0; k < 5; k++) { R.t = t + k; R.spin = spin + k * 2.4; pose({...NONE(), ...(S.part && {[S.part]: 1})}, S.mode === 'apart' ? 1 : 0, goalBeat()); R.m.root.updateMatrixWorld(true); out.push(...hull(meshes().filter(seen))); }
    R.t = t; R.spin = spin; pose(); return (R.kept[key] = out);
  }

  // ---- the camera: angles, a target and a distance, all eased; it refits while a hand turns the robot
  const cam = {az: 60, el: 10, d: 12, t: new THREE.Vector3(), zoom: 1, zoomTo: 1}, to = {az: 60, el: 10, d: 12, t: new THREE.Vector3()}, view = {x: 0, y: 0, w: 1, h: 1}, size = {w: 1, h: 1};
  const dirOf = (az, e) => new THREE.Vector3(Math.sin(az * D2R) * Math.cos(e * D2R), Math.sin(e * D2R), Math.cos(az * D2R) * Math.cos(e * D2R));
  let pts3 = [];
  // the target and distance that just hold these points in the free space, seen from this side
  function fit(P, dir, rt, up, pad, room) {
    const C = P.map((p) => [p.dot(rt), p.dot(up), p.dot(dir)]), tan = Math.tan(15 * D2R), tx = (tan * view.w / size.h) / pad, ty = (tan * (view.h - room) / size.h) / pad, mid = C.reduce((q, c) => q + c[2], 0) / C.length;
    let cx = 0, cy = 0, D = 0;
    for (let n = 0; n < 6; n++) {
      let l = 1e9, r = -1e9, lo = 1e9, hi = -1e9; D = 0;
      for (const [x, y, z] of C) D = Math.max(D, Math.abs(x - cx) / tx + z - mid, Math.abs(y - cy) / ty + z - mid);
      for (const [x, y, z] of C) { const q = D - (z - mid); l = Math.min(l, (x - cx) / q); r = Math.max(r, (x - cx) / q); lo = Math.min(lo, (y - cy) / q); hi = Math.max(hi, (y - cy) / q); }
      cx += ((l + r) / 2) * D; cy += ((lo + hi) / 2) * D;
    }
    cy += (room * tan * D) / size.h;
    return {d: D, t: new THREE.Vector3().addScaledVector(rt, cx).addScaledVector(up, cy).addScaledVector(dir, mid)};
  }
  function aim(instant, turning) {
    if (!R) return;
    if (!turning) { const a = S.mode === 'part' ? R.def.parts[S.part].view : S.mode === 'apart' ? R.def.apart : R.def.home; to.az = a[0]; to.el = a[1]; pts3 = outline(); }
    const dir = dirOf(to.az, to.el), rt = new THREE.Vector3(0, 1, 0).cross(dir).normalize(), up = dir.clone().cross(rt), all = fit(pts3, dir, rt, up, 1.07, S.mode === 'apart' ? 32 : 0);
    to.t.copy(all.t); to.d = all.d;
    while (to.az - cam.az > 180) cam.az += 360; while (to.az - cam.az < -180) cam.az -= 360;
    if (!turning) cam.zoomTo = 1;
    if (instant) { Object.assign(cam, {az: to.az, el: to.el, d: to.d, zoom: 1}); cam.t.copy(to.t); }
    wake();
  }
  function resize() {
    const r = ui.getBoundingClientRect(); size.w = Math.max(1, r.width); size.h = Math.max(1, r.height);
    const css = getComputedStyle(ui), g = (n) => parseFloat(css.getPropertyValue(n)) || 0, L = g('--l'), Rr = g('--r'), T = g('--t'), B = g('--b') || size.h * g('--bf');
    view.w = size.w - L - Rr; view.h = size.h - T - B; view.x = L + view.w / 2; view.y = T + view.h / 2;
    if (R) { R.st.resize(size.w, size.h, Math.min(devicePixelRatio || 1, LEVELS[level].pr)); aim(!ready); }
  }

  // ---- numbers on the parts while the robot is apart
  let dotEls = {};
  function makeDots() { dots.textContent = ''; dotEls = {}; R.order.forEach((p, i) => { const n = text[R.id].parts[p].name, b = el('button', 'itm-dot', String(i + 1)); b.type = 'button'; b.setAttribute('aria-label', n); b.dataset.name = n; b.tabIndex = -1; b.onclick = () => pick(p); dots.append(b); dotEls[p] = b; }); }
  function placeDots() {
    const show = S.mode === 'apart' && R.ex > 0.55; dots.classList.toggle('on', show); if (!show) return; const at = [];
    for (const p of R.order) {
      const A = R.m.anchors[R.def.parts[p].dot]; A.obj.updateWorldMatrix(true, false); const s = R.st.project(A.obj.localToWorld(v.copy(A.at))) || [-99, -99], q = [s[0], s[1]];
      for (let n = 0; n < 6; n++) { const hit = at.find((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < 33); if (!hit) break; q[0] = hit[0] + (q[0] >= hit[0] ? 34 : -34); }
      at.push(q); dotEls[p].style.transform = `translate(${q[0]}px,${q[1]}px)`;
    }
  }

  // ---- state changes
  for (const id in text) { const b = el('button', '', text[id].name); b.type = 'button'; b.dataset.id = id; b.onclick = () => choose(id); tabs.append(b); }
  function choose(id, first) {
    if (S.dev === id) return; S.auto = null; S.dev = id; S.part = null; S.mode = 'whole'; S.amount = 0; ready = false; ui.classList.remove('ready');
    $$('button', tabs).forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === id));
    // two frames, so the reader sees which robot is coming before the page is busy building it
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (S.dev !== id) return; build(id);
      list.textContent = ''; const ol = el('ol'); list.append(ol);
      R.order.forEach((p, i) => { const li = el('li'), b = el('button'); b.type = 'button'; b.append(el('i', '', String(i + 1)), el('span', '', text[id].parts[p].name)); b.dataset.p = p; b.onclick = () => pick(p); li.append(b); ol.append(li); });
      makeDots(); sync(); resize(); aim(true);
    }));
    if (!first) try { history.replaceState(null, '', '#' + id); } catch { /* a page shown inside another may not change its address */ }
  }
  function pick(p) { S.auto = null; S.part = p; S.mode = 'part'; sync(); aim(); }
  function whole() { S.auto = null; S.part = null; S.mode = 'whole'; S.amount = 0; sync(); aim(); }
  function apart(k) { const was = S.mode; S.part = null; S.amount = k; S.mode = k > 0.004 ? 'apart' : 'whole'; sync(); if (was !== S.mode) aim(); else wake(); }
  function sync() {
    if (!R) return; const T = text[S.dev], i = R.order.indexOf(S.part);
    $$('button', list).forEach((b) => { const on = b.dataset.p === S.part; b.setAttribute('aria-current', on); if (on) b.closest('ol').scrollTo({left: b.offsetLeft - 40, behavior: 'smooth'}); });
    card.textContent = ''; for (const c of (S.part ? T.parts[S.part].node : T.intro).childNodes) card.append(c.cloneNode(true)); card.scrollTop = 0;
    $('.itm-count', ui).textContent = S.part ? `${i + 1} of ${R.order.length}` : `${R.order.length} parts`;
    $('.itm-prev', ui).disabled = !S.part; $('.itm-next', ui).textContent = S.part ? (i === R.order.length - 1 ? 'Put it together' : 'Next') : 'Start with part 1';
    mainB.textContent = S.mode === 'whole' ? 'Take it apart' : 'Put it together'; if (S.mode !== 'part') range.value = Math.round(S.amount * 100);
    runB.textContent = S.run ? 'Pause' : 'Run it'; runB.setAttribute('aria-pressed', S.run); wake();
  }
  const step = (n) => { const i = R.order.indexOf(S.part) + n; if (i >= R.order.length || i < 0) whole(); else pick(R.order[i]); };
  $('.itm-prev', ui).onclick = () => step(-1); $('.itm-next', ui).onclick = () => step(1);
  mainB.onclick = () => { if (S.mode !== 'whole') return whole(); S.auto = {from: performance.now(), ms: calm.matches ? 1 : 2600}; apart(0.02); };
  range.oninput = () => { S.auto = null; apart(range.value / 100); };
  runB.onclick = () => { S.run = !S.run; sync(); };

  // ---- hands: drag to turn, pinch or wheel to zoom, tap a part to open it
  function hands(canvas) {
    const pts = new Map(); let moved = 0, pinch = 0;
    canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; pinch = 0; });
    canvas.addEventListener('pointermove', (e) => {
      const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
      if (pts.size === 2) { const [a, b] = [...pts.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / q); pinch = q; moved = 99; return; }
      to.az -= dx * 0.35; cam.az -= dx * 0.35; to.el = clamp(to.el + dy * 0.25, -4, 75); cam.el = to.el; aim(false, true);
    });
    const up = (e) => { if (!pts.delete(e.pointerId)) return; pinch = 0; if (e.type === 'pointerup' && moved < 6) tap(e); };
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(clamp(e.deltaY, -60, 60) * 0.004)); }, {passive: false});
  }
  const ray = new THREE.Raycaster();
  function tap(e) {
    const r = R.canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), R.st.camera);
    const h = ray.intersectObject(R.m.root, true).find((x) => seen(x.object)); if (!h) return;
    R.moved ??= R.order.map((p) => [p, new Set(movedBy(p))]); pose();
    const hit = R.moved.filter(([, s]) => s.has(h.object)).sort((a, b) => a[1].size - b[1].size)[0]; if (hit) pick(hit[0]);
  }
  const zoom = (k) => { cam.zoomTo = clamp(cam.zoomTo * k, 0.45, 1.7); wake(); };
  ui.addEventListener('keydown', (e) => { if (e.key === 'Escape') whole(); });

  // ---- the clock: draw only while something moves
  let last = 0, awake = false, quiet = 0, ready = false;
  function wake() { quiet = 0; if (!awake && !document.hidden) { awake = true; last = performance.now(); requestAnimationFrame(frame); } }
  document.addEventListener('visibilitychange', wake);
  function frame(now) {
    if (!R || R.id !== S.dev) { awake = false; return; }
    const raw = now - last, dt = clamp(raw / 1000, 0, 0.05); last = now; let busy = false;
    if (S.auto) { const k = (now - S.auto.from) / S.auto.ms; S.amount = clamp(k, 0.02, 1); range.value = Math.round(S.amount * 100); if (k >= 1) S.auto = null; busy = true; }
    const go = (x, g, rate) => { if (Math.abs(g - x) < 0.001) return g; busy = true; return calm.matches ? g : x + (g - x) * (1 - Math.exp(-dt * rate)); };
    let most = 0; for (const p of R.order) { R.open[p] = go(R.open[p], goalOf(p), 3.4); most = Math.max(most, R.open[p]); }
    R.ex = go(R.ex, goalEx(), 5); R.beat = go(R.beat, goalBeat(), 4); most = Math.max(most, R.ex);
    if (S.run) { R.t += dt; R.spin += dt * (1 + 3 * most); R.spinA += dt * (1 + 5 * (R.open.abdomen || 0)); busy = true; }
    pose();
    const k = calm.matches ? 1 : 1 - Math.exp(-dt * 3.6); cam.az += (to.az - cam.az) * k; cam.el += (to.el - cam.el) * k; cam.d += (to.d - cam.d) * k; cam.t.lerp(to.t, k); cam.zoom += (cam.zoomTo - cam.zoom) * k;
    if (Math.abs(to.az - cam.az) + Math.abs(to.d - cam.d) + cam.t.distanceTo(to.t) + Math.abs(cam.zoomTo - cam.zoom) > 0.004) busy = true;
    R.st.frame({tx: cam.t.x, ty: cam.t.y, tz: cam.t.z, az: cam.az * D2R, el: cam.el * D2R, d: cam.d * cam.zoom, sx: view.x - size.w / 2, sy: view.y - size.h / 2}, {guides: 0});
    placeDots();
    if (!ready) { ready = true; ui.classList.add('ready'); times = []; }
    // a slower graphics chip: drop to the next lighter setting
    times.push(raw); if (times.length > 45) { const m = times.slice(10).sort((a, b) => a - b)[17]; times = []; if (m > 45 && level < LEVELS.length - 1) { level++; quality(); R.st.resize(size.w, size.h, Math.min(devicePixelRatio || 1, LEVELS[level].pr)); } }
    quiet = busy ? 0 : quiet + 1; awake = quiet < 8 && !document.hidden; if (awake) requestAnimationFrame(frame);
  }
  addEventListener('resize', resize); new ResizeObserver(resize).observe(ui);
  const want = location.hash.slice(1); choose(text[want] ? want : Object.keys(text)[0], true);
  addEventListener('hashchange', () => { const h = location.hash.slice(1); if (text[h]) choose(h, true); });
  window.__rob = {S, cam, to, view, size, get R() { return R; }, get level() { return level; }, pick, whole, apart, choose, seen, meshes};
}
