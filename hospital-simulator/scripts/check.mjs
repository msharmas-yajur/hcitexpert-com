// node scripts/check.mjs : walks the whole day in small steps and reports anyone who goes through a wall, or two bodies in the same place.
// The idea of a collision sweep comes from Nyxera0x/simulator. This one works on circles and is written from scratch.
import { MOVERS, WALLS, DUR, STEPS, ENTRIES, SOURCES, FLIGHT, minutes, stepAt, doing } from '../src/data.js';
const BIG = { ambulance: [[0, 1.5], [0, 0], [0, -1.5]], auto: [[0, 0.5], [0, -0.5]], car: [[0, 1], [0, -1]], car2: [[0, 1], [0, -1]], bed: [[0, 0.75], [0, -0.75]] }, R = { ambulance: 1.05, auto: 0.75, car: 0.95, car2: 0.95, bed: 0.55, trolley: 0.35 };
const FIXED = Object.entries({ 'bay 2 bed': [-20.5, 1.75], 'ward bed 1': [12.2, 1.75], 'ward bed 2': [15, 1.75], 'ward bed 4': [24.6, 1.75], 'recovery bed 1': [16.4, -12] });
const circles = (id, p) => (BIG[MOVERS[id].kind] || [[0, 0]]).map(([dx, dz]) => [p.x + Math.sin(p.a) * dz + Math.cos(p.a) * dx, p.z + Math.cos(p.a) * dz - Math.sin(p.a) * dx, R[MOVERS[id].kind] || 0.33]);
const hits = new Map(), hit = (k, t) => { const h = hits.get(k) || [t, t]; h[1] = t; hits.set(k, h); };
const ids = Object.keys(MOVERS), pair = (a, b) => [a, b].sort().join('+'), fine = new Set(['meera+bed', 'bed+porter', 'stretcher+paramedic', 'trolley+wardNurse', 'ambulance+paramedic', 'ambulance+stretcher', 'auto+meera'].map((s) => pair(...s.split('+'))));
let top = {}, prev = {};
for (let t = 0; t <= DUR; t += 0.05) {
  const now = {}; for (const id of ids) { const p = MOVERS[id].get(t); if (p.hidden) { delete prev[id]; continue; } now[id] = { p, c: circles(id, p) }; if (![p.x, p.z, p.a].every(Number.isFinite)) hit(`${id}: bad number`, t); if (prev[id] && !(id === 'trolley')) { const v = Math.hypot(p.x - prev[id].x, p.z - prev[id].z) / 0.05; if (v > (top[id] || 0)) top[id] = v; } prev[id] = p; }
  for (const id in now) for (const [x, z, r] of now[id].c) {
    for (const w of WALLS) { const [u, v] = w.dir === 'x' ? [x, z] : [z, x], open = (w.gaps || []).some(([a, b]) => u - r * 0.8 > a && u + r * 0.8 < b); if (Math.abs(v - w.at) < r && u > w.from - r && u < w.to + r && !open) hit(`${id} / wall ${w.dir} at ${w.at}`, t); }
    for (const [n, [fx, fz]] of FIXED) for (const dz of [0.75, 0, -0.75]) if (Math.hypot(x - fx, z - fz - dz) < r + 0.5 && !(now[id].p.lying)) hit(`${id} / ${n}`, t);
  }
  const l = Object.keys(now); for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) if (!fine.has(pair(l[i], l[j])) && !(now[l[i]].p.lying || now[l[j]].p.lying)) for (const a of now[l[i]].c) for (const b of now[l[j]].c) if (Math.hypot(a[0] - b[0], a[1] - b[1]) < a[2] + b[2] - 0.08) hit(`${l[i]} / ${l[j]}`, t);
}
let bad = hits.size; for (const [k, [a, b]] of hits) console.log('HIT', k, a.toFixed(1), 'to', b.toFixed(1));
for (let t = 0.1; t < DUR; t += 0.1) if (minutes(t) < minutes(t - 0.1)) { bad++; console.log('clock goes back at', t); break; }
for (const s of STEPS) for (const k of s.src) if (!SOURCES[k]) { bad++; console.log('no source', k); }
STEPS.forEach((s, i) => { const n = ENTRIES.filter((e) => stepAt(e.t) === i && stepAt(e.t + FLIGHT) === i).length, m = ENTRIES.filter((e) => stepAt(e.t) === i).length; if (n !== m) { bad++; console.log('entry lands in the next step', s.name); } console.log(String(i + 1).padStart(2), s.name.padEnd(9), 'entries', m); });
console.log('fastest', Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => k + ' ' + v.toFixed(1)).join(', '));
console.log(bad ? bad + ' problems' : 'all clear'); process.exit(bad ? 1 : 0);
