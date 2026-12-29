// node scripts/test.mjs: checks that need no browser. The plan holds together, the walk goes through no wall, the page
// says what the model shows, and the built files send nothing anywhere.
import { readFile } from 'node:fs/promises';
import { CatmullRomCurve3, Matrix4, Quaternion, Vector3 } from 'three';
import { makePlan, schedule, seeded, TIME, F } from '../src/plan.js';
import { pose, framePoints, fitView } from '../src/motion.js';
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
const page = await readFile(new URL('../../_pages/blueprint-clinic.html', import.meta.url), 'utf8');
for (const n of [1, 2, 3]) {
  const p = schedule(makePlan(n), seeded());
  ok(p.parts.every((q) => ['x', 'y', 'z', 'sx', 'sy', 'sz'].every((k) => Number.isFinite(q[k])) && q.sx > 0 && q.sy > 0 && q.sz > 0), n + ': every part has a size');
  ok(p.parts.every((q) => q.t1 < TIME.wave && pose(q, TIME.end, 0)), n + ': every part lands before the colour wave');
  // the walk: no closer than 20 cm to a wall, a shut door excepted, nor to anything standing on the floor
  let worst = [9, ''], fur = [9, ''];
  p.stops.forEach((s, i) => {
    const prev = p.stops[i - 1], c = new CatmullRomCurve3([...(prev ? [prev.at] : []), ...s.way, s.at].map(([x, z]) => new Vector3(x, 0, z)), false, 'centripetal');
    for (let k = 0; k <= 200; k++) { const q = c.getPointAt(k / 200);
      for (const w of p.walls) { const [u, v] = w.ax === 'x' ? [q.x, q.z] : [q.z, q.x]; const runs = []; let at = w.a; for (const h of w.holes.filter((h) => h.door).sort((a, b) => a.a - b.a)) { runs.push([at, h.a]); at = h.b; } runs.push([at, w.b]); for (const [a, b] of runs) { const d = Math.hypot(Math.max(a - u, 0, u - b), Math.max(Math.abs(v - w.at) - w.th / 2, 0)); if (d < worst[0]) worst = [d, s.id]; } }
      for (const o of p.parts) if (/furniture|clinical|tech/.test(o.st) && o.y - o.sy / 2 < F + 1.5 && o.y + o.sy / 2 > F + 0.1) { const d = Math.hypot(Math.max(Math.abs(q.x - o.x) - o.sx / 2, 0), Math.max(Math.abs(q.z - o.z) - o.sz / 2, 0)); if (d < fur[0]) fur = [d, s.id + ' ' + o.st + ' ' + o.x.toFixed(1) + ',' + o.z.toFixed(1)]; }
    }
  });
  console.log(n, 'doctors', p.parts.length, 'parts; nearest wall', worst[0].toFixed(2), worst[1], '; nearest object', fur[0].toFixed(2), fur[1]);
  ok(worst[0] > 0.2, n + ': the walk clears the walls'); ok(fur[0] > 0.1, n + ': the walk clears the furniture');
  const low = p.parts.filter((q) => q.st === 'furniture' && q.sx > 0.3 && q.c === '#C99A66'); ok(low.some((q) => Math.abs(q.y + q.sy / 2 - F - 0.78) < 1e-6) && low.some((q) => Math.abs(q.y + q.sy / 2 - F - 0.94) < 1e-6), n + ': desk 78 cm and counter 94 cm, as the page says');
  // every seat, box and couch keeps out of the turning circle
  for (const m of p.marks.filter((m) => m.t === 'circle')) for (const o of p.parts) if (/furniture|clinical/.test(o.st) && o.y - o.sy / 2 < F + 0.3) { const d = Math.hypot(Math.max(Math.abs(m.x - o.x) - o.sx / 2, 0), Math.max(Math.abs(m.z - o.z) - o.sz / 2, 0)); ok(d > m.r - 0.02, `${n}: turning circle blocked by ${o.st} at ${o.x.toFixed(2)},${o.z.toFixed(2)} (${d.toFixed(2)})`); }
  for (const h of p.doors.filter((h) => !h.shut && !h.glass && !h.exit)) if (h.c === '#5B3BD6') ok(h.b - h.a - 0.1 - 0.042 >= 0.9, n + ': consulting door 90 cm clear');
  // the camera: from any side, height and shape of window, the sheet, building and trees stay inside the picture
  const pts = framePoints(p); let edge = 0;
  for (let az = -180; az < 180; az += 20) for (const el of [8, 25, 45, 70, 89]) for (const asp of [0.9, 1.6, 2.8]) for (const fov of [9, 33]) {
    const A = az * Math.PI / 180, E = el * Math.PI / 180, q = new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(new Vector3(Math.cos(E) * Math.sin(A), Math.sin(E), Math.cos(E) * Math.cos(A)), new Vector3(), new Vector3(0, 1, 0)));
    const X = new Vector3(1, 0, 0).applyQuaternion(q), Y = new Vector3(0, 1, 0).applyQuaternion(q), Z = new Vector3(0, 0, -1).applyQuaternion(q), ty = Math.tan(fov * Math.PI / 360) * 0.9, tx = ty * asp, [x, y, z] = fitView(pts, X, Y, Z, tx, ty);
    for (const c of pts) { const v = new Vector3(...c), d = v.dot(Z) - z; edge = Math.max(edge, d > 0 ? Math.max(Math.abs(v.dot(X) - x) / d / tx, Math.abs(v.dot(Y) - y) / d / ty) : 9); }
  }
  ok(edge <= 1.0001, n + ': everything stays in the picture (' + edge.toFixed(3) + ')'); ok(edge > 0.9, n + ': and fills it');
  if (n === 2) { ok(page.includes(`>${p.parts.length.toLocaleString('en-IN')}</span> parts`), 'page: part count'); ok(page.includes(`>${p.seats}</span> waiting seats`), 'page: seats ' + p.seats); ok(page.includes(`>${p.area.toFixed(0)}</span> square`), 'page: area'); }
  ok((page.match(/data-go=/g) || []).length === p.stops.length, 'page: one text per stop');
}
const js = await readFile(new URL('../../assets/blueprint-clinic/app.js', import.meta.url), 'utf8');
ok(!/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|document\.cookie|eval\(/.test(js), 'app.js: no network, storage or eval');
ok(js.includes('Copyright (c) 2026 Nyxera0x'), 'app.js: licence notice kept');
ok(!/[\u2013\u2014]/.test(page), 'page: no long dashes');
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
