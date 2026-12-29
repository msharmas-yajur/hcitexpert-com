/*! A cancer lab that checks its own work, hcitexpert.com. The idea of linking each lab step to its evidence comes from "The Laboratory
 * as a World Model: An Agentic Physical AI Platform for Science" by K. Wu and colleagues, arXiv:2612.43759. Our own drawing; no figure or code
 * of theirs is used. 3D drawing by three.js (https://threejs.org), Copyright 2010-2026 three.js authors, MIT licence. */
import { createLab } from './lab.js';
import { picture } from './pictures.js';
import { STEPS, END, EVIDENCE, judge } from './run.js';

const root = document.getElementById('self-checking-lab'), $ = (s, e = root) => e.querySelector(s), $$ = (s, e = root) => [...e.querySelectorAll(s)], words = (s) => (s || '').split(' ').filter(Boolean);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICON = { yes: 'M2 5.4 4.2 7.6 8.2 2.8', no: 'M3.2 3.6C3.2 1.4 6.9 1.5 6.8 3.7 6.7 5 5 5 5 6.3M5 8.6V8.7', wrong: 'M2.8 2.8 7.2 7.2M7.2 2.8 2.8 7.2', wait: '' }, icon = (v) => `<i class="sl-i" data-v="${v}"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="${ICON[v]}"/></svg></i>`;
const WORD = { yes: 'Backed up.', no: 'Not shown.', wrong: 'Fault found.', wait: 'Checking.' };

function start() {
  const canvas = $('.bc-stage canvas'), stage = $('.bc-stage'), small = Math.min(innerWidth, innerHeight) < 700; let V, W = 1, H = 1;
  try { V = createLab(canvas, { small, calm }); } catch (e) { root.classList.add('is-flat'); return; }
  const S = V.S, tiny = innerWidth <= 760, SAY = tiny ? { play: 'Play', whole: 'Whole lab', back: 'This step' } : { play: 'Play it all', whole: 'See the whole lab', back: 'Back to this step' }, on = Object.fromEntries(EVIDENCE.map((e) => [e, true])), items = [...document.querySelectorAll('.sl-list > li')], claims = items.flatMap((li, step) => [...li.querySelectorAll('.sl-checks > li')].map((el) => ({ step, el, id: el.dataset.id, needs: words(el.dataset.needs), from: words(el.dataset.from), fault: el.dataset.fault || '' }))), byId = Object.fromEntries(claims.map((c) => [c.id, c]));
  const stepBtns = $$('.sl-steps button'), evBtns = $$('.sl-e'), faults = $$('.sl-fault button'), all = $('.sl-all'), next = $('.bc-next'), prev = $('.bc-prev'), wide = $('.sl-wide'), list = $('.sl-claims'), pic = $('.sl-pic'), px = pic.getContext('2d'), names = Object.fromEntries(evBtns.map((b) => [b.value, b.textContent])); let step = 0, playing = false, through = false, fault = '', shown = '';
  root.classList.add('is-live');

  function why(c, r) {
    if (r.v === 'wait') return ''; if (r.v === 'yes' || r.v === 'wrong') return c.el.querySelector(`[data-${r.v}]`).innerHTML; if (r.why === 'never') return c.el.querySelector('[data-no]').innerHTML;
    if (r.why === 'off') return `You switched off the ${r.off.map((n) => names[n].toLowerCase()).join(' and the ')}.`; const b = byId[r.rests]; return `It rests on step ${b.step + 1}, "${b.el.querySelector('b').textContent.replace(/\.$/, '')}", which isn't backed up.`;
  }
  function verdicts() {
    const out = judge(claims, { t: S.t, on, fault }), k = step + '|' + claims.map((c) => out[c.id].v).join() + '|' + EVIDENCE.map((e) => +on[e]).join('') + fault; if (k === shown) return; shown = k;
    stepBtns.forEach((b, i) => { const mine = claims.filter((c) => c.step === i).map((c) => out[c.id].v); b.querySelector('.sl-dots').innerHTML = mine.map(icon).join(''); b.setAttribute('aria-label', `Step ${i + 1}, ${items[i].dataset.name}. ${mine.map((v) => WORD[v]).join(' ')}`); });
    list.innerHTML = claims.filter((c) => c.step === step).map((c) => { const r = out[c.id]; return `<li data-v="${r.v}">${icon(r.v)}<div><b>${c.el.querySelector('b').innerHTML}</b><p><span class="sl-v">${WORD[r.v]}</span> ${why(c, r)}</p></div></li>`; }).join('');
    const ok = claims.filter((c) => out[c.id].v === 'yes').length; $('.sl-score').innerHTML = `<b>${ok}</b> of ${claims.length} backed up`;
    S.info = { v: Object.fromEntries(claims.map((c) => [c.id, out[c.id].v])), on, fault, names, key: k }; picture(px, step, S.info); pic.setAttribute('aria-label', `What the lab's screen shows at this step: ${items[step].querySelector('h3').textContent}`);
  }
  function card() {
    const li = items[step]; $('.bc-card-no').textContent = `Step ${step + 1} of ${STEPS.length} \u00b7 ${li.dataset.area}`; $('.bc-card-title').textContent = li.querySelector('h3').textContent; $('.bc-card-text').innerHTML = li.querySelector('.bc-stop-text').innerHTML; $('.sl-src').innerHTML = li.querySelector('.bc-src').innerHTML;
    stepBtns.forEach((b, i) => { if (i === step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); prev.disabled = step === 0; next.textContent = step === STEPS.length - 1 ? 'Start again' : 'Next step'; $('.bc-card-body').scrollTop = 0; shown = ''; verdicts();
  }
  const setWide = (w) => { S.wide = w; S.dAz = S.dEl = 0; S.zoom = 1; wide.setAttribute('aria-pressed', String(w)); wide.textContent = w ? SAY.back : SAY.whole; };
  function go(i, { end = false } = {}) { step = i; S.step = i; setWide(false); S.t = end || calm ? STEPS[i].t1 : STEPS[i].t0; playing = !(end || calm); all.textContent = through ? 'Pause' : SAY.play; card(); }
  const stop = () => { through = false; all.textContent = SAY.play; };

  let last = 0, raf = 0, inView = true, hold = 0;
  function loop(n) {
    raf = 0; const dt = Math.min(0.05, (n - last) / 1000 || 0.016); last = n;
    if (playing) { S.t = Math.min(STEPS[step].t1, S.t + dt); if (S.t >= STEPS[step].t1) { playing = false; hold = 2.6; } verdicts(); }
    else if (through) { hold -= dt; if (hold <= 0) { if (step < STEPS.length - 1) go(step + 1); else stop(); } }
    V.render(dt); if (inView && !document.hidden) raf = requestAnimationFrame(loop);
  }
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }, fit = () => { const r = stage.getBoundingClientRect(); W = r.width; H = r.height; S.shift = innerWidth <= 760 ? 0 : (innerWidth <= 1000 ? 340 : 400) / 2 + 8; V.resize(W, H, Math.min(devicePixelRatio || 1, 2)); };

  stepBtns.forEach((b, i) => (b.onclick = () => { stop(); go(i); })); prev.onclick = () => { stop(); go(Math.max(0, step - 1)); }; next.onclick = () => { stop(); go((step + 1) % STEPS.length); };
  all.onclick = () => { if (through) { stop(); playing = false; if (S.t < STEPS[step].t1) all.textContent = 'Play on'; return; } through = true; hold = 0; if (S.t >= END - 0.01) go(0); else { setWide(false); all.textContent = 'Pause'; if (S.t < STEPS[step].t1) playing = true; } };
  wide.onclick = () => setWide(!S.wide);
  evBtns.forEach((b) => (b.onclick = () => { on[b.value] = !on[b.value]; b.setAttribute('aria-pressed', String(on[b.value])); verdicts(); }));
  faults.forEach((b) => (b.onclick = () => { fault = b.value; faults.forEach((o) => o.setAttribute('aria-pressed', String(o === b))); const i = claims.find((c) => c.fault && c.fault === fault)?.step; if (i !== undefined && i !== step) { stop(); go(i, { end: true }); } else verdicts(); }));
  document.addEventListener('click', (e) => { const b = e.target.closest('.sl-list .bc-go'); if (b) { stop(); go(+b.dataset.go); root.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); } });
  // turning the picture
  const pts = new Map(); let pinch = 0; const turn = (x, y) => { S.dAz = Math.max(-75, Math.min(75, S.dAz + x)); S.dEl = Math.max(-40, Math.min(55, S.dEl + y)); }, zoom = (k) => { S.zoom = Math.max(0.5, Math.min(1.9, S.zoom * k)); };
  canvas.onpointerdown = (e) => { pts.set(e.pointerId, [e.clientX, e.clientY]); try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* already gone */ } pinch = 0; };
  canvas.onpointermove = (e) => { const p = pts.get(e.pointerId); if (!p) return; const d = [e.clientX - p[0], e.clientY - p[1]]; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) turn(-d[0] * 0.28, e.pointerType === 'touch' ? 0 : d[1] * 0.25); else { const [a, b] = [...pts.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / g); pinch = g; } };
  canvas.onpointerup = canvas.onpointercancel = (e) => { pts.delete(e.pointerId); pinch = 0; };
  canvas.onkeydown = (e) => { const k = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] }[e.key]; if (k) turn(...k); else if (e.key === '+' || e.key === '=') zoom(0.88); else if (e.key === '-') zoom(1.14); else return; e.preventDefault(); };
  $('.bc-in').onclick = () => zoom(0.82); $('.bc-out').onclick = () => zoom(1.22);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); playing = through = false; root.classList.remove('is-live'); root.classList.add('is-flat'); });
  new ResizeObserver(fit).observe(stage); new IntersectionObserver((e) => { inView = e[0].isIntersecting; if (inView) wake(); }).observe(stage); document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  if (new URLSearchParams(location.search).has('lab-test') || window.LAB_TEST) window.lab = { V, S, go, verdicts, claims, items, setWide, on };
  fit(); go(0, { end: true }); V.snap(); V.render(0); wake();
}
if (root) start();
