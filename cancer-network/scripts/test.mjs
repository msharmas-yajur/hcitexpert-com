// node scripts/test.mjs: checks that need no browser. The plans hold together, every visit goes through no wall, the page
// says what the models show, and the built files send nothing anywhere.
import { readFile } from 'node:fs/promises';
import { CatmullRomCurve3, Matrix4, Quaternion, Vector3 } from 'three';
import { PLANS } from '../src/plans.js';
import { F } from '../src/kit.js';
import { pose, framePoints, fitView, schedule, TIME } from '../src/motion.js';
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
const page = await readFile(new URL('../../_pages/distributed-cancer-care-network.html', import.meta.url), 'utf8');
for (const id in PLANS) {
  const p = schedule(PLANS[id]());
  ok(p.parts.every((q) => ['x', 'y', 'z', 'sx', 'sy', 'sz'].every((k) => Number.isFinite(q[k])) && q.sx > 0 && q.sy > 0 && q.sz > 0), id + ': every part has a size');
  ok(p.parts.every((q) => q.t1 < TIME.wave && pose(q, TIME.end, 0)), id + ': every part lands before the colour wave');
  ok(new Set(p.stages.map((s) => s.id)).size === new Set(p.parts.map((q) => q.st)).size && p.parts.every((q) => p.stages.some((s) => s.id === q.st)), id + ': stages match the parts');
  // nobody stands or sits in a wall, and two people don't share a place
  p.staff.forEach((a, i) => p.staff.forEach((b, j) => { if (j > i) ok(Math.hypot(a.x - b.x, a.z - b.z) > 0.3, `${id}: two people at ${a.x.toFixed(1)},${a.z.toFixed(1)}`); }));
  let wall = [9, ''], thing = [9, '']; const W = p.parts.filter((q) => q.st === 'walls' && q.y - q.sy / 2 < F + 1.8), T = p.parts.filter((q) => /furniture|clinical|tech/.test(q.st) && q.y - q.sy / 2 < F + 1.6 && q.y + q.sy / 2 > F + 0.1);
  if (!p.map) p.stops.forEach((s) => {
    ok(!s.lost, `${id}: a way to ${s.id}`); const c = new CatmullRomCurve3(s.way.map(([x, z]) => new Vector3(x, 0, z)), false, 'centripetal');
    for (let k = 0; k <= 160; k++) { const q = c.getPointAt(k / 160), d = (o) => Math.hypot(Math.max(Math.abs(q.x - o.x) - o.sx / 2, 0), Math.max(Math.abs(q.z - o.z) - o.sz / 2, 0)); for (const o of W) { const v = d(o); if (v < wall[0]) wall = [v, s.id]; } for (const o of T) { const v = d(o); if (v < thing[0]) thing = [v, `${s.id} ${o.x.toFixed(1)},${o.z.toFixed(1)}`]; } }
  });
  if (!p.map) { ok(wall[0] > 0.2, `${id}: the visit clears the walls (${wall})`); ok(thing[0] > 0.18, `${id}: and the furniture (${thing})`); }
  // the camera: from any side, height and shape of window, everything stays inside the picture
  const f = framePoints(p), pts = f.low.concat(f.top.map(([x, y, z]) => [x, y > 4.5 ? 4 + (p.rise || 0) : 1, z])); let edge = 0;
  for (const q of p.parts) for (const y of [q.y - q.sy / 2, q.y + q.sy / 2]) ok(q.x > p.sheet.x0 - 2.5 && q.x < p.sheet.x1 + 2.5 && (p.map || y < 5.6 + (p.rise || 0)), `${id}: a part outside the frame at ${q.x.toFixed(1)},${y.toFixed(1)}`);
  for (let az = -180; az < 180; az += 30) for (const el of [8, 30, 60, 89]) for (const asp of [0.9, 1.6, 2.8]) for (const fov of [9, 33]) {
    const A = az * Math.PI / 180, E = el * Math.PI / 180, q = new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(new Vector3(Math.cos(E) * Math.sin(A), Math.sin(E), Math.cos(E) * Math.cos(A)), new Vector3(), new Vector3(0, 1, 0)));
    const X = new Vector3(1, 0, 0).applyQuaternion(q), Y = new Vector3(0, 1, 0).applyQuaternion(q), Z = new Vector3(0, 0, -1).applyQuaternion(q), ty = Math.tan(fov * Math.PI / 360) * 0.9, tx = ty * asp, [x, y, z] = fitView(pts, X, Y, Z, tx, ty);
    for (const c of pts) { const v = new Vector3(...c), d = v.dot(Z) - z; edge = Math.max(edge, d > 0 ? Math.max(Math.abs(v.dot(X) - x) / d / tx, Math.abs(v.dot(Y) - y) / d / ty) : 9); }
  }
  ok(edge <= 1.0001 && edge > 0.9, `${id}: everything stays in the picture and fills it (${edge.toFixed(3)})`);
  // the page
  const list = page.split(`class="dn-stops" data-plan="${id}">`)[1]?.split('</ol>')[0] || ''; ok((list.match(/data-go=/g) || []).length === p.stops.length, `${id}: one text per stop (${(list.match(/data-go=/g) || []).length} for ${p.stops.length})`);
  if (!p.map) { const rooms = p.rooms.filter((r) => !/orridor|Passage/.test(r.name)).length, label = { l1: 'Level 1, apex', l2: 'Level 2, hospital', l3: 'Level 3, day care', l4: 'Level 4, screening' }[id]; ok(page.includes(`<tr><td>${label}</td><td>${rooms}</td><td>${Math.round(p.area).toLocaleString('en-IN')}</td><td>${p.storeys}</td><td>${p.parts.length.toLocaleString('en-IN')}</td></tr>`), id + ': the table in the page is up to date'); }
  console.log(id, p.parts.length, 'parts, nearest wall', wall[0].toFixed(2), wall[1], ', nearest thing', thing[0].toFixed(2), thing[1]);
}
const js = await readFile(new URL('../../assets/cancer-network/app.js', import.meta.url), 'utf8'), css = await readFile(new URL('../../assets/cancer-network/app.css', import.meta.url), 'utf8');
ok(!/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|document\.cookie|eval\(/.test(js), 'app.js: no network, storage or eval'); ok(!css.includes('@import') && css.includes('.bc-frame'), 'app.css: the shared look is built in');
ok(js.includes('Copyright (c) 2026 Nyxera0x'), 'app.js: licence notice kept'); ok(!/[\u2013\u2014]/.test(page), 'page: no long dashes');
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
