// Inside the Machine: invented medical devices that take themselves apart, one to a page. The page's own
// <section data-device> says which one; a page with several gets a switch at the top.
// The method (every part its own group, the whole pose a function of a few numbers, a camera of its own for every
// part) follows cutaway by Nyxera0x and whaleyxbt, MIT: https://github.com/Nyxera0x/cutaway
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {makeMaterials, D2R} from './shop.js';
import {buildPump} from './pump.js';
import {buildCT} from './ct.js';

const root = document.getElementById('itm');
const $ = (s, e = root) => e.querySelector(s), $$ = (s, e = root) => [...e.querySelectorAll(s)];
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const calm = matchMedia('(prefers-reduced-motion: reduce)');

function webgl() { try { const c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch { return false; } }
if (root && webgl()) start();

function start() {
  // ---- the words come from the page itself, so there is one copy of them
  const text = {};
  for (const sec of $$('[data-device]')) {
    const id = sec.dataset.device;
    text[id] = {name: sec.dataset.name, intro: $('.itm-intro', sec), parts: Object.fromEntries($$('[data-part]', sec).map((li) => [li.dataset.part, {name: $('h3', li).textContent, node: li}]))};
  }
  document.documentElement.classList.add('itm-on');
  const S = {dev: null, part: null, mode: 'whole', amount: 0, run: !calm.matches, tour: 0};

  // ---- the page round the machine
  const ui = el('div', 'itm-ui');
  ui.innerHTML = `<div class="itm-stage"><canvas></canvas><div class="itm-dots"></div></div>
    <div class="itm-tabs" role="group" aria-label="Choose a device"></div>
    <nav class="itm-list" aria-label="Parts"></nav>
    <div class="itm-card" aria-live="polite"><div class="itm-card-in"></div><div class="itm-step"><button type="button" class="itm-prev">Previous</button><span class="itm-count"></span><button type="button" class="itm-next">Next</button></div></div>
    <div class="itm-bar"><button type="button" class="itm-main"></button><label class="itm-range"><span>Together</span><input type="range" min="0" max="100" value="0" aria-label="How far apart the parts are"><span>Apart</span></label><button type="button" class="itm-run"></button></div>`;
  root.append(ui);
  const canvas = $('canvas', ui), dots = $('.itm-dots', ui), list = $('.itm-list', ui), card = $('.itm-card-in', ui), range = $('input', ui), mainB = $('.itm-main', ui), runB = $('.itm-run', ui);

  // ---- the studio
  const renderer = new THREE.WebGLRenderer({canvas, antialias: true, powerPreference: 'high-performance'});
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#ECE9F7');
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 0.78; pm.dispose();
  const sun = new THREE.DirectionalLight('#fff', 2.1); sun.position.set(4, 9, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, {left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30}); scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight('#cfc2ff', 1.1); rim.position.set(-7, 4, -6); scene.add(rim);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 64).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({color: '#2a1a6b', opacity: 0.2})); floor.receiveShadow = true; scene.add(floor);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 120);
  const M = makeMaterials(), built = {}, make = {pump: buildPump, ct: buildCT};
  const device = (id) => {
    if (built[id]) return built[id];
    const d = make[id](M); scene.add(d.root); d.root.visible = false; d.open = {}; d.clock = 0; d.order.forEach((p) => (d.open[p] = 0));
    d.root.traverse((o) => { if (o.isMesh) for (const p in d.parts) if (d.parts[p].groups.some(({g}) => { let q = o; while (q) { if (q === g) return true; q = q.parent; } return false; })) o.userData.part = p; });
    return (built[id] = d);
  };

  // ---- the pose: how far each part is out, 0 to 1
  const goal = (d, p) => {
    if (S.mode === 'apart') { const n = d.order.length, i = d.order.indexOf(p), a = (i / n) * 0.45; return ease((S.amount - a) / 0.55); }
    if (S.mode === 'part') return p === S.part || (d.needs[S.part] || []).includes(p) ? 1 : 0;
    return 0;
  };
  // a part seen from behind asks the pieces between it and the camera to step aside (out2)
  const way = (q) => (S.mode === 'part' && q.out2 && q.out2[S.part]) || q.out;
  function pose(d, settled) {
    for (const p in d.parts) for (const q of d.parts[p].groups) {
      const {g, turn} = q, k = ease(d.open[p]);
      g.position.copy(settled ? way(q) : (q.now ??= q.out.clone())).multiplyScalar(k);
      if (g.userData.hinge) g.userData.hinge.node.rotation.y = (turn || 0) * ease(d.open[p] * 1.6) * 0.62;
    }
  }
  const tmp = new THREE.Box3(), v = new THREE.Vector3();
  function boxesOf(d, ids) { // where the parts will be once everything has settled; for the slider, at its far end
    const keep = {...d.open}, amount = S.amount; if (S.mode === 'apart') S.amount = 1;
    for (const p of d.order) d.open[p] = goal(d, p);
    S.amount = amount;
    pose(d, true); d.root.updateMatrixWorld(true);
    const out = ids.flatMap((id) => d.parts[id].groups.map(({g}) => new THREE.Box3().setFromObject(g)));
    d.open = keep; pose(d); return out;
  }

  // ---- the camera: angles, a target and a distance, all eased
  const cam = {az: 30, el: 12, d: 14, t: new THREE.Vector3(), zoom: 1}, to = {az: 30, el: 12, d: 14, t: new THREE.Vector3()};
  const view = {x: 0, y: 0, w: 1, h: 1}; // the free part of the canvas, clear of the cards
  let boxes = [];
  function aim(instant, turning) { // turning: a hand is on the machine, so keep its angle and only refit the distance
    const d = built[S.dev]; let ids = d.order, a = d.home;
    if (S.mode === 'part') { ids = [S.part]; const w = d.parts[S.part].view || [30, 12]; a = {az: w[0], el: w[1]}; } else if (S.mode === 'apart') a = d.apart;
    if (S.mode === 'apart' && view.w < view.h * 1.5) a = {az: a.az - 24, el: a.el + 6}; // a narrow screen: look more along the machine
    if (turning) a = {az: to.az, el: to.el}; else { to.az = a.az; to.el = a.el; boxes = boxesOf(d, ids); }
    // fit every part's own box as seen from this side, with perspective, so the machine fills the free space
    const dir = dirOf(a.az, a.el), rt = v.set(0, 1, 0).cross(dir).normalize().clone(), u2 = dir.clone().cross(rt), C = [];
    for (const b of boxes) for (let i = 0; i < 8; i++) { v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z); C.push([v.dot(rt), v.dot(u2), v.dot(dir)]); }
    const tan = Math.tan((camera.fov / 2) * D2R), pad = S.mode === 'part' ? 1.45 : 1.1, tx = (tan * view.w / size.h) / pad, dotRoom = S.mode === 'apart' ? 32 : 0, ty = (tan * (view.h - dotRoom) / size.h) / pad;
    let cx = 0, cy = 0, D = 0; const mid = C.reduce((q, c) => q + c[2], 0) / C.length;
    for (let n = 0; n < 6; n++) { // settle the centre and the distance together
      let l = [1e9, 0], r = [-1e9, 0], lo = [1e9, 0], hi = [-1e9, 0]; D = 0;
      for (const [x, y, z] of C) { const X = (x - cx) / tx, Y = (y - cy) / ty, w = z - mid; D = Math.max(D, Math.abs(X) + w, Math.abs(Y) + w); }
      for (const [x, y, z] of C) { const q = D - (z - mid), X = (x - cx) / q, Y = (y - cy) / q; if (X < l[0]) l = [X, q]; if (X > r[0]) r = [X, q]; if (Y < lo[0]) lo = [Y, q]; if (Y > hi[0]) hi = [Y, q]; }
      cx += ((l[0] + r[0]) / 2) * D; cy += ((lo[0] + hi[0]) / 2) * D;
    }
    cy += (dotRoom * tan * D) / size.h; // the numbers sit above the parts
    to.t.copy(rt.multiplyScalar(cx)).addScaledVector(u2, cy).addScaledVector(dir, mid); to.d = Math.max(D, S.mode === 'part' ? 3 : 4);
    // the shortest way round
    while (to.az - cam.az > 180) cam.az += 360; while (to.az - cam.az < -180) cam.az -= 360;
    if (!turning) cam.zoomTo = 1; if (instant) { Object.assign(cam, {az: to.az, el: to.el, d: to.d, zoom: 1}); cam.t.copy(to.t); }
    wake();
  }
  const dirOf = (az, elv) => new THREE.Vector3(Math.sin(az * D2R) * Math.cos(elv * D2R), Math.sin(elv * D2R), Math.cos(az * D2R) * Math.cos(elv * D2R));

  // ---- size: the machine sits in the space the cards leave free
  const size = {w: 1, h: 1};
  function resize() {
    const r = ui.getBoundingClientRect(); size.w = Math.max(1, r.width); size.h = Math.max(1, r.height);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(size.w, size.h, false);
    const css = getComputedStyle(ui), g = (n) => parseFloat(css.getPropertyValue(n)) || 0, L = g('--l'), Rr = g('--r'), T = g('--t'), B = g('--b') || size.h * g('--bf');
    view.w = size.w - L - Rr; view.h = size.h - T - B; view.x = L + view.w / 2; view.y = T + view.h / 2;
    camera.aspect = size.w / size.h; camera.setViewOffset(size.w, size.h, size.w / 2 - view.x, size.h / 2 - view.y, size.w, size.h); camera.updateProjectionMatrix();
    if (S.dev) aim(!ready);
  }

  // ---- dots on the parts while the machine is apart
  let dotEls = {};
  function makeDots(d) {
    dots.textContent = ''; dotEls = {};
    d.order.forEach((p, i) => { const b = el('button', 'itm-dot', String(i + 1)); b.type = 'button'; b.setAttribute('aria-label', text[d.id].parts[p].name); b.dataset.name = text[d.id].parts[p].name; b.tabIndex = -1; b.onclick = () => pick(p); dots.append(b); dotEls[p] = b; });
  }
  function placeDots(d) {
    const show = S.mode === 'apart' && S.amount > 0.55;
    dots.classList.toggle('on', show); if (!show) return;
const at = [];
    for (const p of d.order) {
      tmp.setFromObject(d.parts[p].groups[0].g); tmp.getCenter(v); v.y = tmp.max.y; v.project(camera);
      const q = [((v.x + 1) / 2) * size.w, ((1 - v.y) / 2) * size.h - 14];
      for (let n = 0; n < 6; n++) { const hit = at.find((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < 33); if (!hit) break; q[0] = hit[0] + (q[0] >= hit[0] ? 34 : -34); }
      at.push(q); dotEls[p].style.transform = `translate(${q[0]}px,${q[1]}px)`;
    }
  }

  // ---- state changes
  const tabs = $('.itm-tabs', ui), ids = Object.keys(text);
  if (ids.length < 2) { tabs.remove(); ui.classList.add('itm-one'); } // a page of its own for each device: no switch
  for (const id in text) { const b = el('button', '', text[id].name); b.type = 'button'; b.dataset.id = id; b.onclick = () => { stopTour(); choose(id); }; tabs.append(b); }
  function choose(id, instant) {
    if (S.dev) { built[S.dev].root.visible = false; built[S.dev].order.forEach((p) => (built[S.dev].open[p] = 0)); }
    S.dev = id; const d = device(id); d.root.visible = true; floor.position.y = d.floor;
    list.textContent = ''; const ol = el('ol'); list.append(ol);
    d.order.forEach((p, i) => { const li = el('li'), b = el('button'); b.type = 'button'; b.append(el('i', '', String(i + 1)), el('span', '', text[id].parts[p].name)); b.dataset.p = p; b.onclick = () => { stopTour(); pick(p); }; li.append(b); ol.append(li); });
    makeDots(d); S.part = null; S.mode = 'whole'; S.amount = 0; sync(); aim(true);
    if (!instant && ids.length > 1) history.replaceState(null, '', '#' + id);
  }
  function pick(p) { S.part = p; S.mode = 'part'; sync(); aim(); }
  function whole() { S.part = null; S.mode = 'whole'; S.amount = 0; sync(); aim(); }
  function apart(k) { const was = S.mode; S.part = null; S.amount = k; S.mode = k > 0.004 ? 'apart' : 'whole'; sync(); if (was !== S.mode) aim(); else wake(); }
  function sync() {
    const d = built[S.dev], T = text[S.dev], i = d.order.indexOf(S.part);
    $$('button', tabs).forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === S.dev));
    $$('button', list).forEach((b) => { const on = b.dataset.p === S.part; b.setAttribute('aria-current', on); if (on) { const o = b.closest('ol'); o.scrollTo({left: b.offsetLeft - 40, behavior: 'smooth'}); } });
    card.textContent = ''; const src = S.part ? T.parts[S.part].node : T.intro;
    for (const c of src.childNodes) card.append(c.cloneNode(true)); card.parentNode.scrollTop = 0; card.scrollTop = 0;
    $('.itm-count', ui).textContent = S.part ? `${i + 1} of ${d.order.length}` : `${d.order.length} parts`;
    $('.itm-prev', ui).disabled = !S.part; $('.itm-next', ui).textContent = S.part ? (i === d.order.length - 1 ? 'Put it together' : 'Next') : 'Start with part 1';
    mainB.textContent = S.mode === 'whole' ? 'Take it apart' : 'Put it together'; range.value = S.mode === 'part' ? range.value : Math.round(S.amount * 100);
    ui.dataset.mode = S.mode; runB.textContent = S.run ? 'Pause' : 'Run it'; runB.setAttribute('aria-pressed', S.run); wake();
  }
  const stopTour = () => { S.auto = null; };
  const step = (n) => { const d = built[S.dev], i = d.order.indexOf(S.part) + n; if (i >= d.order.length || i < 0) whole(); else pick(d.order[i]); };
  $('.itm-prev', ui).onclick = () => step(-1); $('.itm-next', ui).onclick = () => step(1);
  mainB.onclick = () => { stopTour(); if (S.mode !== 'whole') return whole(); S.auto = {from: performance.now(), ms: calm.matches ? 1 : 2600}; apart(0.02); };
  range.oninput = () => { stopTour(); apart(range.value / 100); };
  runB.onclick = () => { S.run = !S.run; sync(); };

  // ---- hands: drag to turn, pinch or wheel to zoom, tap a part to open it
  const pts = new Map(); let moved = 0, pinch = 0;
  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; pinch = 0; });
  canvas.addEventListener('pointermove', (e) => {
    const p = pts.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
    if (pts.size === 2) { const [a, b] = [...pts.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / q); pinch = q; moved = 99; return; }
    to.az -= dx * 0.35; cam.az -= dx * 0.35; to.el = clamp(to.el + dy * 0.25, -12, 75); cam.el = to.el; aim(false, true);
  });
  const up = (e) => { if (!pts.delete(e.pointerId)) return; pinch = 0; if (e.type === 'pointerup' && moved < 6) { const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera); const h = ray.intersectObject(built[S.dev].root, true).find((x) => x.object.userData.part && x.object.visible); if (h) { stopTour(); pick(h.object.userData.part); } } };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  const ray = new THREE.Raycaster();
  const zoom = (k) => { cam.zoomTo = clamp((cam.zoomTo || 1) * k, 0.45, 1.7); wake(); };
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(clamp(e.deltaY, -60, 60) * 0.004)); }, {passive: false});
  ui.addEventListener('keydown', (e) => { if (e.key === 'Escape') whole(); });

  // ---- the clock: draw only while something moves
  let last = 0, awake = false, quiet = 0, ready = false;
  function wake() { quiet = 0; if (!awake && !document.hidden) { awake = true; last = performance.now(); requestAnimationFrame(frame); } }
  document.addEventListener('visibilitychange', wake);
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; const d = built[S.dev]; let busy = false;
    if (S.auto) { const k = (now - S.auto.from) / S.auto.ms; S.amount = clamp(k, 0.02, 1); range.value = Math.round(S.amount * 100); if (k >= 1) S.auto = null; busy = true; }
    const snap = calm.matches ? 1 : 1 - Math.exp(-dt * 5.2); let most = 0;
    for (const p of d.order) { const g = goal(d, p), x = d.open[p]; d.open[p] = Math.abs(g - x) < 0.0008 ? g : x + (g - x) * snap; if (d.open[p] !== g) busy = true; most = Math.max(most, d.open[p]);
      for (const q of d.parts[p].groups) { const w = way(q); q.now ??= q.out.clone(); if (x < 0.01) q.now.copy(w); else if (q.now.distanceTo(w) > 0.002) { q.now.lerp(w, snap); busy = true; } } }
    pose(d);
    const k = calm.matches ? 1 : 1 - Math.exp(-dt * 3.6); cam.az += (to.az - cam.az) * k; cam.el += (to.el - cam.el) * k; cam.d += (to.d - cam.d) * k; cam.t.lerp(to.t, k); cam.zoom += ((cam.zoomTo || 1) - cam.zoom) * k;
    if (Math.abs(to.az - cam.az) + Math.abs(to.d - cam.d) + cam.t.distanceTo(to.t) + Math.abs((cam.zoomTo || 1) - cam.zoom) > 0.004) busy = true;
    // the machine's own motion; a CT ring parks before it is opened
    const still = d.homeAt && most > 0.01;
    if (still) { const h = d.homeAt(d.clock); d.clock += (h - d.clock) * snap; if (Math.abs(h - d.clock) > 0.0005) busy = true; else d.clock = h; } else if (S.run) { d.clock += dt * (d.id === 'ct' ? 0.42 : 0.5); busy = true; }
    d.tick(d.clock, most, S.run);
    camera.position.copy(dirOf(cam.az, cam.el)).multiplyScalar(cam.d * cam.zoom).add(cam.t); camera.position.y = Math.max(camera.position.y, d.floor + 0.25); camera.lookAt(cam.t);
    sun.target.position.copy(cam.t);
    renderer.render(scene, camera); placeDots(d);
    if (!ready) { ready = true; ui.classList.add('ready'); }
    quiet = busy ? 0 : quiet + 1; awake = quiet < 8 && !document.hidden; if (awake) requestAnimationFrame(frame);
  }
  addEventListener('resize', resize); new ResizeObserver(resize).observe(ui);
  S.dev = null; const want = location.hash.slice(1); choose(text[want] ? want : ids[0], true); resize(); aim(true);
  addEventListener('hashchange', () => { const h = location.hash.slice(1); if (text[h] && h !== S.dev) choose(h, true); });
  window.__itm = {wake, S, cam, to, pick, whole, apart, choose, built, frame, camera, view, size};
}
