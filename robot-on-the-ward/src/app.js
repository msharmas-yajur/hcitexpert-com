// SPDX-License-Identifier: CERN-OHL-S-2.0
// Robot on the Ward: Asimov 1, the open source humanoid by Menlo Research, comes apart, then does eight jobs in a clinic
// and on a ward. Its parts are the maker's: https://github.com/asimovinc/asimov-1 (CERN-OHL-S-2.0, see NOTICE.txt).
// The look, the shape kit, the studio light and the method (every part its own group, the whole pose a function of a few
// numbers, a camera of its own for every part) follow cutaway, MIT, Copyright (c) 2026 Nyxera0x, Copyright (c) 2026
// whaleyxbt: https://github.com/Nyxera0x/cutaway. The words live in the page.
import * as THREE from 'three';
import { buildRobot, clamp, smooth } from './robot.js';
import { studio, softbox, PAPER } from './studio.js';
import { Room, JOBS, LIMITS, W, D } from './places.js';
import { Drive } from './drive.js';

const root = document.getElementById('rw'), R = Math.PI / 180;
const $ = (s, e = root) => e.querySelector(s), $$ = (s, e = root) => [...e.querySelectorAll(s)];
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function webgl() { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } }
const page = document.documentElement;
if (root && webgl()) start().catch(() => { page.classList.remove('rw-on'); const w = $('.rw-wait'); if (w) w.hidden = true; }); // with no model the text stays

/** the model's two files, next to this script; a page that carries them itself puts them in window.__asimov */
async function model() {
  if (window.__asimov) return window.__asimov;
  const get = async (n, kind) => { const q = await fetch(new URL(n, import.meta.url)); if (!q.ok) throw new Error(n); return q[kind](); };
  return Promise.all([get('asimov-1.json', 'json'), get('asimov-1.bin', 'arrayBuffer')]);
}

async function start() {
  page.classList.add('rw-on'); const wait = el('p', 'rw-wait', 'Loading the robot, about 2 MB'); wait.setAttribute('role', 'status'); root.append(wait);
  const [data, bin] = await model(); wait.hidden = true;
  const text = {}; // tab -> {name, intro, items: {id: {name, node}}, order}
  for (const s of $$('[data-tab]')) { const li = $$('[data-item]', s); text[s.dataset.tab] = { name: s.dataset.name, intro: $('.rw-intro', s), order: li.map((l) => l.dataset.item), items: Object.fromEntries(li.map((l) => [l.dataset.item, { name: $('h3', l).textContent, node: l }])) }; }
  const S = { tab: null, item: null, amount: 0, mode: 'whole', run: !calm.matches, walk: false, driver: 'person', t: 0, reach: 1 };

  const ui = el('div', 'rw-ui');
  ui.innerHTML = `<div class="rw-stage"><canvas></canvas><div class="rw-tags"></div><div class="rw-dots"></div><p class="rw-say" role="status"></p><div class="rw-eye"><span>What the robot sees</span></div><div class="rw-stick" role="img" aria-label="Drag to steer. On a keyboard, use W, A, S and D or the arrow keys."><i></i></div></div>
    <div class="rw-tabs" role="group" aria-label="Choose a view"></div>
    <nav class="rw-list" aria-label="In this view"></nav>
    <div class="rw-card" aria-live="polite"><div class="rw-card-in"></div><div class="rw-step"><button type="button" class="rw-prev">Previous</button><span class="rw-count"></span><button type="button" class="rw-next">Next</button></div></div>
    <div class="rw-bar"><button type="button" class="rw-main"></button><label class="rw-range"><input type="range" min="0" max="100" value="0" aria-label="How far apart the parts are"></label><button type="button" class="rw-run"></button><div class="rw-seg" role="group" aria-label="Who drives the robot"><span>Driver</span><button type="button" data-k="person">Person</button><button type="button" data-k="software">Software</button></div><button type="button" class="rw-halt">Stop</button><button type="button" class="rw-again">Start again</button><span class="rw-keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or arrow keys</span></div>`;
  root.append(ui);
  const canvas = $('canvas', ui), dots = $('.rw-dots', ui), tags = $('.rw-tags', ui), list = $('.rw-list', ui), card = $('.rw-card-in', ui), range = $('input', ui), mainB = $('.rw-main', ui), runB = $('.rw-run', ui);

  // ---- the studio
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const { scene, sun, rim, fill, floor, look } = studio(renderer);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 120);
  const bot = buildRobot(data, bin), openNow = Object.fromEntries(bot.order.map((p) => [p, 0])); scene.add(bot.root); for (const m of [bot.M.lens, bot.M.lensGlass]) m.envMap = softbox(renderer);
  const say = $('.rw-say', ui), eyeBox = $('.rw-eye', ui), stick = $('.rw-stick', ui), knob = $('i', stick), halt = $('.rw-halt', ui), again = $('.rw-again', ui), seg = $('.rw-seg', ui), input = { f: 0, t: 0 }, keys = new Set(), pad = { x: 0, y: 0 };
  const eyeCam = new THREE.PerspectiveCamera(58, 4 / 3, 0.04, 40), drives = {}, driving = () => S.tab === 'drive', drive = () => (drives[S.item] ??= (() => { const d = new Drive(S.item); scene.add(d.g); return d; })());
  const rooms = {}, lim = {}, spots = { clinic: [], ward: [] };
  const placeOf = (tab) => { // the four rooms of a place, laid out two by two
    if (spots[tab].length) return spots[tab];
    text[tab].order.forEach((id, i) => { const r = (rooms[id] = new Room(id)); r.home = new THREE.Vector3((i % 2 ? 0.5 : -0.5) * (W + 0.5), 0, (i > 1 ? 0.5 : -0.5) * (D + 0.5)); r.g.visible = false; scene.add(r.g); spots[tab].push(r); }); return spots[tab];
  };
  const limit = (id) => { if (!lim[id]) { lim[id] = new THREE.Group(); LIMITS[id].build(lim[id]); lim[id].visible = false; scene.add(lim[id]); } return lim[id]; };

  // ---- the camera: fit a set of boxes into the free part of the canvas
  const cam = { az: 30, el: 12, d: 6, t: new THREE.Vector3(0, 0.8, 0), zoom: 1, zoomTo: 1 }, to = { az: 30, el: 12, d: 6, t: new THREE.Vector3() }, view = { x: 0, y: 0, w: 1, h: 1 }, size = { w: 1, h: 1 }, v = new THREE.Vector3(), tmp = new THREE.Box3();
  const dirOf = (az, e) => new THREE.Vector3(Math.sin(az * R) * Math.cos(e * R), Math.sin(e * R), Math.cos(az * R) * Math.cos(e * R));
  const B3 = (a, b, h, c, d) => new THREE.Box3(new THREE.Vector3(a, 0, c), new THREE.Vector3(b, h, d));
  let boxes = [], padd = 1.08, head = 0, span = [-1e9, 1e9];
  const goal = (p) => { if (S.mode === 'apart') { const n = bot.order.length, a = (bot.order.indexOf(p) / n) * 0.4; return smooth((S.amount - a) / 0.6); } return S.tab === 'robot' && S.mode === 'part' && (p === S.item || (bot.needs[S.item] || []).includes(p)) ? 1 : 0; };
  const reach = () => (S.mode === 'apart' ? 0.6 : 1); // each part opens fully on its own, less far when all are apart
  const settle = (o, apart) => { const k = bot.S, keep = [k.apart, k.go, k.grip, k.yaw, k.point, k.nod]; Object.assign(k, { apart, go: 0, grip: 0, yaw: 0, point: 0, nod: 0 }); bot.pose(); bot.root.updateMatrixWorld(true); bot.open(o, reach()); bot.root.updateMatrixWorld(true); return () => { [k.apart, k.go, k.grip, k.yaw, k.point, k.nod] = keep; bot.pose(); bot.root.updateMatrixWorld(true); bot.open(openNow, S.reach); }; };
  const low = (p) => p === 'legs' || p === 'feet'; // these need the body lifted
  const shown = (p) => bot.parts[p].groups.filter(({ side }) => S.mode !== 'part' || side !== 1 || !bot.pairs.includes(p)); // of a pair the camera shows the left one
  function choose() { // which boxes to show, and from where
    head = 0; padd = 1.08; span = [-1e9, 1e9];
    if (S.tab === 'robot') {
      bot.root.position.set(0, 0, 0); bot.root.rotation.y = 0; const am = S.amount; if (S.mode === 'apart') S.amount = 1; const o = Object.fromEntries(bot.order.map((p) => [p, goal(p)])); S.amount = am;
      const undo = settle(o, S.mode === 'whole' ? 0 : S.mode === 'apart' || low(S.item) ? 1 : 0), ids = S.mode === 'part' ? [S.item] : bot.order;
      boxes = ids.flatMap((p) => shown(p).map(({ g }) => new THREE.Box3().setFromObject(g))); undo();
      if (S.mode === 'part') { [to.az, to.el] = bot.view[S.item]; padd = ['arms', 'legs', 'shell'].includes(S.item) ? 1.15 : 1.35; } else if (S.mode === 'apart') { [to.az, to.el] = view.w < view.h * 1.1 ? [30, 12] : [40, 12]; head = 34; } else [to.az, to.el] = [28, 9];
    } else if (S.tab === 'limits') { const L = LIMITS[S.item] || { box: [-0.45, 0.45, 1.27, -0.3, 0.3], az: 28, el: 9 }; boxes = [B3(...L.box), ...(L.also ? [B3(...L.also)] : [])]; to.az = L.az; to.el = L.el; if (L.labels) head = 12; }
    else { const m = 0.14; to.az = 24; to.el = S.item ? 33 : 42; span = [-40, 70]; head = driving() ? 30 : 12; boxes = S.item ? [B3(-W / 2 - m, W / 2 + m, 1.72, -D / 2 - m, D / 2 + m)] : [B3(-W - 0.25 - m, W + 0.25 + m, 1.4, -D - 0.25 - m, D + 0.25 + m)]; }
  }
  function aim(instant, turning) {
    if (!turning) choose();
    const dir = dirOf(to.az, to.el), rt = new THREE.Vector3(0, 1, 0).cross(dir).normalize(), up = dir.clone().cross(rt), C = [];
    for (const b of boxes) for (let i = 0; i < 8; i++) { v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z); C.push([v.dot(rt), v.dot(up), v.dot(dir)]); }
    const tan = Math.tan((camera.fov / 2) * R), tx = (tan * view.w / size.h) / padd, ty = (tan * Math.max(40, view.h - head) / size.h) / padd, m0 = C.reduce((q, c) => q + c[2], 0) / C.length; let cx = 0, cy = 0, dist = 0;
    for (let n = 0; n < 8; n++) { // settle the centre and the distance together
      let l = [1e9, 0], r = [-1e9, 0], lo = [1e9, 0], hi = [-1e9, 0]; dist = 0;
      for (const [x, y, z] of C) dist = Math.max(dist, Math.abs(x - cx) / tx + z - m0, Math.abs(y - cy) / ty + z - m0);
      for (const [x, y, z] of C) { const q = dist - (z - m0), a = (x - cx) / q, b = (y - cy) / q; if (a < l[0]) l = [a, q]; if (a > r[0]) r = [a, q]; if (b < lo[0]) lo = [b, q]; if (b > hi[0]) hi = [b, q]; }
      cx += ((l[0] + r[0]) / 2) * dist; cy += ((lo[0] + hi[0]) / 2) * dist;
    }
    cy += (head * tan * dist) / size.h; to.t.copy(rt.multiplyScalar(cx)).addScaledVector(up, cy).addScaledVector(dir, m0); to.d = Math.max(dist, 0.32);
    while (to.az - cam.az > 180) cam.az += 360; while (to.az - cam.az < -180) cam.az -= 360;
    if (!turning) cam.zoomTo = 1; if (instant) { Object.assign(cam, { az: to.az, el: to.el, d: to.d, zoom: 1 }); cam.t.copy(to.t); }
    wake();
  }
  function light() { const big = S.tab === 'clinic' || S.tab === 'ward' || driving(), s = !big ? 2.6 : S.item ? 4.4 : 8, c = sun.shadow.camera; sun.position.set(big ? 5 : 3, big ? 12 : 7, big ? 8 : 5.5); sun.target.position.set(0, 0, big ? 0 : 0.3); Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 0.5, far: 32 }); c.updateProjectionMatrix(); }
  function resize() {
    const r = ui.getBoundingClientRect(); size.w = Math.max(1, r.width); size.h = Math.max(1, r.height); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(size.w, size.h, false);
    const css = getComputedStyle(ui), g = (n) => parseFloat(css.getPropertyValue(n)) || 0, L = g('--l'), Rr = g('--r'), T = g('--t'), Bt = g('--b') || size.h * g('--bf');
    view.w = size.w - L - Rr; view.h = size.h - T - Bt; view.x = L + view.w / 2; view.y = T + view.h / 2;
    camera.aspect = size.w / size.h; camera.setViewOffset(size.w, size.h, size.w / 2 - view.x, size.h / 2 - view.y, size.w, size.h); camera.updateProjectionMatrix(); if (S.tab) aim(!ready);
  }

  // ---- numbers on parts and rooms, and name tags
  let dotEls = [], tagEls = [];
  const screenAt = (p) => { v.copy(p).project(camera); return [((v.x + 1) / 2) * size.w, ((1 - v.y) / 2) * size.h]; };
  function marks() {
    dots.textContent = ''; tags.textContent = ''; dotEls = []; tagEls = []; const T = text[S.tab];
    if (S.tab !== 'limits' && !driving()) T.order.forEach((id, i) => { const b = el('button', 'rw-dot', String(i + 1)); b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-label', T.items[id].name); b.dataset.name = T.items[id].name; b.onclick = () => pick(id); dots.append(b); dotEls.push([id, b]); });
    const L = driving() ? drive().d.labels : S.tab === 'limits' ? LIMITS[S.item]?.labels : S.item && JOBS[S.item]?.labels; for (let [t, at] of L || []) { if (at === 'driver' && S.driver === 'software') [t, at] = ['Control software', 'console']; const e = el('span', 'rw-tag', t); tags.append(e); tagEls.push([e, at]); }
  }
  function placeMarks() {
    const rob = S.tab === 'robot', show = rob ? S.mode === 'apart' && S.amount > 0.55 : S.tab !== 'limits' && !driving() && !S.item; dots.classList.toggle('on', show);
    if (show) { const at = []; for (const [id, b] of dotEls) { if (rob) { const q = bot.parts[id].groups.find((k) => k.side === (bot.pairs.includes(id) ? 0 : null)); tmp.setFromObject(q.g); tmp.getCenter(v); v.y = tmp.max.y; } else v.copy(rooms[id].home).add(W3); const q = screenAt(v); if (rob) { q[1] -= 14; for (let n = 0; n < 6; n++) { const hit = at.find((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < 32); if (!hit) break; q[0] = hit[0] + (q[0] >= hit[0] ? 33 : -33); } } at.push(q); b.style.transform = `translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`; } }
    const x0 = view.x - view.w / 2 + 6, x1 = view.x + view.w / 2 - 6, y0 = view.y - view.h / 2 + 4, y1 = view.y + view.h / 2 - 4, set = [];
    for (const [e, at] of tagEls) { let on = true; if (Array.isArray(at)) v.set(...at); else { const o = (driving() ? drive() : rooms[S.item]).a[at]; on = o.visible && o.scale.x > 0.5; v.copy(o.position); v.y += 1.76; } e.style.opacity = on ? 1 : 0; if (!on) continue;
      let [x, y] = screenAt(v); const w = e.offsetWidth, h = e.offsetHeight; x = clamp(x - w / 2, x0, x1 - w); y = clamp(y - h, y0, y1 - h); for (const o of set) if (x < o[0] + o[2] + 4 && x + w + 4 > o[0] && y < o[1] + h + 2 && y + h + 2 > o[1]) y = o[1] - h - 3 >= y0 ? o[1] - h - 3 : o[1] + h + 3; set.push([x, y, w]); e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
  }
  const W3 = new THREE.Vector3(-W / 2 + 0.35, 0.05, D / 2 - 0.35);

  // ---- state
  const tabsEl = $('.rw-tabs', ui); for (const id in text) { const b = el('button', '', text[id].name); b.type = 'button'; b.dataset.id = id; b.onclick = () => go(id); tabsEl.append(b); }
  function go(tab, item, instant) {
    const was = S.tab; S.tab = tab; S.auto = null; S.amount = 0; S.item = text[tab].items[item] ? item : tab === 'drive' ? text[tab].order[0] : null; S.mode = S.item ? 'part' : 'whole';
    if (was !== tab) { list.textContent = ''; const ol = el('ol'); list.append(ol); text[tab].order.forEach((p, i) => { const li = el('li'), b = el('button'); b.type = 'button'; b.append(el('i', '', String(i + 1)), el('span', '', text[tab].items[p].name)); b.dataset.p = p; b.onclick = () => pick(p); li.append(b); ol.append(li); }); }
    stage(was !== tab || instant); if (!instant) try { history.replaceState(null, '', '#' + tab + (S.item ? '-' + S.item : '')); } catch { /* a sandboxed frame has no address to change */ }
  }
  function stage(jump) { // show the right things, then point the camera
    const place = S.tab === 'clinic' || S.tab === 'ward'; if (place) placeOf(S.tab);
    for (const id in rooms) { const r = rooms[id], on = JOBS[id].place === S.tab && (!S.item || S.item === id); r.g.visible = on; r.driver(S.driver); r.g.position.copy(S.item ? ZERO : r.home); r.turn = {}; }
    for (const id in drives) drives[id].g.visible = false; keys.clear(); center(); for (const id in lim) lim[id].visible = false; if (S.tab === 'limits' && S.item) limit(S.item).visible = true;
    if (driving()) { const d = drive(); d.g.visible = true; d.reset(); }
    const r = place ? rooms[S.item || text[S.tab].order[0]] : driving() ? drive() : null, par = r ? r.g : scene; if (bot.root.parent !== par) par.add(bot.root);
    if (!r) { bot.root.position.set(0, 0, 0); bot.root.rotation.set(0, 0, 0); Object.assign(bot.S, { go: 0, grip: 0, tray: 0, limp: 0, point: 0, lean: 0, yaw: 0, nod: 0 }); }
    bot.S.limp = 0; bot.root.rotation.x = bot.root.rotation.z = 0; bot.mark(S.tab === 'limits' ? LIMITS[S.item]?.mark || [] : []);
    S.t = !place ? 0 : S.run ? 0 : JOBS[S.item || text[S.tab].order[0]].still; fresh = true; floor.visible = !place && !driving(); light(); look(!!place || driving()); bot.cheap(place || driving() || S.tab === 'limits' || S.weak); marks(); sync(); aim(jump);
  }
  const ZERO = new THREE.Vector3(); let fresh = true;
  const pick = (p) => { go(S.tab, p); };
  const whole = () => go(S.tab, null);
  function apart(k) { const was = S.mode; S.item = null; S.amount = k; S.mode = k > 0.004 ? 'apart' : 'whole'; if (was !== S.mode) { sync(); aim(); } else wake(); }
  function sync() {
    const T = text[S.tab], i = T.order.indexOf(S.item), rob = S.tab === 'robot', place = S.tab === 'clinic' || S.tab === 'ward';
    $$('button', tabsEl).forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === S.tab)); ui.dataset.tab = S.tab; ui.dataset.mode = S.mode;
    $$('button', list).forEach((b) => { const on = b.dataset.p === S.item; b.setAttribute('aria-current', on); if (on) { const o = b.closest('ol'); o.scrollTo({ left: b.offsetLeft - 40, behavior: 'smooth' }); } });
    card.textContent = ''; for (const c of (S.item ? T.items[S.item].node : T.intro).childNodes) card.append(c.cloneNode(true)); card.scrollTop = 0;
    const word = { robot: 'parts', clinic: 'jobs', ward: 'jobs', drive: 'tries', limits: 'limits' }[S.tab]; $('.rw-count', ui).textContent = S.item ? `${i + 1} of ${T.order.length}` : `${T.order.length} ${word}`;
    $('.rw-prev', ui).disabled = !S.item || (driving() && !i); const order = Object.keys(text), nx = order[order.indexOf(S.tab) + 1]; $('.rw-next', ui).textContent = !S.item ? 'Start' : i < T.order.length - 1 ? 'Next' : nx ? text[nx].name : 'Back to the robot';
    seg.hidden = !place; $$('button', seg).forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === S.driver)); halt.hidden = again.hidden = $('.rw-keys', ui).hidden = say.hidden = eyeBox.hidden = stick.hidden = !driving(); mainB.hidden = !rob; range.parentNode.hidden = !rob; mainB.textContent = S.mode === 'whole' ? 'Take it apart' : 'Put it together'; if (S.mode !== 'part') range.value = Math.round(S.amount * 100); else range.value = 0;
    runB.hidden = !place && !(rob && S.mode === 'whole'); runB.textContent = rob ? (S.walk ? 'Stop' : 'Walk') : S.run ? 'Pause' : 'Play'; wake();
  }
  function step(n) { const T = text[S.tab], i = T.order.indexOf(S.item) + n; if (i < 0 && driving()) return; if (i < 0) return whole(); if (i >= T.order.length) { const o = Object.keys(text), nx = o[o.indexOf(S.tab) + 1]; return go(nx || 'robot'); } pick(T.order[i]); }
  $('.rw-prev', ui).onclick = () => step(-1); $('.rw-next', ui).onclick = () => step(1);
  mainB.onclick = () => { if (S.mode !== 'whole') return whole(); S.walk = false; S.auto = { from: performance.now(), ms: calm.matches ? 1 : 2600 }; apart(0.02); };
  range.oninput = () => { S.auto = null; S.walk = false; apart(range.value / 100); };
  runB.onclick = () => { if (S.tab === 'robot') S.walk = !S.walk; else S.run = !S.run; sync(); };

  // ---- driving: keys, or the stick under a finger or the mouse
  const KEYS = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r' };
  addEventListener('keydown', (e) => { if (!driving() || !KEYS[e.code] || e.ctrlKey || e.metaKey || e.altKey) return; keys.add(e.code); e.preventDefault(); wake(); });
  addEventListener('keyup', (e) => { keys.delete(e.code); wake(); }); addEventListener('blur', () => { keys.clear(); center(); });
  let held = null; function center() { pad.x = pad.y = 0; knob.style.transform = ''; }
  const push = (e) => { const r = stick.getBoundingClientRect(), m = r.width / 2, x = (e.clientX - r.left - m) / m, y = (e.clientY - r.top - m) / m, q = Math.max(1, Math.hypot(x, y)); pad.x = x / q; pad.y = y / q; knob.style.transform = `translate(${(pad.x * m * 0.6).toFixed(1)}px,${(pad.y * m * 0.6).toFixed(1)}px)`; wake(); };
  stick.addEventListener('pointerdown', (e) => { held = e.pointerId; push(e); e.preventDefault(); try { stick.setPointerCapture(held); } catch { /* the pointer is already gone */ } }); stick.addEventListener('pointermove', (e) => { if (held === e.pointerId) push(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) stick.addEventListener(n, () => { held = null; center(); wake(); });
  function steer() { const on = (q) => [...keys].some((k) => KEYS[k] === q), dead = (x) => (Math.abs(x) < 0.18 ? 0 : x); input.f = clamp((on('f') ? 1 : 0) - (on('b') ? 1 : 0) - dead(pad.y), -1, 1); input.t = clamp((on('l') ? 1 : 0) - (on('r') ? 1 : 0) - dead(pad.x), -1, 1); }
  $$('button', seg).forEach((b) => (b.onclick = () => { S.driver = b.dataset.k; for (const id in rooms) rooms[id].driver(S.driver); marks(); sync(); }));
  halt.onclick = () => { drive().stop(); wake(); }; again.onclick = () => { drive().reset(); wake(); };
  function eyeView(d) { // a second, small picture from the robot's own camera
    const c = canvas.getBoundingClientRect(), r = eyeBox.getBoundingClientRect(); if (!r.width) return; bot.eye.getWorldPosition(v); eyeCam.position.copy(v); const q = new THREE.Vector3(1, 0, 0).applyQuaternion(bot.eye.getWorldQuaternion(new THREE.Quaternion())); eyeCam.lookAt(v.add(q)); eyeCam.aspect = r.width / r.height; eyeCam.updateProjectionMatrix();
    const x = r.left - c.left, y = c.bottom - r.bottom, t = d.thing.visible; bot.root.visible = d.near.visible = false; renderer.shadowMap.autoUpdate = false; renderer.setScissorTest(true); renderer.setScissor(x, y, r.width, r.height); renderer.setViewport(x, y, r.width, r.height); renderer.render(scene, eyeCam); renderer.setScissorTest(false); renderer.setViewport(0, 0, size.w, size.h); renderer.shadowMap.autoUpdate = true; bot.root.visible = true; d.thing.visible = t;
  }

  // ---- hands: drag to turn, pinch or wheel to zoom, tap to open
  const pts = new Map(), ray = new THREE.Raycaster(); let moved = 0, pinch = 0;
  const zoom = (k) => { cam.zoomTo = clamp(cam.zoomTo * k, 0.4, 1.7); wake(); };
  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; pinch = 0; });
  canvas.addEventListener('pointermove', (e) => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
    if (pts.size === 2) { const [a, b] = [...pts.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / q); pinch = q; moved = 99; return; }
    to.az = clamp(to.az - dx * 0.35, ...span); cam.az = to.az; to.el = clamp(to.el + dy * 0.25, span[1] > 1e8 ? -8 : 12, 80); cam.el = to.el; aim(false, true); });
  const up = (e) => { if (!pts.delete(e.pointerId)) return; pinch = 0; if (e.type !== 'pointerup' || moved > 6) return; const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera); const seen = (o) => { while (o) { if (!o.visible) return false; o = o.parent; } return true; };
    if (S.tab === 'robot') { const h = ray.intersectObject(bot.root, true).find((x) => x.object.userData.part && seen(x.object)); if (h) pick(h.object.userData.part); } else if (!S.item && S.tab !== 'limits' && !driving()) { const h = ray.intersectObjects(spots[S.tab].map((q) => q.g), true).find((x) => x.object.userData.job); if (h) pick(h.object.userData.job); } };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(clamp(e.deltaY, -60, 60) * 0.004)); }, { passive: false });
  ui.addEventListener('keydown', (e) => { if (e.key === 'Escape') whole(); });

  // ---- the clock: draw only while something moves
  let last = 0, awake = false, quiet = 0, ready = false, idle = 0;
  function wake() { quiet = 0; if (!awake && !document.hidden) { awake = true; last = performance.now(); requestAnimationFrame(frame); } }
  document.addEventListener('visibilitychange', wake);
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0, now - last) / 1000); last = now; let busy = false; const place = S.tab === 'clinic' || S.tab === 'ward', b = bot.S, snap = calm.matches ? 1 : 1 - Math.exp(-dt * 5.2), slow = calm.matches ? 1 : 1 - Math.exp(-dt * 2.6), near = (a, g, k = snap) => { if (Math.abs(g - a) < 0.0008) return g; busy = true; return a + (g - a) * k; };
    if (S.auto) { const k = (now - S.auto.from) / S.auto.ms; S.amount = clamp(k, 0.02, 1); range.value = Math.round(S.amount * 100); if (k >= 1) S.auto = null; busy = true; }
    S.reach = near(S.reach, reach()); let most = 0; for (const p of bot.order) { openNow[p] = near(openNow[p], goal(p), slow); most = Math.max(most, openNow[p]); }
    b.apart = near(b.apart, S.tab === 'robot' && (S.mode === 'apart' ? smooth(S.amount * 1.6) : low(S.item) ? 1 : 0));
    if (driving()) { const d = drive(); steer(); d.step(dt, input, bot); busy = !document.hidden; if (say.textContent !== d.say) say.textContent = d.say; say.dataset.mood = d.mood; halt.disabled = d.down; }
    else if (place) {
      const act = S.item || text[S.tab].order[0], dur = JOBS[act].dur; if (S.run) { S.t += dt; busy = true; if (S.t >= dur) { S.t -= dur; } }
      for (const r of spots[S.tab]) if (r.g.visible) r.play(r.id === act ? S.t : S.run ? S.t % r.j.dur : r.j.still, dt, r.id === act ? bot : null, fresh || !S.run);
      fresh = false;
    } else {
      idle += dt; b.tick = idle; const live = !calm.matches, go = S.tab === 'robot' && S.walk && S.mode === 'whole' ? 1 : 0; b.go = near(b.go, go); if (b.go > 0) { b.dist += dt * 0.45 * b.go; busy = true; }
      const L = S.tab === 'limits' && LIMITS[S.item]; b.tray = L && L.tray ? 1 : 0; b.grip = near(b.grip, b.tray); b.nod = near(b.nod, (L && L.nod) || 0); b.yaw = live && !L && S.mode === 'whole' ? 0.3 * Math.sin(idle * 0.7) : near(b.yaw, (L && L.yaw) || 0); if (live && !L && (S.mode === 'whole' || most > 0)) busy = true;
      const tip = L && S.item === 'fall' ? 1 : 0; bot.root.rotation.z = tip ? -(live ? 0.16 + 0.12 * Math.sin(idle * 0.9) : 0.24) * tip : 0; if (tip && live) busy = true;
    }
    bot.pose(); bot.root.updateMatrixWorld(true); bot.open(openNow, S.reach);
    const k = calm.matches ? 1 : 1 - Math.exp(-dt * 3.6); cam.az += (to.az - cam.az) * k; cam.el += (to.el - cam.el) * k; cam.d += (to.d - cam.d) * k; cam.t.lerp(to.t, k); cam.zoom += (cam.zoomTo - cam.zoom) * k;
    if (Math.abs(to.az - cam.az) + Math.abs(to.el - cam.el) + Math.abs(to.d - cam.d) + cam.t.distanceTo(to.t) + Math.abs(cam.zoomTo - cam.zoom) > 0.004) busy = true;
    camera.position.copy(dirOf(cam.az, cam.el)).multiplyScalar(cam.d * cam.zoom).add(cam.t); camera.position.y = Math.max(camera.position.y, 0.08); camera.lookAt(cam.t); camera.updateMatrixWorld();
    renderer.render(scene, camera); if (driving()) eyeView(drive()); placeMarks(); if (!ready) { ready = true; ui.classList.add('ready'); }
    quiet = busy ? 0 : quiet + 1; awake = quiet < 8 && !document.hidden; if (awake) requestAnimationFrame(frame);
  }
  const fromHash = () => { const [t, i] = location.hash.slice(1).split('-'); return text[t] ? [t, i] : ['robot']; };
  addEventListener('resize', resize); new ResizeObserver(resize).observe(ui); go(...((h) => [h[0], h[1], true])(fromHash())); resize(); aim(true);
  addEventListener('hashchange', () => { const [t, i] = fromHash(); if (t !== S.tab || (i || null) !== S.item) go(t, i, true); });
  window.__rw = { S, bot, rooms, drives, input, keys, cam, to, view, size, camera, renderer, scene, frame, go, pick, apart, text, aim, get boxes() { return boxes; }, seek(t) { S.t = t; S.run = false; fresh = true; sync(); } };
}
