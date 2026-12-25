import { build, suggestion, STATUS, fmt, rangeText } from './model.js';
import { SOURCES } from './library.js';
import { line } from './narration.js';
import { twin } from './twin.js';
import avatar from './avatar.svg';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const day = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const ICON = {
  in: '<path d="M3.5 8.5l3 3 6-7"/>', out: '<path d="M8 3.5v6M8 12.2v.3"/>', none: '<path d="M4 8h8"/>',
  play: '<path d="M5 3.5l7 4.5-7 4.5z" fill="currentColor"/>', pause: '<path d="M5.5 3.5v9M10.5 3.5v9"/>', plus: '<path d="M8 3.5v9M3.5 8h9"/>', minus: '<path d="M3.5 8h9"/>',
  reset: '<path d="M3.5 8a4.5 4.5 0 1 0 1.4-3.2M4.6 2.6v2.6h2.6"/>', left: '<path d="M10 3.5L5.5 8l4.5 4.5"/>', right: '<path d="M6 3.5L10.5 8 6 12.5"/>', close: '<path d="M4 4l8 8M12 4l-8 8"/>',
  layers: '<path d="M8 2.5L14 6 8 9.5 2 6zM2.6 9.3L8 12.5l5.4-3.2"/>', up: '<path d="M8 13V3.5M4 7l4-4 4 4"/>', down: '<path d="M8 3v9.5M4 9l4 4 4-4"/>', focus: '<path d="M2.5 5.5v-3h3M10.5 2.5h3v3M13.5 10.5v3h-3M5.5 13.5h-3v-3"/><circle cx="8" cy="8" r="2"/>', rotate: '<path d="M13.6 6.4C12.6 4.9 10.5 4 8 4c-3.3 0-6 1.6-6 3.5S4.7 11 8 11h1.5M7.6 8.8L9.8 11l-2.2 2.2"/>', halt: '<rect x="4" y="4" width="8" height="8" rx="1" fill="currentColor"/>', voice: '<path d="M2.5 6.2v3.6h2.4L8.5 13V3L4.9 6.2zM11 5.8a3 3 0 0 1 0 4.4M12.8 4a5.6 5.6 0 0 1 0 8"/>', motion: '<path d="M2 5.5h7M2 8h4M2 10.5h7"/><circle cx="12" cy="8" r="2"/>',
};
ICON.pulse = '<path d="M1.5 8.5h3l1.8-5 3 9 1.9-4h3.3"/>';
const ic = (n) => `<svg class="ba-i" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">${ICON[n]}</svg>`;
const pill = (r) => `<span class="ba-pill ${r.cls}">${ic(r.cls)}${STATUS[r.status].t}</span>`;
const srcList = (keys) => `<ul class="ba-src">${[...new Set(keys)].map((k) => `<li><a href="${SOURCES[k][1]}" target="_blank" rel="noopener">${esc(SOURCES[k][0])}</a></li>`).join('')}</ul>`;
const unit = (r) => r.unit ? ` <small>${esc(r.unit)}</small>` : '';

// Value against the lab range. Previous readings are hollow marks.
function gauge(r) {
  const g = r.range; if (!g || g.is !== undefined || r.num === undefined) return '';
  let lo = g.lo ?? g.gt ?? g.ge ?? 0, hi = g.hi ?? g.lt ?? null; const vals = [r.num, ...r.prev.map((p) => p.value)];
  const open = hi === null; if (open) hi = Math.max(lo * 1.6, ...vals.map((v) => v * 1.05));
  const span = hi - lo || 1; let a = g.lt !== undefined ? 0 : Math.min(lo - span * .45, ...vals.map((v) => v - span * .12)), b = open ? hi : Math.max(hi + span * .45, ...vals.map((v) => v + span * .12)); if (lo >= 0) a = Math.max(0, a);
  const x = (v) => Math.max(1, Math.min(99, (v - a) / (b - a) * 100)).toFixed(2);
  const ends = [g.lt === undefined && lo > a ? [lo, x(lo)] : null, !open ? [hi, x(hi)] : null].filter(Boolean);
  return `<div class="ba-gauge" role="img" aria-label="Result ${esc(r.text)} against lab range ${esc(r.rangeText)}"><div class="ba-track"><i class="zone" style="left:${g.lt !== undefined ? 0 : x(lo)}%;right:${open ? 0 : 100 - x(hi)}%"></i>${r.prev.map((p) => `<i class="was" style="left:${x(p.value)}%"></i>`).join('')}<i class="now ${r.cls}" style="left:${x(r.num)}%"></i></div><div class="ba-ends">${ends.map(([v, p]) => `<span style="left:${p}%">${v}</span>`).join('')}</div></div>`;
}
function trend(r) {
  if (!r.prev.length) return '';
  const pts = [...r.prev, { date: r.date, value: r.num }]; const vs = pts.map((p) => p.value); const g = r.range || {}; const lim = [g.lo, g.hi, g.lt, g.gt, g.ge].filter((v) => v !== undefined);
  const near = lim.filter((v) => Math.abs(v - vs[vs.length - 1]) < Math.abs(vs[vs.length - 1]) * .7); const all = [...vs, ...near]; let a = Math.min(...all), b = Math.max(...all); const pad = (b - a || 1) * .18; a -= pad; b += pad;
  const W = 360, H = 118, L = 26, R = 26, T = 22, B = 24; const t = pts.map((p) => +new Date(p.date)); const x = (i) => L + (t[i] - t[0]) / (t[t.length - 1] - t[0]) * (W - L - R), y = (v) => T + (b - v) / (b - a) * (H - T - B);
  const top = Math.max(T - 8, y(g.hi ?? g.lt ?? b)), bot = Math.min(H - B + 6, y(g.lo ?? g.gt ?? g.ge ?? a));
  return `<h4>Trend</h4><svg class="ba-trend" viewBox="0 0 ${W} ${H}" role="img" aria-label="Trend: ${pts.map((p) => day(p.date) + ', ' + fmt(p.value, r.id)).join('; ')}">${r.range && bot > top ? `<rect x="0" y="${top}" width="${W}" height="${bot - top}" rx="4" class="band"/>` : ''}<polyline points="${pts.map((p, i) => x(i) + ',' + y(p.value)).join(' ')}"/>${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="${i === pts.length - 1 ? 5 : 4}" class="${i === pts.length - 1 ? 'now ' + r.cls : ''}"/><text x="${x(i)}" y="${y(p.value) - 9}" text-anchor="middle" class="v">${fmt(p.value, r.id)}</text><text x="${x(i)}" y="${H - 5}" text-anchor="${i ? i === pts.length - 1 ? 'end' : 'middle' : 'start'}" dx="${i ? i === pts.length - 1 ? 24 : 0 : -24}">${day(p.date)}</text>`).join('')}</svg>${r.range ? '<p class="ba-note">The shaded band is the lab range.</p>' : ''}`;
}

export function mount(root, cfg) {
  // One view per body: { id, label, report, anatomy, still }. With a single view there is no switch.
  const bodies = cfg.views || [{ id: 'only', ...cfg }]; let now, M, R, P, T, tour, portrait;
  const use = (v) => { now = v; R = v.report; P = R.person; M = build(R); M.results.forEach((r) => { r.date = R.date; }); tour = [null, ...M.systems.map((s) => s.id), 'priorities']; portrait = P.portrait || avatar; T = v.year ? twin(R, v.year) : null; };
  use(bodies.find((v) => v.id === cfg.start) || bodies[0]);
  const reducedQ = matchMedia('(prefers-reduced-motion: reduce)');
  const S = { view: 'home', sys: null, test: null, touring: false, isolate: false, paused: false, reduced: reducedQ.matches, voice: false, q: '', f: 'all', fs: 'all', day: 0, playing: false };
  const caseHtml = () => `<img src="${esc(portrait)}" width="52" height="52" alt="${P.portrait ? 'Portrait of ' + esc(P.name) : 'Neutral avatar'}"><span><b>${esc(P.name)}</b><small>${R.sample ? 'Fictional case file' : 'Case file'}</small></span>`;
  const menuHtml = () => `<button data-a="home">Summary<em>${M.counts.all}</em></button>${T ? `<button data-a="twin" class="twin">${ic('pulse')}Twin mode</button>` : ''}${M.systems.map((s) => `<button data-sys="${s.id}">${esc(s.name)}<em class="${s.out ? 'out' : ''}">${s.out ? s.out + ' of ' + s.results.length : s.results.length}</em></button>`).join('')}<button data-a="all" class="sep">All results</button><button data-a="priorities">Priorities and questions</button>`;
  root.classList.add('ba'); root.innerHTML = `
  <div class="ba-stage"><div class="ba-canvas"></div><svg class="ba-lines" aria-hidden="true"></svg><div class="ba-marks"></div>
    <p class="ba-illus">Illustrative anatomy. ${R.sample ? 'Not a scan of anyone.' : 'It is not a scan of you.'}</p>
    <div class="ba-load"><span></span><p>Preparing the lab</p></div></div>
  ${T ? `<div class="ba-time" hidden><button data-a="play" aria-label="Play the timeline">${ic('play')}</button><div><p><b></b><span></span></p><div class="ba-slide"><input type="range" min="0" step="1" aria-label="Day of the year"><div class="ba-ticks" aria-hidden="true"></div></div></div></div>` : ''}
  <div class="ba-left"><button class="ba-case" data-a="case" aria-label="Open case file for ${esc(P.name)}">${caseHtml()}</button>
    <div class="ba-view">${bodies.length > 1 ? `<div class="ba-sex" role="group" aria-label="Body shown">${bodies.map((v) => `<button data-body="${v.id}" aria-pressed="${v === now}">${esc(v.label)}</button>`).join('')}</div>` : ''}<button class="ba-spin" data-a="spin" disabled>${ic('halt')}<span>Stop rotation</span></button></div>
    <nav class="ba-menu" aria-label="Body systems">${menuHtml()}</nav></div>
  <div class="ba-tools" role="toolbar" aria-label="Model controls">
    <button data-a="isolate" aria-pressed="false" disabled>${ic('focus')}<span>Isolate organ</span></button>
    <button data-a="in" aria-label="Zoom in" title="Zoom in">${ic('plus')}</button><button data-a="outz" aria-label="Zoom out" title="Zoom out">${ic('minus')}</button><button data-a="reset" aria-label="Reset view" title="Reset view">${ic('reset')}</button>
    <button data-a="up" aria-label="Move towards the head" title="Move towards the head">${ic('up')}</button><button data-a="down" aria-label="Move towards the feet" title="Move towards the feet">${ic('down')}</button>
    <span class="ba-pop"><button data-a="layers" aria-expanded="false" aria-label="Layers" title="Layers">${ic('layers')}</button><span class="ba-layers" hidden>${['skin', 'skeleton', 'vessels', 'organs'].map((l) => `<label><input type="checkbox" data-layer="${l}" checked> ${l[0].toUpperCase() + l.slice(1)}</label>`).join('')}</span></span>
    <button data-a="pause" aria-pressed="false" aria-label="Pause animation" title="Pause animation">${ic('pause')}</button>
    <button data-a="motion" aria-pressed="${S.reduced}" aria-label="Reduced motion" title="Reduced motion">${ic('motion')}</button><button data-a="voice" aria-pressed="false" aria-label="Narration" title="Narration">${ic('voice')}</button></div>
  <section class="ba-panel" aria-label="Report"><div class="ba-body" tabindex="-1"></div><div class="ba-foot"><button data-a="back">${ic('left')}Back</button><span></span><button data-a="next" class="go">Next${ic('right')}</button></div></section>
  <dialog class="ba-dialog"></dialog><p class="ba-live" role="status"></p>`;
  const $ = (q) => root.querySelector(q), $$ = (q) => [...root.querySelectorAll(q)];
  const stage = $('.ba-stage'), marks = $('.ba-marks'), lines = $('.ba-lines'), bodyEl = $('.ba-body'), dlg = $('.ba-dialog');
  let scene = null, tags = [];
  const phone = () => innerWidth <= 820;

  // ---- report panel
  const row = (r, where) => `<button class="ba-row" data-test="${r.id}"><span class="n">${esc(r.name)}${where ? `<small>${esc(M.systems.find((s) => s.id === r.sys).name)}</small>` : ''}</span><span class="v">${esc(r.text)}${unit(r)}</span><span class="d ${r.cls}" title="${STATUS[r.status].t}">${ic(r.cls)}<span class="sr">${STATUS[r.status].t}</span></span></button>`;
  const views = {
    home: () => `<h1>${R.sample ? 'A lab report, told as a tour of the body' : 'Your lab report, as a tour of your body'}</h1>
      ${R.sample ? '<p class="ba-sample">This is a sample. The person, the lab and every value are invented, so you can see how Body Atlas works.</p>' : ''}
      <p class="lead">${esc(R.headline)}</p>
      <div class="ba-counts"><button data-filter="in"><b class="in">${M.counts.in}</b>inside lab range</button><button data-filter="out"><b class="out">${M.counts.out}</b>outside lab range</button><button data-filter="none"><b class="none">${M.counts.none}</b>unclassified</button></div>
      <div class="ba-bar" aria-hidden="true"><i class="in" style="flex:${M.counts.in}"></i><i class="out" style="flex:${M.counts.out}"></i><i class="none" style="flex:${M.counts.none}"></i></div>
      <div class="ba-cta"><button class="go" data-a="tour">Start guided tour</button><button data-a="explore">Explore freely</button>${T ? `<button data-a="twin">${ic('pulse')}Twin mode</button>` : ''}</div>
      <p class="ba-note">${M.counts.all} results dated ${day(R.date)}. Unclassified means the lab printed no range. A result outside a range is a reason to ask, not a diagnosis.</p>
      ${cfg.story ? `<p class="ba-note"><a href="${esc(cfg.story)}">Read how Body Atlas was made, and copy the prompt</a>${cfg.credit ? '. ' + cfg.credit : ''}</p>` : ''}`,
    system: () => { const s = M.systems.find((x) => x.id === S.sys); const o = s.results.filter((r) => r.cls === 'out'), n = s.results.filter((r) => r.cls !== 'out');
      return `<h2>${esc(s.name)}</h2><p class="lead">${esc(s.blurb)}</p>${o.length ? `<h3>Outside lab range</h3><div class="ba-list">${o.map((r) => row(r)).join('')}</div>` : ''}${n.length ? `<h3>${o.length ? 'The rest' : 'Results'}</h3><div class="ba-list">${n.map((r) => row(r)).join('')}</div>` : ''}
      <h3>How it connects</h3><p>${esc(s.link)}</p><h3>Habits that help</h3><p>${esc(s.habits)}</p><h3>Supplements</h3><p>${esc(s.supp)}</p><p>${esc(s.risk)}</p><h3>When to speak to a clinician</h3><p>${esc(s.seek)}</p><h3>Sources</h3>${srcList(s.src)}`; },
    test: () => { const r = M.byId[S.test], s = M.systems.find((x) => x.id === r.sys);
      return `<button class="ba-crumb" data-sys="${s.id}">${ic('left')}${esc(s.name)}</button><h2>${esc(r.name)}</h2>
      <div class="ba-value"><div><small>${R.sample ? 'Result' : 'Your result'}</small><b class="${r.cls}">${esc(r.text)}</b>${unit(r)}</div><div><small>Lab range</small><span>${esc(r.rangeText)}</span></div></div>${pill(r)}${gauge(r)}
      <h4>What it measures</h4><p>${esc(r.t.m)}</p><h4>What this result suggests</h4><p>${esc(suggestion(r))}</p>${trend(r)}
      <dl><dt>If higher</dt><dd>${esc(r.t.h)}</dd><dt>If lower</dt><dd>${esc(r.t.l)}</dd></dl>
      <div class="ba-step"><h4>One practical step</h4><p>${esc(r.t.step)}</p></div>${r.t.goal ? `<h4>Lab range or personal goal?</h4><p>${esc(r.t.goal)}</p>` : ''}
      <details><summary>Habits, supplements and when to get help</summary><p>${esc(s.habits)}</p><p>${esc(s.supp)} ${esc(s.risk)}</p><p>${esc(s.seek)}</p></details>
      <h4>Sources</h4>${srcList([...r.t.src, ...s.src])}<p class="ba-note">Page ${r.page} of the report, ${day(R.date)}${r.flag ? `. Printed flag: ${esc(r.flag)}` : ''}.</p>`; },
    twin: () => `<h2>Twin mode</h2><p class="lead">Thirteen invented months, day by day. An invented watch sends signals on most days, and five blood tests update the body. Drag the timeline, or play it.</p><div class="ba-today"></div><div class="ba-labs"></div>
      <h3>What makes a digital twin</h3><p>By the <a href="https://doi.org/10.17226/26894" target="_blank" rel="noopener">US National Academies definition</a>, a digital twin is updated with data from its physical twin and can predict. This view shows the updating part only, with invented data. It predicts nothing.</p>
      <h3>Reading the signals</h3><p>The American Heart Association gives 60 to 100 beats per minute as normal when you are sitting or lying down, calm and feeling well. A lower rate is not always a problem. Adults aged 18 to 60 need 7 or more hours of sleep a day. The signals and the blood tests are shown side by side. That does not mean one caused the other.</p><h3>Sources</h3>${srcList(['rate', 'sleep'])}`,
    all: () => `<h2>All results</h2><div class="ba-find"><input type="search" placeholder="Search ${M.counts.all} results" aria-label="Search results" value="${esc(S.q)}"><select aria-label="Filter by status">${[['all', 'Every status'], ['out', 'Outside range'], ['in', 'Inside range'], ['none', 'Unclassified'], ['trend', 'With a trend']].map(([v, t]) => `<option value="${v}"${S.f === v ? ' selected' : ''}>${t}</option>`).join('')}</select><select aria-label="Filter by body system"><option value="all">Whole report</option>${M.systems.map((s) => `<option value="${s.id}"${S.fs === s.id ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select></div><div class="ba-hits"></div>`,
    priorities: () => `<h2>Priorities and questions</h2><p class="lead">A suggested order for a conversation with a doctor. It is not a diagnosis or a treatment plan.</p><ol class="ba-prio">${R.priorities.map((p) => `<li><h3>${esc(p.t)}</h3><p>${esc(p.why)}</p><p class="ba-chips">${p.ids.map((i) => `<button data-test="${i}">${esc(M.byId[i].name)} <b>${esc(M.byId[i].text)}</b></button>`).join('')}</p></li>`).join('')}</ol><h3>Questions for the doctor</h3><ul class="ba-q">${R.questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ul><div class="ba-cta"><button data-a="copyq">Copy questions</button></div><p class="ba-note">Get urgent help for chest pain, trouble breathing, weakness on one side, fainting, or black or bloody stools. Do not wait for an appointment.</p>`,
  };
  const hits = () => { const q = S.q.trim().toLowerCase(); const l = M.results.filter((r) => (S.f === 'all' || r.cls === S.f || (S.f === 'trend' && r.prev.length)) && (S.fs === 'all' || r.sys === S.fs) && (!q || (r.name + ' ' + r.id + ' ' + M.systems.find((s) => s.id === r.sys).name).toLowerCase().includes(q))); $('.ba-hits').innerHTML = `<p class="ba-note" role="status">${l.length} of ${M.counts.all} shown</p>` + (l.length ? `<div class="ba-list">${l.map((r) => row(r, true)).join('')}</div>` : '<p>No result matches. Try a shorter word or clear the filters.</p>'); };

  // ---- Twin mode: the day on the timeline sets the signals, the heart rate, the lab picture and the glowing organs
  const snap = () => T.updates[T.index(S.day)], MM = () => S.view === 'twin' ? snap().model : M;
  const SIGNALS = [['hr', 'Resting heart rate', 'bpm', (v) => v], ['sleep', 'Sleep', 'hours', (v) => v.toFixed(1)], ['steps', 'Steps', '', (v) => v.toLocaleString('en-IN')]];
  const spark = (k) => { // weekly averages over the whole year; the part after the chosen day is dimmed
    const w = []; for (let i = 0; i <= T.last; i += 7) { const g = T.feed.slice(i, i + 7).filter(Boolean); if (g.length) w.push([i, g.reduce((n, d) => n + d[k], 0) / g.length]); }
    const vs = w.map((p) => p[1]), a = Math.min(...vs), b = Math.max(...vs), x = (d) => (d / T.last * 100).toFixed(2), d = w.map(([i, v]) => `${x(i)},${(26 - (v - a) / (b - a || 1) * 22).toFixed(1)}`).join(' ');
    return `<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points="${d}"/><rect x="${x(S.day)}" y="0" width="100" height="30"/><path d="M${x(S.day)} 0v30"/></svg>`; };
  const mini = (id) => { const p = T.series(id, S.day), all = T.series(id, T.last).map((q) => q.value), a = Math.min(...all), b = Math.max(...all), x = (d) => 3 + d / T.last * 54, y = (v) => 17 - (v - a) / (b - a || 1) * 14; return `<svg class="ba-mini" viewBox="0 0 60 20" width="60" height="20" aria-hidden="true"><polyline points="${p.map((q) => x(q.day).toFixed(1) + ',' + y(q.value).toFixed(1)).join(' ')}"/>${p.map((q) => `<circle cx="${x(q.day).toFixed(1)}" cy="${y(q.value).toFixed(1)}" r="2"/>`).join('')}</svg>`; };
  const ago = (n) => n === 0 ? 'today' : n === 1 ? 'yesterday' : n + ' days ago';
  const labs = () => { const u = snap(), m = u.model, i = T.index(S.day), sys = S.sys && m.systems.find((s) => s.id === S.sys), list = (sys ? sys.results : m.results).slice().sort((a, b) => (b.cls === 'out') - (a.cls === 'out'));
    const line = (r) => `<li class="${r.id === S.test ? 'on' : ''}" data-row="${r.id}"><span class="n">${esc(r.name)}<small>${day(u.since[r.id])}</small></span>${mini(r.id)}<span class="v">${esc(r.text)}${unit(r)}</span><span class="d ${r.cls}" title="${STATUS[r.status].t}">${ic(r.cls)}<span class="sr">${STATUS[r.status].t}</span></span></li>`;
    const moved = u.moved.filter((c) => c.was.cls !== c.is.cls);
    return `${sys ? `<button class="ba-crumb" data-a="twinall">${ic('left')}Whole body</button>` : ''}<h3>${sys ? esc(sys.name) : 'Blood tests so far'}</h3>
      <p><b class="${(sys || m.counts).out ? 'out' : 'in'}">${(sys || m.counts).out}</b> of ${list.length} repeated tests outside the lab range. ${u.full ? 'Full report' : 'Short check'}, ${i + 1} of ${T.updates.length}: ${day(u.date)}<span class="ba-ago"></span>.</p>
      ${i && !sys ? `<h4>What it changed</h4>${moved.length ? `<ul class="ba-moved">${moved.map((c) => `<li><span class="d ${c.is.cls}">${ic(c.is.cls)}</span><span>${esc(c.is.name)} moved ${c.is.cls === 'out' ? 'outside' : 'inside'} the lab range: ${esc(c.was.text)} to ${esc(c.is.text)}${unit(c.is)}</span></li>`).join('')}</ul>` : `<p>${u.moved.length} values changed. None crossed a lab range.</p>`}` : ''}
      <h4>Latest value of each test</h4><ul class="ba-track-list">${list.map(line).join('')}</ul>${sys ? '' : `<p class="ba-note">Only the ${T.ids.length} tests that every full report repeats are followed here. A short check repeats a few of them, and the rest keep their last value. The guided tour covers all ${M.counts.all} results.</p>`}`; };
  let painted = null;
  function paint(force) { // cheap enough to run for every day while dragging
    if (S.view !== 'twin') return; const s = T.signals(S.day), u = snap(), key = [now.id, u.date, S.sys, S.test].join();
    $('.ba-today').innerHTML = `<h3>${day(T.date(S.day))}</h3><div class="ba-signals">${SIGNALS.map(([k, n, un, f]) => `<div><small>${n}</small><b>${f(s[k])}</b>${un ? ` <small>${un}</small>` : ''}${spark(k)}</div>`).join('')}</div><p class="ba-note">${s.stale ? `No signal today. The watch was last worn ${ago(s.stale)}.` : S.paused || S.reduced ? 'Motion is off, so the heart on the model is still.' : 'The heart on the model beats at this rate.'}</p>`;
    const r = $('.ba-time input'); r.max = T.last; r.value = S.day; r.setAttribute('aria-valuetext', day(T.date(S.day))); r.style.setProperty('--at', S.day / T.last);
    $('.ba-time b').textContent = day(T.date(S.day)); $('.ba-time span').textContent = `${s.hr} bpm`; scene?.pulse(s.hr);
    const i = T.index(S.day); $('.ba-foot span').textContent = `Blood test ${i + 1} of ${T.updates.length}`; $('[data-a=back]').disabled = S.day === 0; $('[data-a=next]').disabled = i === T.updates.length - 1;
    if (force || key !== painted) { painted = key; $('.ba-labs').innerHTML = labs(); scene?.twin(Object.fromEntries(u.model.systems.map((q) => [q.id, q.out ? .5 + .5 * q.out / q.results.length : 0]))); buildMarks(); }
    $('.ba-ago').textContent = S.day === u.day ? ', today' : ', ' + ago(S.day - u.day);
  }
  const setDay = (d) => { S.day = Math.max(0, Math.min(T.last, d)); paint(); };
  let timer = 0; const play = (on) => { S.playing = on; cancelAnimationFrame(timer); const b = $('[data-a=play]'); if (!b) return; b.innerHTML = ic(on ? 'pause' : 'play'); b.setAttribute('aria-label', on ? 'Pause the timeline' : 'Play the timeline'); if (!on) return;
    if (S.day >= T.last) setDay(0); let t0 = performance.now(), d = S.day; const tick = (t) => { d += Math.min(100, t - t0) / 1000 * 14; t0 = t; if (Math.floor(d) !== S.day) setDay(Math.floor(d)); if (S.day >= T.last) return play(false); timer = requestAnimationFrame(tick); }; timer = requestAnimationFrame(tick); };
  function twinBar(on) { // the timeline takes room under the body, so the view is framed again
    const bar = $('.ba-time'); if (!bar) return; if (!on) play(false); if (bar.hidden === !on) return; bar.hidden = !on; root.classList.toggle('twin', on); if (!on) scene?.twin(null);
    $('.ba-ticks').innerHTML = T.updates.map((u) => `<i class="${u.full ? 'full' : ''}" style="left:${u.day / T.last * 100}%"></i>`).join(''); size(); }

  // ---- navigation
  const idx = () => S.view === 'priorities' ? tour.length - 1 : Math.max(0, tour.indexOf(S.view === 'home' ? null : S.sys));
  function show(view, o = {}) {
    const prevSys = S.sys; Object.assign(S, { view, test: null }, o);
    twinBar(view === 'twin'); if (view === 'test') S.sys = M.byId[S.test].sys; if (view === 'home' || view === 'priorities' || view === 'all') S.sys = null;
    if (S.sys !== prevSys && S.isolate) { S.isolate = false; press('isolate', false); scene?.quietIsolate?.(); }
    bodyEl.innerHTML = views[view](); bodyEl.scrollTop = 0; if (view === 'all') hits();
    if (view === 'twin') painted = null;
    $$('.ba-menu button').forEach((b) => { const on = b.dataset.sys ? view !== 'twin' && b.dataset.sys === S.sys : b.dataset.a === view; b.toggleAttribute('aria-current', on); if (on && phone()) { const n = b.parentElement; n.scrollTo({ left: b.offsetLeft - n.clientWidth / 2 + b.offsetWidth / 2, behavior: S.reduced ? 'auto' : 'smooth' }); } });
    const i = idx(), last = i === tour.length - 1; $('.ba-foot span').textContent = view === 'all' ? '' : `${i + 1} of ${tour.length}`; $('[data-a=back]').disabled = i === 0 && view !== 'all'; $('[data-a=next]').disabled = last;
    const focusable = !!(S.sys && S.sys !== 'whole'); $('[data-a=isolate]').disabled = !focusable;
    if (scene && (S.sys !== prevSys || o.force)) scene.go(focusable ? S.sys : null); if (S.sys !== prevSys || o.force || !tags.length) buildMarks(); else markTags(); if (view === 'twin') paint(true);
    root.dataset.view = view; root.classList.toggle('focus', focusable);
    if (!o.quiet) bodyEl.focus({ preventScroll: true }); speak();
  }
  const go = (d) => { if (S.view === 'twin') { const i = T.index(S.day); play(false); return setDay(d < 0 && S.day > T.updates[i].day ? T.updates[i].day : T.updates[Math.max(0, Math.min(T.updates.length - 1, i + d))].day); } const n = tour[Math.max(0, Math.min(tour.length - 1, (S.view === 'all' ? 0 : idx() + d)))]; if (n === null) show('home'); else if (n === 'priorities') show('priorities'); else show('system', { sys: n }); };
  const press = (a, v) => $(`[data-a=${a}]`)?.setAttribute('aria-pressed', v);

  // ---- labels and result tags drawn over the model
  const organ = () => S.sys && S.sys !== 'whole' && !scene?.roaming; // false once the view has moved away from the organ
  function buildMarks() {
    if (!scene) return; const focus = organ(); tags = [];
    if (focus) { const s = MM().systems.find((x) => x.id === S.sys); const order = [...s.results].sort((a, b) => (b.cls === 'out') - (a.cls === 'out')); const max = phone() ? 4 : 8; const pick = order.slice(0, max); const pts = scene.spots(S.sys, pick.length); tags = pick.map((r, i) => ({ p: pts[i], html: `<button class="ba-tag ${r.cls}" data-test="${r.id}">${esc(short(r))}<b>${esc(r.text)}</b></button>` })); }
    else tags = MM().systems.map((s) => ({ p: scene.anchor(s.id), html: `<button class="ba-label${s.out ? ' out' : ''}" data-sys="${s.id}">${esc(s.organ)}${s.out ? `<b>${s.out}</b><span class="sr"> outside range</span>` : ''}</button>` }));
    marks.innerHTML = tags.map((t) => t.html).join(''); lines.innerHTML = tags.map(() => '<path/><circle r="2.5"/>').join('');
    tags.forEach((t, i) => { t.el = marks.children[i]; t.path = lines.children[i * 2]; t.dot = lines.children[i * 2 + 1]; t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; t.x = null; }); markTags(); layoutMarks();
  }
  const short = (r) => r.name.replace(/ \(.*\)$/, '').replace('Red cell distribution width', 'RDW').replace('Mean cell haemoglobin concentration', 'MCHC').replace('Mean cell haemoglobin', 'MCH').replace('Mean cell volume', 'MCV').replace('Total iron binding capacity', 'TIBC').replace(' cholesterol', '').replace('Urine albumin to creatinine ratio', 'Albumin ratio').replace('Transferrin saturation', 'Saturation').replace('Estimated average glucose', 'Avg glucose').replace('Total to HDL ratio', 'Total/HDL').replace('Red blood cell count', 'Red cells');
  const markTags = () => tags.forEach((t) => t.el?.classList.toggle('on', t.el.dataset.test === S.test && !!S.test));
  let inset = { l: 0, r: 0, t: 0, b: 0 }, W = 1, H = 1;
  function layoutMarks() {
    if (!tags.length) return; const x0 = inset.l + 10, x1 = W - inset.r - 10, y0 = inset.t + 8, y1 = H - inset.b - 8, cx = (x0 + x1) / 2; const L = [], Rr = [];
    tags.forEach((t) => { t.s = scene.project(t.p); const off = t.s.y < y0 - 6 || t.s.y > y1 + 30 || t.s.x < x0 - 40 || t.s.x > x1 + 40; if (off !== t.off) { t.off = off; for (const e of [t.el, t.path, t.dot]) e.style.visibility = off ? 'hidden' : ''; if (!off) t.x = null; } });
    // a label only changes side once its point is clearly across, so labels do not flicker as the body turns
    const seen = tags.filter((t) => !t.off).sort((a, b) => a.s.x - b.s.x), focus = organ(), mid = focus ? seen.reduce((n, t) => n + t.s.x, 0) / (seen.length || 1) : cx;
    seen.forEach((t, i) => { if (!t.side) t.side = focus ? (i < seen.length / 2 ? -1 : 1) : Math.abs(t.s.x - cx) < 14 ? (L.length <= Rr.length ? -1 : 1) : t.s.x < cx ? -1 : 1; else if ((t.s.x - mid) * t.side < -26) t.side = -t.side; (t.side < 0 ? L : Rr).push(t); });
    const spread = Math.min((x1 - x0) / 2, focus ? 330 : 365);
    for (const [col, side] of [[L, -1], [Rr, 1]]) { col.sort((a, b) => a.s.y - b.s.y); let y = y0; const gap = phone() ? 5 : 9; const tot = col.reduce((n, t) => n + t.h + gap, 0); col.forEach((t, i) => { const rest = col.slice(i).reduce((n, q) => n + q.h + gap, 0); t.y = Math.max(y, Math.min(t.s.y - t.h / 2, y1 - rest)); y = t.y + t.h + gap; }); if (tot > y1 - y0) col.forEach((t, i) => { t.y = y0 + i * (y1 - y0) / col.length; });
      col.forEach((t) => { const edge = cx + side * spread, gx = side < 0 ? edge : edge - t.w, k = t.x === null || S.reduced ? 1 : .16, x = t.x = k === 1 ? gx : t.x + (gx - t.x) * k; t.y = t.py = k === 1 ? t.y : t.py + (t.y - t.py) * k; t.el.style.transform = `translate(${x.toFixed(1)}px,${t.y.toFixed(1)}px)`; const ax = side < 0 ? x + t.w : x, ay = t.y + t.h / 2; t.path.setAttribute('d', `M${ax.toFixed(1)} ${ay.toFixed(1)}L${(ax - side * 14).toFixed(1)} ${ay.toFixed(1)}L${t.s.x.toFixed(1)} ${t.s.y.toFixed(1)}`); t.dot.setAttribute('cx', t.s.x.toFixed(1)); t.dot.setAttribute('cy', t.s.y.toFixed(1)); }); }
  }
  function size() {
    W = stage.clientWidth; H = stage.clientHeight; const f = phone(); const lb = $('.ba-left').getBoundingClientRect(), pb = $('.ba-panel').getBoundingClientRect(), sb = stage.getBoundingClientRect();
    inset = f ? { l: 0, r: 0, t: 106, b: S.view === 'twin' ? 78 : 34 } : { l: lb.right - sb.left, r: sb.right - pb.left, t: 20, b: S.view === 'twin' ? 150 : 70 }; root.style.setProperty('--cx', (inset.l - inset.r) / 2 + 'px'); lines.setAttribute('viewBox', `0 0 ${W} ${H}`);
    if (scene) { scene.resize(W, H, inset); buildMarks(); }
  }

  // ---- narration: a recording for each stop on the public page, otherwise the best voice installed on this device
  const NICE = /natural|premium|enhanced|neural|siri/i, FEMALE = /female|samantha|karen|moira|tessa|serena|veena|isha|zira|heera|susan|hazel|aria|jenny/i, MALE = /\bmale|daniel|alex|rishi|aaron|arthur|david|mark|ravi|george|guy|ryan/i;
  const localVoice = () => { const mine = now.id === 'female' ? FEMALE : now.id === 'male' ? MALE : null, rank = (v) => (NICE.test(v.name) ? 4 : 0) + (mine?.test(v.name) ? 2 : 0) + (v.lang === 'en-IN' ? 1 : 0); return window.speechSynthesis?.getVoices().filter((v) => v.localService && v.lang.startsWith('en')).sort((a, b) => rank(b) - rank(a))[0]; };
  const live = (t) => { $('.ba-live').textContent = t; clearTimeout(live.t); live.t = setTimeout(() => { $('.ba-live').textContent = ''; }, 4500); };
  const player = new Audio(); player.preload = 'none'; const hush = () => { player.pause(); window.speechSynthesis?.cancel(); };
  const deviceSay = (t) => { const v = localVoice(); if (!v) return false; const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = .96; speechSynthesis.speak(u); return true; };
  function speak() {
    hush(); if (!S.voice) return; const l = S.view === 'twin' && S.sys ? null : line(M, S.view, S.view === 'system' ? S.sys : S.test); if (!l) return;
    const clip = cfg.recording?.(now.id, l), lost = () => { if (!S.voice || player.token !== l) return; if (!deviceSay(l.text)) live('The narration could not be played.'); };
    if (!clip) { deviceSay(l.text); return; }
    player.token = l; player.src = clip; player.play().catch((e) => { if (e.name !== 'AbortError') lost(); });
  }

  // ---- dialogs
  const caseFile = () => { dlg.innerHTML = `<button class="x" data-a="closed" aria-label="Close">${ic('close')}</button><div class="ba-file"><img src="${esc(portrait)}" width="120" height="120" alt="${P.portrait ? 'Portrait of ' + esc(P.name) : 'Neutral avatar'}"><div><h2>${esc(P.name)}</h2><p>${esc(P.detail)}</p><p>${esc(R.lab)}, ${day(R.date)}</p></div></div>
    <h3>Results on each page</h3><table><tr><th>Page</th><th>Printed</th><th>In this app</th></tr>${Object.keys(R.pages).map((p) => `<tr><td>${p}</td><td>${R.pages[p]}</td><td>${M.pages[p] || 0}</td></tr>`).join('')}<tr><th>Total</th><th>${Object.values(R.pages).reduce((a, b) => a + b, 0)}</th><th>${M.counts.all}</th></tr></table>
    ${R.previousDates?.length ? `<p>Earlier reports used for trends: ${R.previousDates.map(day).join(' and ')}.</p>` : ''}<h3>About this app</h3><p>${R.sample ? 'Everything in this case file is invented.' : 'Your report stays inside this file. Nothing is sent anywhere.'} The explanations are general education, not medical advice. The anatomy is illustrative.</p>
    <p class="ba-note">Anatomy: BodyParts3D © The Database Center for Life Science, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, ${now.credit ? now.credit + ' All ' : ''}modified by <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> and by Body Atlas. The thyroid is drawn by Body Atlas. ${cfg.recording ? 'The narration is computer generated with Kokoro, an open speech model. ' : ''}Built with Three.js and GSAP.</p>`; dlg.showModal(); };

  const act = {
    twin: () => { play(false); show('twin', { sys: null, force: true }); }, twinall: () => show('twin', { sys: null }), play: () => play(!S.playing),
    home: () => show('home', { force: true }), all: () => show('all'), priorities: () => show('priorities'), tour: () => go(1), explore: () => { show('all', { q: '', f: 'all', fs: 'all' }); live('Choose any organ, label or result.'); }, next: () => go(1), back: () => go(-1), case: caseFile, closed: () => dlg.close(),
    in: () => scene?.zoom(.8), outz: () => scene?.zoom(1.25), reset: () => scene?.reset(), up: () => scene?.move(1), down: () => scene?.move(-1),
    isolate: () => { S.isolate = !S.isolate; press('isolate', S.isolate); root.classList.toggle('isolated', S.isolate); scene?.isolate(S.isolate); },
    spin: () => scene?.spin(!scene.spinning),
    pause: () => { S.paused = !S.paused; const b = $('[data-a=pause]'); press('pause', S.paused); b.innerHTML = ic(S.paused ? 'play' : 'pause'); b.title = S.paused ? 'Resume animation' : 'Pause animation'; b.setAttribute('aria-label', 'Pause animation'); scene?.pause(S.paused); paint(); },
    motion: () => { S.reduced = !S.reduced; press('motion', S.reduced); root.classList.toggle('calm', S.reduced); scene?.reduce(S.reduced); paint(); live(S.reduced ? 'Reduced motion is on.' : 'Reduced motion is off.'); },
    voice: () => { if (!S.voice && !cfg.recording && !localVoice()) { live('No English voice is installed on this device, so narration is unavailable.'); return; } S.voice = !S.voice; press('voice', S.voice); speak(); },
    layers: () => { const l = $('.ba-layers'); l.hidden = !l.hidden; $('[data-a=layers]').setAttribute('aria-expanded', !l.hidden); },
    copyq: async () => { const t = R.questions.map((q, i) => `${i + 1}. ${q}`).join('\n'); try { await navigator.clipboard.writeText(t); live('Questions copied.'); } catch { live('Copying is blocked here. Select the text instead.'); } },
  };
  root.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!e.target.closest('.ba-pop')) { const l = $('.ba-layers'); if (!l.hidden) act.layers(); } if (e.target === dlg) dlg.close(); if (!b || b.disabled) return;
    if (b.dataset.body) setBody(b.dataset.body); else if (S.view === 'twin' && b.closest('.ba-marks')) { if (b.dataset.sys) show('twin', { sys: b.dataset.sys }); else { S.test = b.dataset.test; paint(); markTags(); $(`[data-row=${S.test}]`)?.scrollIntoView({ block: 'nearest', behavior: S.reduced ? 'auto' : 'smooth' }); } } else if (b.dataset.test) show('test', { test: b.dataset.test }); else if (b.dataset.sys) show('system', { sys: b.dataset.sys }); else if (b.dataset.filter) show('all', { f: b.dataset.filter, q: '', fs: 'all' }); else act[b.dataset.a]?.(); });
  root.addEventListener('input', (e) => { if (e.target.type === 'range') { play(false); setDay(+e.target.value); } if (e.target.type === 'search') { S.q = e.target.value; hits(); } });
  root.addEventListener('change', (e) => { const t = e.target; if (t.dataset.layer) scene?.layer(t.dataset.layer, t.checked); else if (t.tagName === 'SELECT') { if (t.getAttribute('aria-label').includes('status')) S.f = t.value; else S.fs = t.value; hits(); } });
  root.addEventListener('keydown', (e) => { if (e.target.matches('input,select') || dlg.open) return; if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'Escape') { if (S.isolate) act.isolate(); else if (S.view === 'test') show('system', { sys: S.sys }); else if (S.view === 'twin') act.twinall(); } });
  addEventListener('pagehide', hush);
  let down = null; stage.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; }); stage.addEventListener('pointerup', (e) => { if (!down || !scene || e.target.tagName !== 'CANVAS' || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return; const b = stage.getBoundingClientRect(), id = scene.pick(e.clientX - b.left, e.clientY - b.top); if (id && id !== S.sys) { if (S.view !== 'twin') show('system', { sys: id }); else if (MM().systems.some((s) => s.id === id)) show('twin', { sys: id }); } });
  new ResizeObserver(size).observe(root);

  show(cfg.openTwin && T ? 'twin' : 'home', { quiet: true }); size();
  const flat = (why) => { root.classList.add('flat'); $('.ba-load')?.remove(); $('.ba-spin').hidden = true; const pic = document.createElement('div'); pic.className = 'ba-still'; pic.innerHTML = `<img src="${now.still}" alt="Still picture of the illustrated body with its organs, skeleton and vessels" width="700" height="1000"><p>This device cannot show the 3D model, so here is a still picture. Every result and explanation still works.</p>`; stage.append(pic); root.dataset.ready = 'flat'; console.info('Body Atlas fallback:', why); };
  const spinButton = (on) => { const b = $('.ba-spin'); b.disabled = !scene; b.innerHTML = ic(on ? 'halt' : 'rotate') + `<span>${on ? 'Stop' : 'Start'} rotation</span>`; };
  async function load(spinOff) {
    const v = now; delete root.dataset.ready;
    try {
      const [{ createScene }, buffer] = await Promise.all([import('./scene.js'), v.buffer ||= v.anatomy()]);
      const made = await createScene($('.ba-canvas'), { buffer, reduced: S.reduced }); if (v !== now) return made.dispose(); // switched again while loading
      scene = made; scene.onFrame = layoutMarks; scene.onSpin = spinButton; scene.onRoam = buildMarks; scene.quietIsolate = () => { root.classList.remove('isolated'); scene.isolateOff(); };
      $$('[data-layer]').forEach((c) => { if (!c.checked) scene.layer(c.dataset.layer, false); }); if (S.paused) scene.pause(true);
      size(); if (spinOff) scene.spin(false); if (S.sys) scene.go(S.sys, true); buildMarks(); paint(true); spinButton(scene.spinning); if (!cfg.manual) scene.start(); else scene.render(0); const l = $('.ba-load'); l.classList.add('done'); setTimeout(() => { if (l.classList.contains('done')) l.hidden = true; }, 700); root.dataset.ready = '3d';
      made.renderer.domElement.addEventListener('webglcontextlost', (e) => { if (scene !== made) return; e.preventDefault(); scene.stop(); scene = null; marks.innerHTML = lines.innerHTML = ''; flat('context lost'); });
    } catch (err) { if (v !== now) return; v.buffer = null; console.error(err); scene = null; flat('3D failed to start'); }
  }
  // Swap the body and its report, and stay at the same stop.
  let stopped = false;
  function setBody(id) {
    const v = bodies.find((x) => x.id === id); if (!v || v === now) return;
    play(false); if (S.isolate) act.isolate(); if (scene) { stopped = scene.stopped; const old = scene; scene = null; old.dispose(); }
    use(v); $$('[data-body]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.body === id)); $('.ba-case').innerHTML = caseHtml(); $('.ba-menu').innerHTML = menuHtml();
    tags = []; marks.innerHTML = lines.innerHTML = ''; show(S.view, { sys: S.sys, test: S.test, quiet: true }); live(`${v.label} body and its sample report.`);
    if (root.classList.contains('flat')) { $('.ba-still img').src = v.still; return; }
    spinButton(!stopped); const l = $('.ba-load'); l.hidden = false; l.classList.remove('done'); load(stopped);
  }
  const t = document.createElement('canvas'), ready = (async () => cfg.forceFlat || !t.getContext('webgl2') ? flat('no WebGL 2') : load())();
  return { ready, get scene() { return scene; }, get model() { return M; }, get body() { return now.id; }, player, state: S, show };
}
