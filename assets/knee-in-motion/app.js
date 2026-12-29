/* Knee in motion (/knee-in-motion/). No libraries, no network calls, nothing stored.
   Idea after "anatomy" by Nyxera0x and whaleyxbt (MIT), https://github.com/Nyxera0x/anatomy: a joint the visitor drags,
   structures they click, chapters with their own camera, the angle and the lever on screen. None of its code, pictures
   or clips are used here. Bones: BodyParts3D, (c) DBCLS, CC BY 4.0, adapted by open-anatomy-3d and Body Atlas.

   Everything is in millimetres around the knee's centre. A point is (a, d): a = towards the front of the leg, d = towards
   the foot, with the knee straight. The thigh lies flat with the hip on the left, so on screen x = d and y = -a. */
(() => {
  'use strict';
  const root = document.getElementById('knee');
  if (!root) return;
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, at = {}, into) => { const e = document.createElementNS(NS, n); for (const k in at) e.setAttribute(k, at[k]); if (into) into.appendChild(e); return e; };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), rad = (g) => g * Math.PI / 180;
  const MAX = 120;

  /* ---- published figures ---- */
  // Patellar tendon lever, mean of 25 healthy adults on MRI at four angles (Hosseinzadeh et al., 2020). Nothing past 60 degrees.
  const LEVER = [[0, 42.55], [20, 39.91], [40, 37.73], [60, 36.18]];
  const leverAt = (t) => { if (t > 60) return null; for (let i = 1; i < LEVER.length; i++) if (t <= LEVER[i][0]) { const [x0, y0] = LEVER[i - 1], [x1, y1] = LEVER[i]; return y0 + (y1 - y0) * (t - x0) / (x1 - x0); } return null; };
  const CUFF = 350; // mm from the knee's centre to the example weight

  /* ---- geometry ---- */
  const F = (a, d) => [d, -a];
  const S = (a, d, t) => { const c = Math.cos(t), s = Math.sin(t); return F(a * c - d * s, a * s + d * c); };
  const add = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k], sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const len = (p) => Math.hypot(p[0], p[1]), mix = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const unit = (p) => { const l = len(p) || 1; return [p[0] / l, p[1] / l]; };
  const f1 = (n) => Math.round(n * 10) / 10, xy = (p) => `${f1(p[0])} ${f1(p[1])}`;
  // a smooth curve through points, sampled
  function curve(P, n = 10) {
    const o = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
      for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); }
    }
    o.push(P[P.length - 1]); return o;
  }
  const lengths = (L) => { const o = [0]; for (let i = 1; i < L.length; i++) o.push(o[i - 1] + len(sub(L[i], L[i - 1]))); return o; };
  function walk(L, C, s) { let i = 1; while (i < L.length - 1 && C[i] < s) i++; const k = (s - C[i - 1]) / ((C[i] - C[i - 1]) || 1); return { p: mix(L[i - 1], L[i], k), u: unit(sub(L[i], L[i - 1])) }; }
  const line = (P) => 'M' + P.map(xy).join('L');

  // the kneecap's centre slides along this path round the front of the thigh bone
  const RAIL = curve([[46, -90], [46, -50], [45, -20], [43.5, -4], [40, 8], [33, 19], [23, 28], [10, 32.5], [-3, 32], [-14, 28], [-23, 21]].map(([a, d]) => F(a, d)), 8), RC = lengths(RAIL);
  const TUB = [41, 64], TENDON = 47, HALF = 17; // tendon's lower end on the shin bone, tendon length, half the kneecap's height
  function kneecap(t) {
    const T = S(TUB[0], TUB[1], t); let best = null;
    for (let s = 60; s <= RC[RC.length - 1]; s += .5) { const q = walk(RAIL, RC, s); q.u = unit(add(q.u, unit(sub(T, q.p)), .9)); const tip = add(q.p, q.u, HALF), e = len(sub(T, tip)) - TENDON; if (!best || e < best.e) best = { e, s, ...q, tip, top: add(q.p, q.u, -HALF), T }; if (e <= 0) break; }
    return best;
  }
  const STOPS = Array.from({ length: MAX + 1 }, (_, i) => kneecap(rad(i)));
  const capAt = (g) => { const i = Math.min(MAX - 1, Math.floor(g)), k = g - i, A = STOPS[i], B = STOPS[i + 1], m = (n) => mix(A[n], B[n], k); return { p: m('p'), tip: m('tip'), top: m('top'), u: unit(m('u')), T: S(TUB[0], TUB[1], rad(g)), s: A.s + (B.s - A.s) * k }; };

  /* ---- a muscle: a centre line and a thickness, with fibres ---- */
  function belly(P, wide, side = 0) { // wide(u) = half thickness; side pushes the bulk to one side
    const L = curve(P, 9), C = lengths(L), n = 44, tot = C[C.length - 1], R = [];
    for (let i = 0; i <= n; i++) { const u = i / n, q = walk(L, C, u * tot), w = wide(u); R.push({ p: q.p, v: [q.u[1], -q.u[0]], w, u }); }
    const at = (k) => R.map((r) => add(r.p, r.v, r.w * (k + side)));
    return { at, shape: line(at(1)) + 'L' + at(-1).reverse().map(xy).join('L') + 'Z' };
  }
  const hump = (u, a, b, c = .55) => Math.pow(Math.sin(Math.PI * clamp(Math.pow(u, c === .5 ? 1 : Math.log(.5) / Math.log(c)), 0, 1)), .8) * a + b;

  /* ---- the drawing ---- */
  const svg = $('.kn-svg'), img = root.dataset.img;
  const defs = el('defs', {}, svg);
  const grad = (id, stops, at = { x1: 0, y1: 0, x2: 0, y2: 1 }) => { const g = el('linearGradient', { id, ...at }, defs); stops.forEach(([o, c, p = 1]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': p }, g)); };
  grad('kn-red', [[0, '#d0574f'], [.45, '#a5322f'], [1, '#6d1a1f']]);
  grad('kn-red-low', [[0, '#8f2a2a'], [.6, '#a5322f'], [1, '#7a1e22']]);
  grad('kn-pale', [[0, '#f6f1e2'], [.55, '#e3dac3'], [1, '#c3b698']]);
  grad('kn-deep', [[0, '#5e1a20'], [1, '#7c2428']]);
  grad('kn-fade', [[0, '#120c24'], [.45, '#120c24', .75], [1, '#120c24', 0]], { x1: 0, y1: 0, x2: 1, y2: 0 });
  const G = (cls, into = svg) => el('g', { class: cls }, into);
  const bench = G('kn-bench');
  el('rect', { x: -520, y: 101, width: 350, height: 15, rx: 7 }, bench);
  const skin = G('kn-skin'), skinThigh = el('path', {}, skin), skinCap = el('circle', { r: 30 }, skin), skinShank = el('path', {}, skin), skinKnee = el('circle', { cx: 0, cy: 0, r: 56 }, skin);

  const pick = (key, into = svg) => el('g', { class: 'kn-part', 'data-part': key }, into);
  const tissue = (g, fill, tones) => ({ base: el('path', { fill, class: 'kn-flesh' }, g), fibres: tones.map(([c, w, o]) => el('path', { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round' }, g)), sheen: el('path', { fill: 'none', stroke: '#ffd9cf', 'stroke-opacity': .16, 'stroke-width': 3, 'stroke-linecap': 'round' }, g) });
  const RED = [['#e8877b', .8, .5], ['#5c1218', 1, .5], ['#f3b0a2', .5, .45]];
  const cord = (g) => ({ body: el('path', { class: 'kn-cord', fill: 'url(#kn-pale)' }, g), lines: el('path', { fill: 'none', stroke: '#a89a7c', 'stroke-width': .6, 'stroke-opacity': .85 }, g) });
  const setCord = (c, P, wide) => { const B = belly(P, wide); c.body.setAttribute('d', B.shape); let l = ''; for (const k of [-.55, -.18, .18, .55]) l += line(B.at(k)); c.lines.setAttribute('d', l); };
  const setTissue = (m, B, off = 0) => { m.base.setAttribute('d', B.shape); m.fibres.forEach((f, j) => { let s = ''; for (let k = -.88 + j * .09; k < .9; k += .27) s += line(B.at(k + off)); f.setAttribute('d', s); }); m.sheen.setAttribute('d', line(B.at(.55).slice(8, -9))); };

  const gHam2 = pick('hamstrings'), ham2 = tissue(gHam2, 'url(#kn-deep)', [['#a94c48', .7, .4], ['#3d0d12', .9, .5]]), ham2T = cord(gHam2);
  const calfG = G('kn-calf'), calf = tissue(calfG, 'url(#kn-deep)', [['#b3524d', .7, .45], ['#3d0d12', .9, .5]]), calfT = cord(calfG);
  const shank = G('kn-shank'); el('image', { href: img + 'shank.webp', x: -60, y: 14, width: 230, height: 456, class: 'kn-grab' }, shank);
  const gJoint = pick('meniscus', shank);
  const thigh = G('kn-thigh'); el('image', { href: img + 'femur.webp', x: -32, y: -400, width: 82, height: 428 }, thigh); thigh.setAttribute('transform', 'rotate(-90)');
  // the menisci are drawn on the shin bone's top, seen from the side
  el('path', { d: 'M31 16.4C25 14.6 19 17.4 11 20.2C18 22 28 22 32.6 20.6C34.6 19.6 33.6 17.2 31 16.4Z', class: 'kn-men' }, gJoint);
  el('path', { d: 'M-21 13.4C-15 13.6 -9 17.8 -1 20.4C-8 22.4 -18 21.6 -21.8 19.4C-24.2 17.8 -23.6 14 -21 13.4Z', class: 'kn-men' }, gJoint);
  svg.appendChild(gJoint); // above the thigh bone
  const gHam = pick('hamstrings'), ham = tissue(gHam, 'url(#kn-red-low)', RED), hamT = cord(gHam);
  const gQuad = pick('quadriceps'), quad = tissue(gQuad, 'url(#kn-red)', RED), quadT = cord(gQuad);
  const gPT = pick('tendon'), pt = cord(gPT);
  const gCap = pick('kneecap'), cap = el('image', { href: img + 'patella.webp', x: -15, y: -22, width: 30, height: 44 }, gCap);
  el('rect', { x: -520, y: -330, width: 260, height: 900, fill: 'url(#kn-fade)', class: 'kn-edge' }, svg);
  const over = G('kn-over');

  // angle
  const gAng = G('kn-angle', over), axis = el('path', { class: 'kn-dash' }, gAng), arc = el('path', { class: 'kn-arc' }, gAng), wedge = el('path', { class: 'kn-wedge' }, gAng), arms = el('path', { class: 'kn-arms' }, gAng);
  el('circle', { r: 5, class: 'kn-hub' }, gAng);
  // lever
  const gLev = G('kn-lever', over), pull = el('path', { class: 'kn-pull' }, gLev), lev = el('path', { class: 'kn-levline' }, gLev), foot2 = el('path', { class: 'kn-sq' }, gLev);
  const gW = G('kn-weight', gLev), cuff = el('rect', { x: -46, y: -15, width: 78, height: 30, rx: 9, class: 'kn-cuff' }, gW), wl = el('path', { class: 'kn-wline' }, gLev), wa = el('path', { class: 'kn-warrow' }, gLev);
  el('circle', { r: 4.5, class: 'kn-hub' }, gLev);

  /* ---- labels: real HTML buttons over the drawing, so they stay readable and can be tapped ---- */
  const PARTS = {
    quadriceps: { tag: 'Quadriceps', name: 'Quadriceps', role: 'Straightens the knee', text: 'The large muscle at the front of the thigh. Its heads join in one tendon at the kneecap, and the pull carries on to the shin bone. It straightens the knee, and we use it to climb stairs and get up from a chair.', src: [1] },
    hamstrings: { tag: 'Hamstrings', name: 'Hamstrings', role: 'Bend the knee', text: 'Three muscles at the back of the thigh: semitendinosus, semimembranosus and biceps femoris. All three bend the knee. The tendon in front here belongs to biceps femoris and ends at the top of the fibula, the thin outer bone.', src: [2] },
    kneecap: { tag: 'Kneecap', name: 'Kneecap (patella)', role: 'Improves the lever', text: 'The largest sesamoid bone in the body: a bone that sits inside a tendon. It holds the tendon away from the joint, which lengthens the lever and helps the quadriceps straighten the knee. Bend the knee and watch it slide.', src: [3] },
    tendon: { tag: 'Patellar tendon', name: 'Patellar tendon', role: 'Carries the pull to the shin', text: 'It runs from the kneecap to the bump at the top of the shin bone. Anatomy books also call it the patellar ligament.', src: [1, 4] },
    meniscus: { tag: 'Meniscus', name: 'Menisci', role: 'Pad the joint', text: 'Two C-shaped pads of fibrocartilage between the thigh bone and the shin bone, thin on the inside edge and thick on the outside. They cushion the joint.', src: [4] },
  };
  const VIEWS = [
    { id: 'whole', tab: 'Whole leg', title: 'A knee you can move', text: 'Drag the lower leg, or use the slider. Zero degrees is a straight knee, and the number grows as it bends. Tap a label to see what a part does.', src: [], box: [-210, -195, 520, 530], side: { kneecap: [66, -40] }, tags: ['quadriceps', 'kneecap', 'hamstrings'], show: ['angle'] },
    { id: 'front', tab: 'Front', part: 'quadriceps', box: [-262, -120, 130, 130], tags: ['quadriceps', 'kneecap', 'tendon'], show: [] },
    { id: 'back', tab: 'Back', part: 'hamstrings', box: [-262, -80, 130, 170], tags: ['hamstrings', 'meniscus'], show: [] },
    { id: 'cap', tab: 'Kneecap', part: 'kneecap', box: [-95, -85, 118, 105], tags: ['kneecap', 'tendon', 'meniscus'], show: [] },
    { id: 'lever', tab: 'The lever', title: 'A short lever against a long one', text: 'The tendon pulls about 4 cm from the centre of the knee. A weight at the ankle pulls from much further out, so the tendon has to pull several times harder than the weight.', src: [5], box: [-105, -195, 520, 530], tags: [], show: ['lever'], from: 20 },
    { id: 'measure', tab: 'Measuring it', title: 'How sure is the number?', text: 'Surgeons and physiotherapists measure how far a knee bends, often after a knee replacement. The shaded band shows how far a second reading has to move, with the tool you pick, before you can be fairly sure the change is real.', src: [6], box: [-210, -195, 520, 530], tags: [], show: ['angle', 'measure'], from: 70 },
  ];
  const TOOLS = { digital: ['Digital goniometer', 6], long: ['Long-arm goniometer', 10], phone: ['Phone app', 12] };
  const DAILY = [[67, 'Walk normally'], [83, 'Climb stairs'], [90, 'Go down stairs'], [93, 'Stand up from a chair'], [105, 'Tie your shoes']];
  const SHORT = { 1: 'StatPearls, quadriceps', 2: 'StatPearls, hamstrings', 3: 'StatPearls, patella', 4: 'LibreTexts, knee joint', 5: 'Hosseinzadeh and others, 2020', 6: 'Hancock and others, 2018' };

  const st = { g: 60, view: 0, part: null, tool: 'long', play: false, cam: null, camFrom: null, camT: 0, goal: null, vis: true };
  const tagBox = $('.kn-tags'), tags = {};
  for (const k in PARTS) { const b = document.createElement('button'); b.type = 'button'; b.className = 'kn-tag'; b.innerHTML = '<i></i>'; b.append(PARTS[k].tag); b.addEventListener('click', () => choose(k)); tagBox.append(b); tags[k] = b; }
  const leaders = el('g', { class: 'kn-leads' }, svg);
  for (const k in PARTS) { tags[k].lead = el('path', {}, leaders); tags[k].dot = el('circle', {}, leaders); }
  const tabs = $('.kn-tabs');
  VIEWS.forEach((v, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = v.tab; b.addEventListener('click', () => { stop(); setView(i); }); tabs.append(b); });

  /* ---- drawing one angle ---- */
  let now = {};
  function draw() {
    const g = st.g, t = rad(g), c = capAt(g), O = [0, 0];
    shank.setAttribute('transform', `rotate(${f1(g - 90)})`);
    gJoint.setAttribute('transform', `rotate(${f1(g - 90)})`);
    const turn = Math.atan2(c.u[1], c.u[0]) * 180 / Math.PI;
    cap.setAttribute('transform', `translate(${xy(c.p)}) rotate(${f1(turn - 90)})`);
    // front: patellar tendon, quadriceps tendon, quadriceps
    const tip = add(c.tip, c.u, -4); setCord(pt, [tip, mix(tip, c.T, .55), S(38, 63, t), S(33, 79, t)], (u) => u > .6 ? 4.9 - (u - .6) * 9 : 5.4 - u * .8);
    const sTop = c.s - HALF, j1 = walk(RAIL, RC, Math.max(0, sTop - 30)).p, shift = c.s - STOPS[0].s; // how far the muscle's lower end has moved
    setCord(quadT, [add(c.top, c.u, 5), walk(RAIL, RC, Math.max(0, sTop - 18)).p, F(49, -58 + shift * .9), F(56, -92 + shift * .82), F(59, -140 + shift * .7)], (u) => 7.4 * Math.pow(1 - u, .75) + .5);
    const squeeze = 1 + .3 * (1 - g / MAX);
    const Q = belly([F(55, -430), F(62, -330), F(63, -220), F(60, -135 + shift * .5), F(52, -88 + shift * .8), j1], (u) => (u < .5 ? 25 : 25 * Math.pow(clamp((1 - u) / .5, 0, 1), .62)) * (u > .25 ? 1 + (squeeze - 1.12) * Math.sin(Math.PI * (u - .25) / .75) : 1) + 3.5);
    setTissue(quad, Q);
    // back: two hamstring tendons to the leg bones, bellies in the thigh
    const back = (m, tn, ins, y0, w0, lag, tw) => {
      const I = S(ins[0], ins[1], t), way = F(-45 - y0 * .1, -64), reach = len(sub(I, way)) + 0, pullIn = clamp(118 - reach, 0, 80) * lag, end = F(-52 - y0 * .3, -112 - pullIn);
      const B = belly([F(-38 - y0, -430), F(-50 - y0, -330 - pullIn * .2), F(-57 - y0, -230 - pullIn * .6), F(-54 - y0 * .6, -150 - pullIn), end], (u) => (u < .45 ? w0 : w0 * Math.pow(clamp((1 - u) / .55, 0, 1), .7)) * (1 + .003 * pullIn) + 2.5);
      setTissue(m, B); setCord(tn, [add(end, unit(sub(end, way)), 46), end, mix(end, way, .7), mix(way, I, .5), I], (u) => tw * (.12 + .88 * clamp(u / .45, 0, 1)) * (u > .92 ? 1 - (u - .92) * 6 : 1));
      return B;
    };
    back(ham2, ham2T, [-12, 52], 10, 17, .75, 2.6);
    const HB = back(ham, hamT, [-16, 36], 0, 19, .75, 3.2);
    // calf, for context
    const c0 = F(-19, -6), cS = (a, d) => S(a, d, t);
    setTissue(calf, belly([c0, cS(-44, 40), cS(-62, 100), cS(-62, 160), cS(-50, 225), cS(-44, 262)], (u) => hump(u, 22, 3, .42)));
    setCord(calfT, [cS(-54, 190), cS(-46, 262), cS(-41, 330), cS(-38, 390), cS(-43, 438)], (u) => u < .3 ? .4 + 9 * u : 3.1);
    // outline of the leg
    const near = clamp(g / 60, 0, 1);
    skinThigh.setAttribute('d', line(curve([F(98, -470), F(101, -300), F(92, -170), F(74, -80), F(62, -20), F(20, 30), F(-52, 0), F(-66, -50), F(-88, -140), F(-96, -300), F(-92, -470)], 6)) + 'Z');
    skinShank.setAttribute('d', line(curve([cS(58, -4), cS(57, 60), cS(48, 150), cS(36, 280), cS(34, 385), cS(72, 412), cS(150, 446), cS(176, 462), cS(160, 474), cS(40, 474), cS(-52, 474), cS(-62, 440), cS(-52, 390), cS(-58, 320), cS(-84, 200), cS(-94, 120), cS(-78, 50), cS(-60, 0)], 6)) + 'Z');
    skinCap.setAttribute('cx', f1(c.p[0])); skinCap.setAttribute('cy', f1(c.p[1])); skinKnee.setAttribute('r', f1(62 - 9 * near));
    // angle: thigh line carried on, and the line of the shin
    const dir = (deg, r) => [Math.cos(rad(deg)) * r, Math.sin(rad(deg)) * r], R = 118;
    axis.setAttribute('d', `M-190 0L215 0M0 0L${xy(dir(g, 330))}`);
    arc.setAttribute('d', g < .5 ? '' : `M${R} 0A${R} ${R} 0 0 1 ${xy(dir(g, R))}`);
    const e = TOOLS[st.tool][1], lo = g - e, hi = g + e, W = 300;
    wedge.setAttribute('d', `M0 0L${xy(dir(lo, W))}A${W} ${W} 0 0 1 ${xy(dir(hi, W))}Z`);
    arms.setAttribute('d', `M-215 0L0 0L${xy(dir(g, 330))}`);
    // lever: the tendon's line of pull, and the shortest distance to it from the centre
    const u = unit(sub(c.T, c.tip)), k = -(c.tip[0] * u[0] + c.tip[1] * u[1]), H = add(c.tip, u, k);
    pull.setAttribute('d', line([add(H, u, -62), add(H, u, 62)])); lev.setAttribute('d', line([O, H]));
    const h = unit(H), q1 = add(H, h, -7), q2 = add(q1, u, 7), q3 = add(H, u, 7); foot2.setAttribute('d', line([q1, q2, q3]));
    const wp = dir(g, CUFF); gW.setAttribute('transform', `translate(${xy(wp)}) rotate(${f1(g - 90)})`);
    wa.setAttribute('d', `M${f1(wp[0])} ${f1(wp[1] + 20)}v44m-7 -9l7 10l7 -10`);
    wl.setAttribute('d', wp[0] > 12 ? `M0 0H${f1(wp[0])}V${f1(wp[1] - 8)}` : '');
    now = { quadriceps: Q.at(.1)[27], hamstrings: HB.at(-.1)[27], kneecap: c.p, tendon: mix(c.tip, c.T, .55), meniscus: S(27, 18.5, t), H, wp, mid: dir(g / 2, R + 4) };
    read();
  }

  /* ---- numbers ---- */
  const slider = $('#kn-angle'), out = $('.kn-num'), leverOut = $('.kn-lever-out'), chips = $('.kn-daily');
  chips.innerHTML = DAILY.map(([d, n]) => `<li data-d="${d}"><b>${d}&deg;</b> ${n}</li>`).join('');
  $('.kn-ticks').innerHTML = DAILY.map(([d]) => `<i style="left:${d / MAX * 100}%"></i>`).join('');
  let last = '';
  function read() {
    const g = Math.round(st.g); slider.value = g; slider.style.setProperty('--p', `${g / MAX * 100}%`);
    slider.setAttribute('aria-valuetext', g === 0 ? 'Straight' : `${g} degrees bent`);
    const key = `${g}|${st.view}|${st.tool}`; if (key === last) return; last = key;
    out.innerHTML = `${g}&deg;`; $('.kn-word').textContent = g === 0 ? 'straight' : 'bent';
    [...chips.children].forEach((li) => li.classList.toggle('on', g >= +li.dataset.d));
    const m = leverAt(g), v = VIEWS[st.view];
    if (v.id === 'lever') {
      const far = CUFF * Math.cos(rad(g)) / 10;
      leverOut.innerHTML = m
        ? `<div><span>Tendon&rsquo;s lever</span><b>${(m / 10).toFixed(1)} cm</b></div><div><span>Weight&rsquo;s lever</span><b>${far.toFixed(0)} cm</b></div><div class="big"><span>Tendon pulls about</span><b>${(far * 10 / m).toFixed(1)}&times; the weight</b></div>`
        : `<div class="big"><span>Tendon&rsquo;s lever</span><b class="none">No figure past 60&deg;</b></div><p>The study we use measured four positions, from straight to 60&deg;. We don&rsquo;t guess beyond them.</p>`;
    }
    if (v.id === 'measure') { const [n, e] = TOOLS[st.tool]; $('.kn-tool-out').innerHTML = `Suppose today&rsquo;s reading is <b>${g}&deg;</b> with a ${n.toLowerCase()}. A later reading has to differ by <b>more than ${e}&deg;</b> before you can be fairly sure the knee has changed.`; }
  }

  /* ---- side panel ---- */
  function panel() {
    const v = VIEWS[st.view], p = st.part && PARTS[st.part], d = p ? { title: p.name, text: p.text, role: p.role, src: p.src } : v;
    $('.kn-role').textContent = d.role || (v.id === 'lever' ? 'Worked example' : v.id === 'measure' ? 'Health technology' : 'Start here');
    $('.kn-title').textContent = d.title; $('.kn-text').textContent = d.text;
    $('.kn-src').innerHTML = d.src.length ? 'Source: ' + d.src.map((n) => `<a href="#source-${n}">${SHORT[n]}</a>`).join(', ') : '';
    root.dataset.view = v.id; leverOut.hidden = v.id !== 'lever'; $('.kn-lever-note').hidden = v.id !== 'lever'; $('.kn-tools').hidden = v.id !== 'measure';
    [...tabs.children].forEach((b, i) => b.setAttribute('aria-pressed', i === st.view));
    $$('.kn-part').forEach((e) => e.classList.toggle('lit', e.dataset.part === st.part)); svg.classList.toggle('has-pick', !!st.part);
    for (const k in tags) { tags[k].hidden = !v.tags.includes(k); tags[k].setAttribute('aria-pressed', k === st.part); }
    gAng.style.display = v.show.includes('angle') ? '' : 'none'; wedge.style.display = arms.style.display = v.show.includes('measure') ? '' : 'none'; gLev.style.display = v.show.includes('lever') ? '' : 'none';
    $$('.kn-tools button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tool === st.tool));
    last = ''; read();
  }
  function choose(k) { st.part = st.part === k && !VIEWS[st.view].part ? null : k; panel(); }
  function setView(i) {
    st.camFrom = st.cam; st.camT = performance.now(); st.view = i; st.part = VIEWS[i].part || null; panel(); if (i) $('.kn-hint').hidden = true;
    if (VIEWS[i].from != null && !st.play) st.goal = VIEWS[i].from;
    const b = tabs.children[i]; tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' }); wake();
  }

  /* ---- camera: fits the view's box into the stage, whatever its shape ---- */
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, stage = $('.kn-stage');
  function target() { const [x0, y0, x1, y1] = VIEWS[st.view].box, W = stage.clientWidth || 1, H = stage.clientHeight || 1, k = Math.max((x1 - x0) / W, (y1 - y0) / H); return [(x0 + x1) / 2 - W * k / 2, (y0 + y1) / 2 - H * k / 2, W * k, H * k]; }
  function camera(ts) {
    const to = target(); let k = st.camFrom && !still ? clamp((ts - st.camT) / 650, 0, 1) : 1; const e = k * k * (3 - 2 * k);
    st.cam = st.camFrom ? to.map((v, i) => st.camFrom[i] + (v - st.camFrom[i]) * e) : to; if (k === 1) st.camFrom = null;
    svg.setAttribute('viewBox', st.cam.map(f1).join(' ')); labels(); return k < 1;
  }
  const SIDE = { quadriceps: [-10, -74], hamstrings: [-6, 78], kneecap: [-4, -70], tendon: [70, -54], meniscus: [-104, 92] };
  function labels() {
    const [x, y, w] = st.cam, W = stage.clientWidth, H = stage.clientHeight, k = W / w, placed = [];
    for (const n in tags) {
      const b = tags[n], on = !b.hidden; b.lead.style.display = b.dot.style.display = on ? '' : 'none'; if (!on) continue;
      const p = now[n], sx = (p[0] - x) * k, sy = (p[1] - y) * k, bw = b.offsetWidth, bh = b.offsetHeight;
      const [ox, oy] = (VIEWS[st.view].side || SIDE)[n] || SIDE[n], lx = clamp(sx + ox, bw / 2 + 8, W - bw / 2 - 8), inY = (v) => clamp(v, bh / 2 + 8, H - bh / 2 - 8); let ly = inY(sy + oy);
      for (const q of placed) if (Math.abs(lx - q[0]) < (bw + q[2]) / 2 + 4 && Math.abs(ly - q[1]) < bh + 4) ly = inY(q[1] + (ly < q[1] ? -1 : 1) * (bh + 6)); // on a narrow screen two labels may not share a spot
      placed.push([lx, ly, bw]);
      b.style.transform = `translate(${f1(lx - bw / 2)}px,${f1(ly - bh / 2)}px)`;
      b.lead.setAttribute('d', `M${xy(p)}L${f1(lx / k + x)} ${f1(ly / k + y)}`); b.lead.setAttribute('stroke-width', f1(1.4 / k * 10) / 10); b.dot.setAttribute('cx', f1(p[0])); b.dot.setAttribute('cy', f1(p[1])); b.dot.setAttribute('r', 3.4 / k);
    }
    svg.style.setProperty('--px', 1 / k);
    const v = VIEWS[st.view], put = (sel, p, dx, dy, on) => { const e = $(sel); e.hidden = !on; if (on) e.style.transform = `translate(${f1(clamp((p[0] - x) * k + dx, 4, W - e.offsetWidth - 4))}px,${f1(clamp((p[1] - y) * k + dy, 4, H - e.offsetHeight - 4))}px)`; };
    put('.kn-l-angle', now.mid, 8, -14, v.show.includes('angle') && st.g >= 8);
    put('.kn-l-lever', now.H, -30, -40, v.id === 'lever'); put('.kn-l-weight', now.wp, -44, 26 + 44 * k, v.id === 'lever');
  }

  /* ---- movement ---- */
  let raf = 0, prev = 0, phase = 0;
  const playB = $('.kn-play');
  function frame(ts) {
    raf = 0; const dt = Math.min(.05, (ts - prev) / 1000 || 0); prev = ts; let more = false;
    if (st.play) { phase += dt * .9; st.g = 50 - 50 * Math.cos(phase); more = true; draw(); }
    else if (st.goal != null) { const d = st.goal - st.g; if (still || Math.abs(d) < .4) { st.g = st.goal; st.goal = null; } else { st.g += d * Math.min(1, dt * 7); more = true; } draw(); }
    if (camera(ts)) more = true;
    if (more && st.vis) wake();
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  function stop() { st.play = false; playB.setAttribute('aria-pressed', 'false'); playB.querySelector('span').textContent = 'Play'; }
  function start() { st.goal = null; phase = Math.acos(clamp((50 - st.g) / 50, -1, 1)); st.play = true; playB.setAttribute('aria-pressed', 'true'); playB.querySelector('span').textContent = 'Pause'; prev = performance.now(); wake(); }
  playB.addEventListener('click', () => (st.play ? stop() : start()));
  slider.addEventListener('input', () => { stop(); st.goal = null; st.g = +slider.value; draw(); wake(); });
  $$('.kn-tools button').forEach((b) => b.addEventListener('click', () => { st.tool = b.dataset.tool; panel(); draw(); wake(); }));

  // drag the lower leg. A finger that starts elsewhere on the drawing still scrolls the page.
  const toLeg = (e) => { const r = svg.getBoundingClientRect(), k = st.cam[2] / r.width; return [st.cam[0] + (e.clientX - r.left) * k, st.cam[1] + (e.clientY - r.top) * k]; };
  const angleOf = (p) => { let a = Math.atan2(p[1], p[0]) * 180 / Math.PI; if (a < -90) a += 360; return a; };
  const grab = el('path', { class: 'kn-hit' }, svg); svg.insertBefore(grab, leaders);
  const hit = () => { const t = rad(st.g), P = [S(66, 95, t), S(56, 330, t), S(100, 400, t), S(184, 440, t), S(180, 486, t), S(-70, 486, t), S(-66, 330, t), S(-98, 120, t)]; grab.setAttribute('d', line(P) + 'Z'); };
  const drawAll = draw; draw = function () { drawAll(); hit(); };
  let held = null;
  grab.addEventListener('pointerdown', (e) => { stop(); st.goal = null; held = angleOf(toLeg(e)) - st.g; grab.setPointerCapture(e.pointerId); stage.classList.add('held'); $('.kn-hint').hidden = true; e.preventDefault(); });
  grab.addEventListener('pointermove', (e) => { if (held == null) return; st.g = clamp(angleOf(toLeg(e)) - held, 0, MAX); draw(); wake(); });
  const drop = () => { held = null; stage.classList.remove('held'); };
  grab.addEventListener('pointerup', drop); grab.addEventListener('pointercancel', drop);
  $$('.kn-part').forEach((g) => g.addEventListener('click', () => choose(g.dataset.part)));

  new ResizeObserver(() => { st.camFrom = null; wake(); }).observe(stage);
  new IntersectionObserver((en) => { st.vis = en[0].isIntersecting; if (st.vis) { prev = performance.now(); wake(); } }).observe(stage);
  root.classList.add('ready'); panel(); draw(); st.cam = target(); setView(0); prev = performance.now();
  if (!still) { st.g = 90; st.goal = 38; } wake();
})();
