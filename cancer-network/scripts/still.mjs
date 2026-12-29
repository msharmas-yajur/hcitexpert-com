// A small ray tracer for still pictures of the clinic: the no-WebGL fallback, the share picture, and quick checks of the
// plan without a browser. node scripts/still.mjs <out.png> --w 1200 --h 630 --spp 8 --t 27 --az 32 --el 38 --r 24 [--fov 34] [--tx --ty --tz] [--roof 0|1] [--n 2] [--eye x,y,z --look x,y,z] [--sheet file.rgba]
import { writeFile } from 'node:fs/promises';
import { deflateSync } from 'node:zlib';
import { F } from '../src/kit.js';
import { PLANS } from '../src/plans.js';
import { pose, tintAt, schedule, seeded, TIME } from '../src/motion.js';
const A = Object.fromEntries(process.argv.slice(3).join(' ').split('--').filter(Boolean).map((s) => { const [k, ...v] = s.trim().split(' '); return [k, v.join(' ')]; }));
const num = (k, d) => (A[k] === undefined ? d : +A[k]);
const W = num('w', 1200), H = num('h', 630), SPP = num('spp', 6), t = num('t', 27), roof = num('roof', 0);
const plan = schedule(PLANS[A.p || 'l4']());
const hex = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
const prims = [];
const push = (k, q) => prims.push({ k, ...q });
for (const p of plan.parts) {
  if (p.m === 'wire' && num('wire', 1) === 0) continue;
  const s = pose(p, t, roof ? 0 : 1, num('cut', 0)); if (!s) continue;
  // rotation: y then z then x, as the page does
  const cy = Math.cos(s.ry), sy = Math.sin(s.ry), cz = Math.cos(s.rz), sz = Math.sin(s.rz), cx = Math.cos(s.rx), sx = Math.sin(s.rx);
  const Ry = [[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]], Rz = [[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]], Rx = [[1, 0, 0], [0, cx, -sx], [0, sx, cx]];
  const mul = (a, b) => a.map((r) => [0, 1, 2].map((j) => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j]));
  const R = mul(mul(Ry, Rx), Rz), c = hex(p.c).map((v, i) => { const [m, f, tint] = tintAt(p, t, plan); const base = [0.8, 0.79, 0.84][i] * (1 - m) + v * p.sh * m; return base * (1 - f) + hex(tint)[i] * f; });
  push(p.k, { c0: [s.x, s.y, s.z], h: [p.sx * s.k / 2, s.sy * s.k / 2, p.sz * s.k / 2], R, id: s.rx === 0 && s.rz === 0 && s.ry === 0, col: c, m: p.m, live: tintAt(p, t, plan)[0] });
}
for (const s of t > 24 ? plan.staff : []) { const y = F + (s.lift || 0), v = { s: [0, 1], n: [0, -1], e: [1, 0], w: [-1, 0] }[s.dir]; if (s.pose === 'lie') { const h = v[0] ? [0.62, 0.15, 0.2] : [0.2, 0.15, 0.62]; push('box', { c0: [s.x + v[0] * 0.15, y + (s.lift ? 0.1 : 0.78), s.z + v[1] * 0.15], h, id: true, col: hex(s.c), live: 1 }); push('ball', { c0: [s.x - v[0] * 0.62, y + (s.lift ? 0.12 : 0.84), s.z - v[1] * 0.62], h: [0.13, 0.13, 0.13], id: true, col: hex('#D9B08C'), live: 1 }); continue; } const b = s.pose === 'sit' ? [0.48, 1.12] : [0.02, 1.4]; push('cyl', { c0: [s.x, y + (b[0] + b[1]) / 2, s.z], h: [0.17, (b[1] - b[0]) / 2, 0.17], id: true, col: hex(s.c), live: 1 }); push('ball', { c0: [s.x, y + b[1] + 0.17, s.z], h: [0.13, 0.15, 0.13], id: true, col: hex('#D9B08C'), live: 1 }); }
for (const q of prims) { const e = q.id ? q.h : [0, 1, 2].map((i) => Math.abs(q.R[i][0]) * q.h[0] + Math.abs(q.R[i][1]) * q.h[1] + Math.abs(q.R[i][2]) * q.h[2]); q.lo = q.c0.map((v, i) => v - e[i]); q.hi = q.c0.map((v, i) => v + e[i]); }
// tree of boxes
const build = (L) => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const q of L) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], q.lo[i]); hi[i] = Math.max(hi[i], q.hi[i]); } if (L.length <= 3) return { lo, hi, L }; const ax = [0, 1, 2].sort((a, b) => hi[b] - lo[b] - hi[a] + lo[a])[0]; L.sort((a, b) => a.c0[ax] - b.c0[ax]); const m = L.length >> 1; return { lo, hi, a: build(L.slice(0, m)), b: build(L.slice(m)) }; };
const tree = build(prims);
const hitBox = (n, o, i, T) => { let a = 0, b = T; for (let k = 0; k < 3; k++) { let p = (n.lo[k] - o[k]) * i[k], q = (n.hi[k] - o[k]) * i[k]; if (p > q) { const s = p; p = q; q = s; } if (p > a) a = p; if (q < b) b = q; if (a > b) return -1; } return a; };
const hit = { t: 0, q: null, N: [0, 0, 0] };
const prim = (q, o, d) => {
  let p = [o[0] - q.c0[0], o[1] - q.c0[1], o[2] - q.c0[2]], v = d; const R = q.R;
  if (!q.id) { p = [0, 1, 2].map((j) => R[0][j] * p[0] + R[1][j] * p[1] + R[2][j] * p[2]); v = [0, 1, 2].map((j) => R[0][j] * d[0] + R[1][j] * d[1] + R[2][j] * d[2]); }
  const h = q.h; let tt = -1, N = null;
  if (q.k === 'box') { let a = -1e9, b = 1e9, ax = 0; for (let k = 0; k < 3; k++) { const iv = 1 / (v[k] || 1e-12); let u = (-h[k] - p[k]) * iv, w = (h[k] - p[k]) * iv; if (u > w) { const s = u; u = w; w = s; } if (u > a) { a = u; ax = k; } if (w < b) b = w; } if (a > b || b < 1e-4) return; if (a < 1e-4) return; tt = a; N = [0, 0, 0]; N[ax] = v[ax] > 0 ? -1 : 1; }
  else if (q.k === 'ball') { const P = p.map((x, i) => x / h[i]), V = v.map((x, i) => x / h[i]); const a = V[0] ** 2 + V[1] ** 2 + V[2] ** 2, b = P[0] * V[0] + P[1] * V[1] + P[2] * V[2], c = P[0] ** 2 + P[1] ** 2 + P[2] ** 2 - 1, D = b * b - a * c; if (D < 0) return; tt = (-b - Math.sqrt(D)) / a; N = P.map((x, i) => (x + V[i] * tt) / h[i]); }
  else { const r = h[0], a = v[0] ** 2 + v[2] ** 2, b = p[0] * v[0] + p[2] * v[2], c = p[0] ** 2 + p[2] ** 2 - r * r; const D = b * b - a * c; if (D >= 0 && a > 1e-12) { const u = (-b - Math.sqrt(D)) / a, y = p[1] + v[1] * u; if (Math.abs(y) <= h[1]) { tt = u; N = [p[0] + v[0] * u, 0, p[2] + v[2] * u]; } } const s = v[1] > 0 ? -1 : 1, u = (s * h[1] - p[1]) / (v[1] || 1e-12); if (u > 1e-4 && (p[0] + v[0] * u) ** 2 + (p[2] + v[2] * u) ** 2 <= r * r && (tt < 1e-4 || u < tt)) { tt = u; N = [0, s, 0]; } }
  if (tt > 1e-4 && tt < hit.t) { hit.t = tt; hit.q = q; hit.N = N; }
};
const trace = (o, d, T, any) => { hit.t = T; hit.q = null; const iv = d.map((x) => 1 / (x || 1e-12)), st = [tree]; while (st.length) { const n = st.pop(); if (hitBox(n, o, iv, hit.t) < 0) continue; if (n.L) { for (const q of n.L) { if (any && (q.m === 'glass')) continue; prim(q, o, d); if (any && hit.q) return true; } } else st.push(n.a, n.b); } return !!hit.q; };
const nrm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); }, sub = (a, b) => a.map((x, i) => x - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
let eye, look; const rad = Math.PI / 180;
if (A.stop) { const q = plan.stops.find((v) => v.id === A.stop); if (A.in) { A.eye = [q.at[0], plan.ground(...q.at) + num('hgt', 1.6), q.at[1]].join(); A.look = [q.look[0], F + q.look[1], q.look[2]].join(); } else { A.r = q.up.r; A.az = q.up.az; A.el = q.up.el; [A.tx, A.ty, A.tz] = q.up.t; } }
if (A.eye) { eye = A.eye.split(',').map(Number); look = A.look.split(',').map(Number); } else { const tg = [num('tx', plan.W / 2), num('ty', 0.8), num('tz', plan.D / 2 + 0.4)], r = num('r', 24), az = num('az', 30) * rad, el = num('el', 38) * rad; look = tg; eye = [tg[0] + r * Math.cos(el) * Math.sin(az), tg[1] + r * Math.sin(el), tg[2] + r * Math.cos(el) * Math.cos(az)]; }
const fw = nrm(sub(look, eye)), rt = nrm(cross(fw, [0, 1, 0])), up = cross(rt, fw), tf = Math.tan(num('fov', 34) * rad / 2);
const sun = nrm([0.55, 1.15, 0.62]), bg = hex('#E9E6F5'), sheet = hex('#2B1190'); const rnd = seeded(3);
const S = plan.sheet;
const shade = (o, d, depth = 0) => {
  const any = trace(o, d, 1e4); let T = hit.t, q = hit.q, N = hit.N, col, live = 1;
  const g = d[1] < 0 ? -o[1] / d[1] : 1e9;
  if (g < T) { const x = o[0] + d[0] * g, z = o[2] + d[2] * g; T = g; q = null; N = [0, 1, 0]; const inS = x > S.x0 && x < S.x1 && z > S.z0 && z < S.z1; if (inS) { const m = (v) => Math.abs(v - Math.round(v)) < 0.012; col = m(x) || m(z) ? sheet.map((v) => v + 0.05) : sheet; } else { const sh = trace([x, 0.002, z], sun, 60, true); return bg.map((v) => v * (sh ? 0.72 : 1)); } }
  else if (!any) return bg; else { if (!q.id) { const R = q.R; N = [0, 1, 2].map((i) => R[i][0] * N[0] + R[i][1] * N[1] + R[i][2] * N[2]); } N = nrm(N); col = q.col; live = q.live; }
  const P = [o[0] + d[0] * T, o[1] + d[1] * T, o[2] + d[2] * T].map((v, i) => v + N[i] * 0.002);
  if (q && q.m === 'glass' && live > 0.3 && depth < 5) { const b = shade([P[0] + d[0] * 0.05, P[1] + d[1] * 0.05, P[2] + d[2] * 0.05], d, depth + 1); return b.map((v, i) => v * 0.82 + col[i] * 0.14 + 0.02); }
  if (q && (q.m === 'glow' || q.m === 'wire') && live > 0.3) return col.map((v) => v * 1.05);
  const j = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5], L = nrm(sun.map((v, i) => v + j[i] * 0.09)); const nl = Math.max(0, dot(N, L)); let s = 0; if (nl > 0) s = trace(P, L, 60, true) ? 0 : nl;
  let a = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5]; a = nrm(a); const dd = nrm(N.map((v, i) => v + a[i] * 0.98)); const occ = trace(P, dd, 4, true) ? 0.38 : 1;
  const amb = (0.42 + 0.16 * N[1]) * occ; return col.map((v, i) => v * (s * [0.92, 0.88, 0.8][i] + amb * [0.95, 0.95, 1.08][i]));
};
const out = Buffer.alloc((W * 3 + 1) * H);
for (let y = 0; y < H; y++) { out[y * (W * 3 + 1)] = 0; for (let x = 0; x < W; x++) { const c = [0, 0, 0]; for (let s = 0; s < SPP; s++) { const u = ((x + rnd()) / W * 2 - 1) * tf * W / H, v = (1 - (y + rnd()) / H * 2) * tf; const d = nrm(fw.map((f, i) => f + rt[i] * u + up[i] * v)); const k = shade(eye, d); for (let i = 0; i < 3; i++) c[i] += Math.min(1.2, k[i]); } for (let i = 0; i < 3; i++) out[y * (W * 3 + 1) + 1 + x * 3 + i] = Math.min(255, 255 * Math.min(1, c[i] / SPP) ** (1 / 2.2)); } }
const crcT = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; }), crc = (b) => { let c = ~0; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
const chunk = (ty, d) => { const b = Buffer.concat([Buffer.from(ty), d]), o = Buffer.alloc(8 + d.length + 4); o.writeUInt32BE(d.length, 0); b.copy(o, 4); o.writeUInt32BE(crc(b), 8 + d.length); return o; };
const ih = Buffer.alloc(13); ih.writeUInt32BE(W, 0); ih.writeUInt32BE(H, 4); ih[8] = 8; ih[9] = 2;
await writeFile(process.argv[2], Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', deflateSync(out)), chunk('IEND', Buffer.alloc(0))]));
console.log('wrote', process.argv[2], prims.length, 'parts');
