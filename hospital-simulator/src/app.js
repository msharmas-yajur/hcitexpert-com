// The page: the story panel, the step track, the labels over the map, and the clock that drives everything.
import { createScene } from './scene.js';
import { DUR, STEPS, SOURCES, ENTRIES, ROOMS, MOVERS, BEDS, FLIGHT, clock, stepAt, landed, doing } from './data.js';

const root = document.getElementById('hospital-simulator'), q = new URLSearchParams(location.search);
const RATE = 0.7, FAST = 1.6; // film seconds per real second
const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const k of kids) if (k != null) e.append(k); return e; };
const attr = (e, o) => { for (const k in o) k === 'on' ? Object.entries(o.on).forEach(([n, f]) => e.addEventListener(n, f)) : e.setAttribute(k, o[k]); return e; };
const icon = (d, s = 20) => { const n = 'http://www.w3.org/2000/svg', v = document.createElementNS(n, 'svg'); for (const [k, x] of Object.entries({ viewBox: '0 0 24 24', width: s, height: s, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) v.setAttribute(k, x); const p = document.createElementNS(n, 'path'); p.setAttribute('d', d); v.append(p); return v; };
const I = { play: 'M7 4.5v15l12-7.5z', pause: 'M8 5v14M16 5v14', again: 'M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', map: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', close: 'M6 6l12 12M18 6L6 18', next: 'M9 5l7 7-7 7', back: 'M15 5l-7 7 7 7', follow: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3', check: 'M5 12.5l4.5 4.5L19 7.5', list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01' };
const button = (cls, label, ic, text, click) => attr(el('button', cls, ic && icon(ic), text && el('span', '', text)), { type: 'button', ...(text ? {} : { 'aria-label': label, title: label }), on: { click } });
const link = (text, href) => attr(el('a', '', text), /^https?:/.test(href) ? { href, target: '_blank', rel: 'noopener' } : { href });
const REPO = 'https://github.com/Nyxera0x/simulator';

const S = { t: 0, playing: !matchMedia('(prefers-reduced-motion: reduce)').matches && !q.has('still'), fast: false, step: -1, room: null, count: -1, done: false };
let scene = null; const wideScreen = matchMedia('(min-width: 900px)');
root.textContent = ''; root.classList.add('hs');

// ---------------------------------------------------------------- the frame
const canvas = attr(el('canvas', 'hs-canvas'), { tabindex: '0', role: 'img', 'aria-label': 'A toy hospital seen from above, with its roof off. Drag to move, scroll or pinch to zoom, click a person or a room.' });
const labels = attr(el('div', 'hs-labels'), { 'aria-hidden': 'true' }), info = attr(el('div', 'hs-info'), { role: 'status' }), toast = attr(el('div', 'hs-toast'), { 'aria-hidden': 'true' }), stage = el('div', 'hs-stage', canvas, labels, info, toast);
const day = el('b'), time = el('span'), stat = (name) => { const v = el('b'); return [el('div', 'hs-stat', el('small', '', name), v), v]; };
const [sBay, vBay] = stat('Emergency bays'), [sWard, vWard] = stat('Ward beds'), [sRec, vRec] = stat('Meera\u2019s record');
const top = el('div', 'hs-top', el('div', 'hs-title', el('h1', '', 'Hospital Simulator'), el('p', '', 'One invented patient, from the front door to going home.')), el('div', 'hs-stats', el('div', 'hs-stat hs-clock', day, time), sBay, sWard, sRec));
const follow = button('hs-follow', '', I.follow, 'Follow Meera', () => { scene.state.select = 'meera'; scene.state.follow = true; closeRoom(); paint(); });
const tools = el('div', 'hs-tools', button('', 'Zoom in', I.plus, '', () => { hold(); scene?.zoom(0.8); }), button('', 'Zoom out', I.minus, '', () => { hold(); scene?.zoom(1.25); }), button('', 'See the whole hospital', I.map, '', () => { scene?.goWide(); paint(); }));
const hold = () => { if (scene?.state.follow) { scene.state.follow = false; paint(); } };

const status = el('span', 'hs-chip'), num = el('p', 'hs-num'), title = el('h2'), text = el('p', 'hs-text'), src = el('p', 'hs-src'), recHead = el('h3', '', 'What the record gains'), recList = el('ul', 'hs-entries'), recNone = el('p', 'hs-none');
const all = button('hs-all', '', I.list, '', () => openRecord()), allText = el('span'); all.append(allText);
const prev = button('hs-btn ghost', 'Previous step', I.back, '', () => go(S.done ? STEPS.length - 1 : Math.max(0, S.step - 1))), next = button('hs-btn', '', null, 'Next step', () => (S.done ? go(0) : S.step === STEPS.length - 1 ? seek(DUR) : go(S.step + 1))); next.append(icon(I.next, 18));
const body = attr(el('div', 'hs-body', num, title, text, src, el('section', 'hs-record', recHead, recNone, recList, all)), { 'aria-live': 'off' });
const panel = el('section', 'hs-panel', el('header', 'hs-who', attr(el('span', 'hs-ava'), { 'aria-hidden': 'true' }), el('div', '', el('b', '', 'Meera, 34'), el('small', '', 'Invented patient')), status), body,
  el('footer', 'hs-foot', el('div', 'hs-nav', prev, next), el('p', 'hs-credit', 'Idea and format: ', link('simulator by Nyxera0x', REPO), '. ', attr(el('button', '', 'About, credit and sources'), { type: 'button', on: { click: () => about.showModal() } }))));
attr(panel, { 'aria-label': 'Meera\u2019s story' });

const play = button('hs-play', 'Pause', I.pause, '', () => { if (S.done) return go(0); S.playing = !S.playing; paint(); });
const speed = attr(el('button', 'hs-speed', '1\u00d7'), { type: 'button', 'aria-label': 'Play faster', 'aria-pressed': 'false', on: { click: () => { S.fast = !S.fast; paint(); } } });
const nodes = STEPS.map((s, i) => attr(el('button', 'hs-node', el('i', '', String(i + 1)), el('span', '', s.name)), { type: 'button', 'aria-label': `Step ${i + 1}: ${s.name}`, on: { click: () => go(i) } })), fill = el('div', 'hs-fill'), track = attr(el('div', 'hs-track', fill, ...nodes), { role: 'group', 'aria-label': 'Steps' });
const bar = el('div', 'hs-bar', play, track, speed);
stage.append(top, tools, follow); root.append(stage, bar, panel);

// ---------------------------------------------------------------- dialogs
const dialog = (name, ...kids) => { const d = el('dialog', 'hs-dialog', el('div', 'hs-dhead', el('h2', '', name), button('hs-x', 'Close', I.close, '', () => d.close())), el('div', 'hs-dbody', ...kids)); d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); d.setAttribute('aria-label', name); root.append(d); return d; };
const about = dialog('About this simulator',
  el('h3', '', 'What is real and what is not'), el('p', '', 'The hospital, Meera, the staff, the insurer, the times and every number are invented. The order of the steps is one way a stay can go, and real hospitals differ. This is general education, not medical advice. If you think you have appendicitis, get medical help straight away.'),
  el('h3', '', 'Credit'), el('p', '', 'The idea and the format come from ', link('simulator', REPO), ' by Nyxera0x, an open-source project under the MIT licence. It turns an industry into a small live model: one camera angle, one item followed from start to finish, and a product screen over the map. This hospital, its models and its code were made for HCITExpert. It is drawn with ', link('three.js', 'https://threejs.org/'), '. ', link('Licence notices', root.dataset.licences || 'LICENCES.txt'), '.'),
  el('h3', '', 'Sources'), el('p', '', 'We read these on 29 December 2026.'), el('ul', '', ...Object.values(SOURCES).map((s) => el('li', '', link(s.name, s.url)))),
  el('h3', '', 'Read more on HCITExpert'), el('ul', '', el('li', '', link('ABDM explained: ABHA, the registries and the milestones', 'https://hcitexpert.com/abdm/')), el('li', '', link('NHCX explained: how a cashless claim moves', 'https://hcitexpert.com/nhcx/'))),
  el('h3', '', 'Your privacy'), el('p', '', 'There is nowhere here to enter health information, and the simulator doesn\u2019t send or save what you click.'));
const recBody = el('div'), record = dialog('Meera\u2019s record so far', recBody);
function openRecord() {
  recBody.textContent = ''; const got = landed(S.t); recBody.append(el('p', '', got.length ? 'Each line is one entry, in the order it was written. The small print is its type in FHIR, the data standard that India\u2019s digital health mission uses.' : 'The record is still empty.'));
  STEPS.forEach((s, i) => { const mine = got.filter((e) => stepAt(e.t) === i); if (mine.length) recBody.append(el('h3', '', `${i + 1}. ${s.name}`), el('ul', 'hs-entries', ...mine.map(entry))); }); record.showModal();
}
const entry = (e) => el('li', '', icon(I.check, 16), el('div', '', e.text, el('code', '', e.type)));

// ---------------------------------------------------------------- moving through the story
function go(i) { S.done = false; seek(STEPS[i].t + (i ? 0.02 : 0)); if (scene) { scene.state.select = 'meera'; scene.state.follow = true; } closeRoom(); paint(); }
function seek(t) { S.t = Math.min(DUR, Math.max(0, t)); S.done = S.t >= DUR; if (S.done) S.playing = false; tick(true); paint(); }
function paint() {
  play.replaceChildren(icon(S.done ? I.again : S.playing ? I.pause : I.play, 22)); const l = S.done ? 'Play again' : S.playing ? 'Pause' : 'Play'; play.setAttribute('aria-label', l); play.title = l;
  speed.textContent = S.fast ? '2\u00d7' : '1\u00d7'; speed.setAttribute('aria-pressed', S.fast); follow.hidden = !scene || (scene.state.follow && scene.state.select === 'meera');
  next.firstChild.textContent = S.done ? 'Start again' : S.step === STEPS.length - 1 ? 'Finish' : 'Next step'; prev.disabled = !S.done && S.step === 0; cover();
}
function tick() {
  const t = S.t, i = stepAt(t), key = S.done ? 'end' : i;
  if (key !== S.step) {
    S.step = S.done ? 'end' : i; S.count = -1; const s = STEPS[i]; body.scrollTop = 0;
    if (S.done) { num.textContent = 'The end'; title.textContent = `One night in hospital, ${ENTRIES.length} entries`; text.textContent = 'Many people wrote these entries, at different desks and on different systems. Meera\u2019s care depends on all of them ending up in one record that the next person can read. That is the job of healthcare IT.'; }
    else { num.textContent = `Step ${i + 1} of ${STEPS.length}`; title.textContent = s.title; text.textContent = s.text; }
    src.replaceChildren(); if (!S.done) { src.append(s.src.length > 1 ? 'Sources: ' : 'Source: '); s.src.forEach((k, n) => src.append(n ? ', ' : '', link(SOURCES[k].name, SOURCES[k].url))); }
    nodes.forEach((n, j) => { n.classList.toggle('done', j < i || S.done); n.classList.toggle('on', j === i && !S.done); j === i && !S.done ? n.setAttribute('aria-current', 'step') : n.removeAttribute('aria-current'); });
    if (S.step === 'end') S.step = STEPS.length; paint(); nodes[i].scrollIntoView?.({ block: 'nearest', inline: 'center' });
  }
  const got = landed(t);
  if (got.length !== S.count) {
    if (S.playing && S.count >= 0 && got.length === S.count + 1) { toast.replaceChildren(icon(I.check, 16), el('span', '', got[got.length - 1].text)); toast.classList.add('on'); clearTimeout(S.toast); S.toast = setTimeout(() => toast.classList.remove('on'), 2800); }
    S.count = got.length; const mine = S.done ? [] : got.filter((e) => stepAt(e.t) === i), more = ENTRIES.filter((e) => stepAt(e.t) === i).length;
    recHead.hidden = S.done; recNone.hidden = !!mine.length || S.done; recNone.textContent = more ? 'Watch for the sparks. Each one is an entry on its way to the record.' : STEPS[i].record || ''; recList.replaceChildren(...mine.map(entry)); all.hidden = !got.length; allText.textContent = `See the whole record (${got.length})`; vRec.textContent = got.length === 1 ? '1 entry' : `${got.length} entries`;
  }
  const c = clock(t); day.textContent = `Day ${c.day}`; time.textContent = c.time; vBay.textContent = `${BEDS.emergency.filter((f) => f(t)).length} of ${BEDS.emergency.length}`; vWard.textContent = `${BEDS.ward.filter((f) => f(t)).length} of ${BEDS.ward.length}`; status.textContent = S.done ? 'Home' : doing('meera', t);
  const a = STEPS[i].t, b = STEPS[i + 1]?.t ?? DUR, k = (i + Math.min(1, (t - a) / (b - a))) / (STEPS.length - 1); fill.style.setProperty('--k', Math.min(1, k).toFixed(4));
}

// ---------------------------------------------------------------- labels over the map
const pins = ROOMS.map((r) => { const p = el('div', 'hs-pin', r.name); labels.append(p); return p; }), insurer = el('div', 'hs-pin alt', 'Insurer'), tag = el('div', 'hs-tag', el('b'), el('span')); labels.append(insurer, tag);
const wide = (e) => { const k = e.textContent; if (e.dataset.k !== k) { e.dataset.k = k; e.w = e.offsetWidth || e.w || 80; } return e.w; };
const at = (e, x, y) => { e.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`; };
// what lies over the map, so that no label ends up behind it
let covers = []; const cover = () => { const o = stage.getBoundingClientRect(); covers = [...top.querySelectorAll('.hs-title, .hs-stat'), tools, follow, info, ...(wideScreen.matches ? [bar, panel] : [])].filter((e) => e.offsetWidth && (e !== info || S.room)).map((e) => { const r = e.getBoundingClientRect(); return [r.left - o.left - 4, r.top - o.top - 4, r.right - o.left + 4, r.bottom - o.top + 4]; }); };
function closeRoom() { S.room = null; info.classList.remove('on'); cover(); }
function openRoom(id) { const r = ROOMS.find((o) => o.id === id); S.room = id; info.replaceChildren(el('b', '', r.name), el('p', '', r.about), button('hs-x', 'Close', I.close, '', closeRoom)); info.classList.add('on'); cover(); }
// places in a room where its name can go: the usual one first, then the nearest that is free
const SPOTS = ROOMS.map((r) => { const w = r.x[1] - r.x[0], d = r.z[1] - r.z[0], u0 = r.id === 'reception' ? 0.16 : r.z[0] < 0 ? 0.5 : 0.1 + 0.6 / w, l = [[u0, 0.3 / d]]; for (const v of [0.03, 0.2, 0.4, 0.6, 0.8, 1]) for (const u of [0.1, 0.25, 0.4, 0.55, 0.7, 0.85]) l.push([u, v]); return l.sort((a, b) => Math.hypot((a[0] - u0) * w, a[1] * d) - Math.hypot((b[0] - u0) * w, b[1] * d)).map(([u, v]) => [r.x[0] + u * w, r.z[0] + v * d]); });
function drawLabels() {
  const here = scene.pose.meera, id = scene.state.select, p = scene.pose[id], W = scene.dim.w, H = scene.dim.h, taken = [];
  const clear = (b) => b[0] >= 2 && b[1] >= 2 && b[2] <= W - 2 && b[3] <= H - 2 && ![...covers, ...taken].some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
  const rect = (e, x, y) => { const w = wide(e) / 2 + 2; return [x - w, y - 26, x + w, y]; };
  tag.hidden = !p || p.hidden; if (!tag.hidden) {
    const h = p.lying === 1 ? 1.9 : scene.height(id) + 0.25; let [x, y] = scene.project(p.x, h, p.z); const [b, s] = tag.children; if (b.textContent !== MOVERS[id].name) b.textContent = MOVERS[id].name; const d = doing(id, S.t); if (s.textContent !== d) s.textContent = d; tag.classList.toggle('me', id === 'meera');
    const w = wide(tag) / 2 + 6, [, foot] = scene.project(p.x, 0, p.z), right = wideScreen.matches ? scene.dim.free.w : W;
    if (x < -40 || x > right + 40 || y < 0 || y > H + 60) tag.hidden = true; else { x = Math.max(w, Math.min(right - w, x)); const o = covers.find((c) => c[0] > W / 3 && x + w > c[0] && x - w < c[2] && y - 40 < c[3] && y - 6 > c[1]); if (o) x = Math.max(w, o[0] - w); at(tag, x, y - 6); taken.push([x - w, y - 40, x + w, foot + 4]); }
  }
  const name = (e, spots, y3) => { // the place it has now, if that still works, then the others in turn
    let to = null; for (const n of [e.n ?? 0, ...spots.keys()]) { const [x, y, ok] = scene.project(spots[n][0], y3, spots[n][1]); if (ok && clear(rect(e, x, y))) { to = [x, y, n]; break; } }
    e.hidden = !to; if (!to) { e.n = null; return; } if (e.n !== to[2]) { e.n = to[2]; e.animate?.([{ opacity: 0 }, { opacity: 1 }], 250); } taken.push(rect(e, to[0], to[1])); at(e, to[0], to[1]);
  };
  const inside = (r) => !here.hidden && here.x > r.x[0] && here.x < r.x[1] && here.z > r.z[0] && here.z < r.z[1], order = [...ROOMS.keys()].sort((a, b) => inside(ROOMS[b]) - inside(ROOMS[a]));
  for (const i of order) { pins[i].classList.toggle('on', inside(ROOMS[i])); name(pins[i], SPOTS[i], 2); } name(insurer, [[34, -8]], 5.9);
}

// ---------------------------------------------------------------- hands on the map
const pts = new Map(); let moved = 0, gap = 0;
const local = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, local(e)); moved = pts.size > 1 ? 99 : 0; gap = 0; });
canvas.addEventListener('pointermove', (e) => {
  const now = local(e); if (!pts.has(e.pointerId)) { if (scene && e.pointerType === 'mouse') { const h = scene.pick(...now); canvas.style.cursor = h.mover || h.room ? 'pointer' : 'grab'; } return; } const old = pts.get(e.pointerId); if (!scene) return;
  if (pts.size === 1) { moved += Math.hypot(now[0] - old[0], now[1] - old[1]); if (moved > 6) { const was = scene.state.follow; scene.pan(old, now); canvas.style.cursor = 'grabbing'; if (was) paint(); } }
  pts.set(e.pointerId, now); if (pts.size === 2) { const [a, b] = [...pts.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) { hold(); scene.zoom(gap / g); } gap = g; }
});
const up = (e) => { if (!pts.delete(e.pointerId)) return; gap = 0; canvas.style.cursor = 'grab'; if (e.type === 'pointerup' && moved <= 6 && scene) { const h = scene.pick(...local(e)); if (h.mover) { scene.state.select = h.mover; scene.state.follow = true; closeRoom(); } else if (h.room) openRoom(h.room); else closeRoom(); paint(); } };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('wheel', (e) => { e.preventDefault(); hold(); scene?.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.0035)); }, { passive: false });
addEventListener('keydown', (e) => { if (e.target.closest?.('dialog, input, textarea') || e.ctrlKey || e.metaKey || e.altKey) return; const btn = e.target.closest?.('button, a'); if (e.key === ' ' && !btn) { e.preventDefault(); play.click(); } else if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); } });

// ---------------------------------------------------------------- the clock
function resize() { // the free part of the screen: under the title, over the step bar, left of the story
  if (!scene) return stage.style.setProperty('--hs-low', top.offsetTop + top.offsetHeight + 8 + 'px'); const r = stage.getBoundingClientRect(), wideNow = wideScreen.matches, right = wideNow ? panel.getBoundingClientRect().left - r.left : r.width, t = top.getBoundingClientRect().bottom - r.top + 6, low = wideNow ? bar.getBoundingClientRect().top - r.top - 8 : r.height - 6;
  const side = wideNow ? 0 : r.height < 300 ? 50 : 30; scene.resize(r.width, r.height, { w: right - 24 - side, h: low - t, sx: (right - side - r.width) / 2, sy: (t + low - r.height) / 2 }); cover();
}
let last = 0, slow = 0, frames = 0, visible = true, snap = true;
function frame(now) {
  requestAnimationFrame(frame); if (!visible || document.hidden) { last = 0; return; } const raw = last ? (now - last) / 1000 : 0; last = now; const dt = Math.min(0.6, raw);
  if (S.playing && !S.done && !about.open && !record.open) { S.t += dt * (S.fast ? FAST : RATE); if (S.t >= DUR) { S.t = DUR; S.done = true; S.playing = false; paint(); } }
  tick(); if (!scene) return; scene.render(S.t, dt, snap); snap = false; drawLabels();
  // step down the drawing quality on slower machines. Long gaps can also mean the browser is holding the tab back, so time one drawing before deciding
  if (raw && !q.has('hq')) { slow += Math.min(raw, 3); if (++frames === 45 || (slow > 4 && frames > 2)) { const late = slow / frames > 0.034; frames = 0; slow = 0; if (late) { const ms = cost(); if (ms > 28) scene.quality > 0 ? scene.setQuality(scene.quality - 1) : ms > 450 && flat(); } } }
}
function cost() { const g = scene.renderer.getContext(), px = new Uint8Array(4), once = () => { const a = performance.now(); scene.render(S.t, 0, false); drawLabels(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); return performance.now() - a; }; once(); return once(); } // reading a pixel waits for the drawing to finish
function flat() { // no 3D, or too slow to be any use: a still picture, with every step still working
  scene = null; canvas.remove(); labels.remove(); stage.classList.add('flat'); const im = attr(el('img', 'hs-still'), { src: root.dataset.still || 'still.jpg', alt: 'The toy hospital seen from above, with its roof off' }); stage.prepend(im); tools.hidden = true; closeRoom(); stage.append(el('p', 'hs-flatnote', 'This browser can\u2019t draw the map in 3D, so here is a picture. Every step still works.')); root.dataset.ready = 'flat'; resize(); paint();
}
async function start() {
  const touch = matchMedia('(pointer: coarse)').matches;
  try { if (q.has('flat')) throw new Error('flat'); scene = createScene(canvas, { low: touch || (navigator.hardwareConcurrency || 8) <= 4 }); await scene.compile().catch(() => {}); }
  catch (e) { flat(); }
  if (q.has('t')) S.t = Math.min(DUR, Math.max(0, +q.get('t') || 0)); else if (q.has('step')) S.t = STEPS[Math.min(STEPS.length, Math.max(1, +q.get('step') || 1)) - 1].t + 0.02;
  resize(); tick(); paint(); new ResizeObserver(resize).observe(stage); new ResizeObserver(resize).observe(panel); let tall = top.offsetHeight; new ResizeObserver(() => { if (top.offsetHeight !== tall) { tall = top.offsetHeight; resize(); } else cover(); }).observe(top); new IntersectionObserver((l) => { visible = l[0].isIntersecting; }).observe(root);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); }); window.hospitalSim = { S, cost, get scene() { return scene; }, seek, go, frame: (dt = 0, now = true) => { tick(); scene?.render(S.t, dt, now); if (scene) drawLabels(); } };
  requestAnimationFrame(frame); root.dataset.ready = scene ? '3d' : 'flat';
}
start();
