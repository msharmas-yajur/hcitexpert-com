/*! Distributed cancer care network, hcitexpert.com. After Nyxera0x/blueprint (https://github.com/Nyxera0x/blueprint),
 * Copyright (c) 2026 Nyxera0x, Copyright (c) 2026 whaleyxbt, MIT licence: /assets/cancer-network/LICENSE-blueprint.txt
 * 3D drawing by three.js (https://threejs.org), Copyright 2010-2026 three.js authors, MIT licence. */
import { createScene } from './scene.js';
import { F } from './kit.js';
import { TIME } from './motion.js';
import { LEVELS } from './network.js';

const root = document.getElementById('cancer-network');
const $ = (s, e = root) => e.querySelector(s), $$ = (s, e = root) => [...e.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fmt = (n) => n.toLocaleString('en-IN');
const IDS = ['network', 'l1', 'l2', 'l3', 'l4'], fromHash = () => { const h = location.hash.slice(1).toLowerCase(); return IDS.includes(h) ? h : null; };

function start() {
  const canvas = $('canvas'), stage = $('.bc-stage'), range = $('.bc-range'), play = $('.bc-play'), pins = $('.bc-pins'), card = $('.bc-card'), roofBtn = $('.bc-roof'), planBtn = $('.bc-plan'), visitBtn = $('.bc-visit'), skip = $('.dn-skip');
  const small = Math.min(innerWidth, innerHeight) < 700;
  let W = 1, H = 1, V;
  try { V = createScene(canvas, { onFrame, small }); } catch (e) { root.classList.add('is-flat'); return; }
  const S = V.S; let id = null, pinBtns = [], totals = {}, total = 0, visiting = false, stopNo = 0, items = [], rows = {}; const seen = new Set();
  root.classList.add('is-live');
  const now = $('.bc-now'), count = $('.bc-count'), title = (i) => items[i].querySelector('h3').textContent, short = (i) => items[i].dataset.name, map = () => id === 'network';

  // ---------------------------------------------------------------- opening the map or a centre
  function load(to) {
    id = to; const plan = V.build(id); totals = {}; total = plan.parts.length; for (const p of plan.parts) totals[p.st] = (totals[p.st] || 0) + 1;
    $('.bc-rows').innerHTML = plan.stages.map((s) => `<li data-id="${s.id}"><i style="background:${s.tint}"></i><span>${s.name}</span><b></b></li>`).join(''); rows = Object.fromEntries($$('.bc-rows li').map((l) => [l.dataset.id, l]));
    const first = {}; for (const p of plan.parts) first[p.st] = Math.min(first[p.st] ?? 99, p.t0); $('.bc-ticks').innerHTML = plan.stages.map((s) => `<i style="background:${s.tint};left:${(first[s.id] / TIME.end) * 100}%"></i>`).join('');
    $$('.dn-tabs button').forEach((b) => b.setAttribute('aria-pressed', String(b.value === id))); root.dataset.plan = id;
    visitBtn.textContent = map() ? "Follow one patient's way" : "Start a patient's visit"; roofBtn.hidden = map(); planBtn.textContent = map() ? 'See the map' : 'See the drawing';
    canvas.setAttribute('aria-label', `3D model of ${map() ? 'the network' : 'the ' + LEVELS[id].name.toLowerCase()}. Drag to turn it, or use the arrow keys, plus and minus.`);
    for (const o of document.querySelectorAll('.dn-stops')) o.hidden = o.dataset.plan !== id; items = [...document.querySelectorAll(`.dn-stops[data-plan="${id}"] li`)];
    const tb = document.getElementById('dn-rooms'); if (tb) { tb.closest('.dn-roomlist').hidden = map(); if (!map()) { tb.innerHTML = plan.rooms.filter((r) => !/orridor|Passage/.test(r.name)).map((r) => `<tr><td>${r.name}</td><td>${r.w.toFixed(1)}</td><td>${r.d.toFixed(1)}</td><td>${(r.w * r.d).toFixed(1)}</td></tr>`).join(''); document.getElementById('dn-open-name').textContent = LEVELS[id].name.toLowerCase(); } }
    pins.innerHTML = map() ? plan.sites.map((s) => `<button type="button" data-open="${s.id}" class="${s.first ? 'is-named' : ''}" style="--c:${s.c}" aria-label="Open the ${s.name.toLowerCase()}, level ${s.no[1]}"${s.first ? '' : ' tabindex="-1"'}><b>${s.no}</b>${s.first ? `<span>${s.name}</span>` : ''}</button>`).join('') : plan.stops.map((s, i) => `<button type="button" data-i="${i}"><b>${i + 1}</b><span>${short(i)}</span></button>`).join(''); pinBtns = $$('button', pins);
  }
  function open(to, { quick = false, keep = false } = {}) {
    if (visiting) leave(); if (to !== id) load(to); home(); S.mode = 'build'; S.roofTo = S.cutTo = null;
    if (calm || quick || seen.has(to)) finish(); else { S.t = 0; S.roof = S.cut = 0; S.playing = true; } S.moved = true; seen.add(to); V.settle();
    if (!keep) try { history.replaceState(null, '', to === 'network' ? location.pathname + location.search : '#' + to); } catch (e) { /* a preview without its own address */ }
  }

  function onFrame({ landed, per }) {
    const plan = V.plan; count.textContent = `${fmt(landed)} of ${fmt(total)} parts`;
    let active = null; for (const s of plan.stages) { const n = per[s.id] || 0, li = rows[s.id]; li.querySelector('b').textContent = `${n}`; li.classList.toggle('is-done', n >= totals[s.id]); if (!active && n < totals[s.id]) active = s; }
    const label = S.t < TIME.hold ? (map() ? 'The map' : 'The drawing') : active ? active.name : S.t < TIME.wave ? 'Every part is in place' : S.t < TIME.lift ? 'Clay turns to colour' : map() ? 'Choose a centre' : 'Ready to visit'; now.textContent = label;
    range.value = S.t; range.setAttribute('aria-valuetext', `${label}, ${count.textContent}`); range.style.setProperty('--p', (S.t / TIME.end) * 100 + '%');
    const done = S.t >= TIME.end; root.classList.toggle('is-done', done); skip.hidden = done; play.dataset.state = S.playing ? 'pause' : done ? 'again' : 'play'; play.querySelector('span').textContent = S.playing ? 'Pause' : done ? 'Build it again' : S.t > 0.01 ? 'Play' : 'Build it';
    const up = S.roofTo === null ? S.roof > 0.5 : S.roofTo > 0.5, many = (plan.storeys || 1) > 1; roofBtn.textContent = up ? (many ? 'Put the upper floors on' : 'Put the roof on') : many ? 'Lift the upper floors' : 'Take the roof off'; roofBtn.disabled = visiting || S.t < 20.8; S.shiftTo = W < 760 ? 0 : visiting ? 180 : done ? 0 : 118;
    // pins on the centres of the map, or on the rooms, once it is built and seen from outside
    const show = S.t >= TIME.end - 0.2 && S.mode === 'build' && (map() || S.cut > 0.8); pins.hidden = !show;
    if (show) {
      const at = pinBtns.map((b, i) => { let p; if (map()) { const s = plan.sites[i]; p = V.project(s.x, 0.7, s.z + s.d / 2, W, H); } else { const s = plan.stops[i]; p = i === 0 ? V.project(s.at[0], 0.8, plan.D + 2.6, W, H) : V.project(s.pin[0], F + 0.9, s.pin[1], W, H); } if (!b.w) { b.w = b.offsetWidth + 6; b.h = b.offsetHeight + 5; } return p && [...p, b.w, b.h]; });
      // names that would cover each other move apart, the short way
      for (let n = 0; n < 16; n++) for (let i = 0; i < at.length; i++) for (let j = i + 1; j < at.length; j++) { const p = at[i], q = at[j]; if (!p || !q) continue; const dx = q[0] - p[0], dy = q[1] - p[1], ox = (p[2] + q[2]) / 2 - Math.abs(dx), oy = (p[3] + q[3]) / 2 - Math.abs(dy); if (ox <= 0 || oy <= 0) continue; const k = ox < oy ? 0 : 1, m = (k ? oy : ox) / 2 * ((k ? dy : dx) < 0 ? -1 : 1); p[k] -= m; q[k] += m; }
      at.forEach((p, i) => { if (!p) return; const x = Math.max(p[2] / 2, Math.min(W - p[2] / 2, p[0])), y = Math.max(p[3] / 2, Math.min(H - p[3] / 2, p[1])); pinBtns[i].style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`; });
    }
  }

  // ---------------------------------------------------------------- the clock
  let last = 0, inView = true, raf = 0;
  const loop = (n) => { raf = 0; const dt = Math.min(0.05, (n - last) / 1000 || 0.016); last = n; V.step(S.playing ? dt * 1.25 : dt); if (inView && !document.hidden) raf = requestAnimationFrame(loop); };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const fit = () => { const r = stage.getBoundingClientRect(); W = r.width; H = r.height; for (const b of pinBtns) b.w = 0; V.resize(W, H, Math.min(devicePixelRatio || 1, 2)); };

  const home = () => { S.dAz = S.dEl = 0; S.zoom = 1; };
  const leave = () => { if (!visiting && S.mode === 'build') return; visiting = false; V.cutTo(1.2); S.mode = 'build'; home(); S.cutTo = S.t >= TIME.end ? 1 : 0; S.roofTo = S.t >= TIME.end ? 1 : 0; card.hidden = true; root.classList.remove('is-visit'); visitBtn.hidden = false; };
  function finish() { S.t = TIME.end; S.playing = false; S.roof = S.cut = 1; S.roofTo = S.cutTo = null; S.moved = true; }
  play.onclick = () => { if (S.playing) { S.playing = false; S.dirty = true; return; } leave(); if (S.t >= TIME.end) { S.t = 0; S.roof = S.cut = 0; home(); } S.roofTo = S.cutTo = null; S.playing = true; S.moved = true; };
  skip.onclick = () => { leave(); V.cutTo(0.9); finish(); play.focus({ preventScroll: true }); };
  range.max = TIME.end; range.oninput = () => { if (visiting) leave(); S.mode = 'build'; S.playing = false; S.t = +range.value; S.roofTo = S.cutTo = null; const c = (x) => Math.max(0, Math.min(1, x)); S.roof = c((S.t - TIME.lift) / 1.3); S.cut = c((S.t - TIME.lift - 0.8) / 1.3); S.moved = true; };
  roofBtn.onclick = () => { const up = S.roofTo === null ? S.roof > 0.5 : S.roofTo > 0.5; S.playing = false; if (S.t < TIME.end) S.t = Math.max(S.t, TIME.end); S.roofTo = up ? 0 : 1; S.cutTo = up ? 0 : 1; S.moved = true; };
  planBtn.onclick = () => { leave(); V.cutTo(0.9); S.playing = false; S.t = 0; S.roof = S.cut = 0; S.roofTo = S.cutTo = null; home(); S.moved = true; };
  $$('.dn-tabs button').forEach((b) => (b.onclick = () => open(b.value)));

  // ---------------------------------------------------------------- the visit: the stops in a centre, or one patient's steps across the map
  function visit(i) { if (!visiting) { visiting = true; if (S.t < TIME.end) finish(); home(); V.cutTo(1.4); S.mode = 'stops'; S.walk = S.walkTo = i; S.roofTo = 1; S.cutTo = 1; card.hidden = false; root.classList.add('is-visit'); visitBtn.hidden = true; mode('stops'); } go(i); }
  function go(i) {
    stopNo = Math.max(0, Math.min(items.length - 1, i)); if (Math.abs(S.walkTo - S.walk) > 1.5 || Math.abs(stopNo - S.walk) > 2.01) { V.cutTo(1.1); S.walk = stopNo; } S.walkTo = stopNo; S.yaw = S.pitch = 0; S.dAz = S.dEl = 0; S.dirty = true; const li = items[stopNo], to = V.plan.stops[stopNo].open;
    $('.bc-card-no').textContent = `${map() ? 'Step' : 'Stop'} ${stopNo + 1} of ${items.length}`; $('.bc-card-title').textContent = title(stopNo); $('.bc-card-text').innerHTML = li.querySelector('.bc-stop-text').innerHTML; $('.bc-card-body').scrollTop = 0; $('.bc-prev').disabled = stopNo === 0; $('.bc-next').textContent = stopNo === items.length - 1 ? 'Finish' : 'Next';
    $('.bc-view').hidden = map(); const ob = $('.dn-open'); ob.hidden = !map(); if (map()) { ob.textContent = `Look inside the ${LEVELS[to].name.toLowerCase()}`; ob.onclick = () => open(to); }
  }
  function mode(m) { if (S.mode !== m) V.cutTo(1.3); S.mode = m; S.cutTo = m === 'eye' ? 0 : 1; S.roofTo = 1; S.yaw = S.pitch = 0; home(); $$('.bc-view button').forEach((b) => b.setAttribute('aria-pressed', String(b.value === m))); $('.bc-eye').hidden = m !== 'eye'; S.moved = true; }
  visitBtn.onclick = () => visit(0); $('.bc-close').onclick = leave; $('.bc-prev').onclick = () => go(stopNo - 1); $('.bc-next').onclick = () => (stopNo === items.length - 1 ? leave() : go(stopNo + 1));
  $$('.bc-view button').forEach((b) => (b.onclick = () => mode(b.value)));
  $$('.bc-eye button').forEach((b) => (b.onclick = () => { S.eye = +b.value; S.dirty = true; $$('.bc-eye button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }));
  pins.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.open) open(b.dataset.open); else visit(+b.dataset.i); };
  const up = () => root.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  document.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { up(); visit(+b.dataset.go); }));
  document.querySelectorAll('[data-level]').forEach((b) => (b.onclick = () => { up(); open(b.dataset.level); }));

  // ---------------------------------------------------------------- turning and zooming
  const pts = new Map(); let gap = 0;
  const zoom = (k) => { S.zoom = Math.max(0.25, Math.min(1.5, S.zoom * k)); S.dirty = true; };
  canvas.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture(e.pointerId); gap = 0; });
  canvas.addEventListener('pointermove', (e) => {
    const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY;
    if (pts.size > 1) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(gap / d); gap = d; return; }
    if (S.mode === 'eye') { S.yaw += dx * 0.0042; S.pitch = Math.max(-0.9, Math.min(0.9, S.pitch + dy * 0.0035)); } else { S.dAz -= dx * 0.28; S.dEl = Math.max(-60, Math.min(60, S.dEl + dy * 0.2)); } S.dirty = true;
  });
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, (e) => { pts.delete(e.pointerId); gap = 0; });
  canvas.addEventListener('keydown', (e) => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (k) { e.preventDefault(); if (S.mode === 'eye') { S.yaw -= k[0] * 0.14; S.pitch += k[1] * 0.08; } else { S.dAz += k[0] * 8; S.dEl += k[1] * 5; } S.dirty = true; } else if (e.key === '+' || e.key === '=') zoom(0.88); else if (e.key === '-') zoom(1.14); });
  $('.bc-in').onclick = () => zoom(0.82); $('.bc-out').onclick = () => zoom(1.22);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); root.classList.remove('is-live'); root.classList.add('is-flat'); });

  const first = fromHash() || 'network'; load(first); new ResizeObserver(fit).observe(stage); fit();
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) wake(); }).observe(stage); document.addEventListener('visibilitychange', wake);
  addEventListener('hashchange', () => { const h = fromHash(); if (h && h !== id) { open(h); up(); } });
  if (calm) finish(); else setTimeout(() => { if (S.t === 0 && !visiting && !S.playing) S.playing = true; }, 700); seen.add(first);
  // once the page's font is in, draw the sheet again with it
  document.fonts?.ready.then(() => { if (S.t < 0.4 || calm) { const t = S.t; load(id); S.t = t; S.moved = true; } });
  V.step(0.016); wake();
  root.dataset.ready = '1';
}
if (root) start();
