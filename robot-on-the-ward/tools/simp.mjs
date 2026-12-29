// SPDX-License-Identifier: CERN-OHL-S-2.0
import fs from 'node:fs';
import { MeshoptSimplifier as S } from 'three/examples/jsm/libs/meshopt_simplifier.module.js';
await S.ready; const J = JSON.parse(fs.readFileSync('raw.json')), B = fs.readFileSync('raw.bin'), ab = B.buffer.slice(B.byteOffset, B.byteOffset + B.length), ERR = +(process.argv[2] || 3e-4), cr = Math.cos(32 * Math.PI / 180);
let T0 = 0, T1 = 0, V1 = 0; const parts = [], bufs = []; let off = 0;
const push = (a) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), pad = (4 - (b.length % 4)) % 4, o = off; bufs.push(b, Buffer.alloc(pad)); off += b.length + pad; return o; };
for (const p of J) {
  const P = new Float32Array(ab, p.o, p.v * 3), I = new Uint32Array(ab, p.o + p.v * 12, p.t * 3), big = Math.max(...p.hi.map((h, i) => h - p.lo[i]));
  const e = big < 20 ? ERR * 0.6 : ERR; let [R] = S.simplify(I, P, 3, 0, e, ['ErrorAbsolute', 'Prune']); if (R.length < 12) R = I;
  T0 += p.t; T1 += R.length / 3;
  // normals: smooth across edges softer than 32 degrees
  const n = R.length / 3, fn = new Float64Array(n * 3), ar = new Float64Array(n), at = new Map(); const g = (i, k) => P[i * 3 + k];
  for (let t = 0; t < n; t++) { const [a, b, c] = [R[t * 3], R[t * 3 + 1], R[t * 3 + 2]], u = [0, 1, 2].map((k) => g(b, k) - g(a, k)), v = [0, 1, 2].map((k) => g(c, k) - g(a, k)), N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...N) || 1; N.forEach((x, k) => (fn[t * 3 + k] = x / l)); ar[t] = l; for (const q of [a, b, c]) { if (!at.has(q)) at.set(q, []); at.get(q).push(t); } }
  const key = new Map(), pos = [], nor = [], idx = new Uint32Array(R.length), c = p.lo.map((l, i) => (l + p.hi[i]) / 2000), s = Math.max(...p.hi.map((h, i) => h - p.lo[i])) / 2000 * 1.0001;
  for (let t = 0; t < n; t++) for (let k = 0; k < 3; k++) { const q = R[t * 3 + k], N = [0, 0, 0]; for (const f of at.get(q)) { const d = fn[f * 3] * fn[t * 3] + fn[f * 3 + 1] * fn[t * 3 + 1] + fn[f * 3 + 2] * fn[t * 3 + 2]; if (d > cr) for (let m = 0; m < 3; m++) N[m] += fn[f * 3 + m] * ar[f]; } const l = Math.hypot(...N) || 1, h = N.map((x) => Math.round((x / l) * 127)), ky = q + ',' + h; let id = key.get(ky); if (id == null) { id = key.size; key.set(ky, id); for (let m = 0; m < 3; m++) pos.push(Math.max(-32767, Math.min(32767, Math.round(((g(q, m) - c[m]) / s) * 32767)))); nor.push(...h, 0); } idx[t * 3 + k] = id; }
  const nv = key.size; V1 += nv; const o = [push(new Int16Array(pos)), push(new Int8Array(nor)), push(nv < 65536 ? new Uint16Array(idx) : idx)]; parts.push({ link: p.link, id: p.id, v: nv, i: R.length, c: c.map((x) => +x.toFixed(6)), s: +s.toFixed(7), o });
  if (process.argv[3]) console.log(p.link, p.id, p.t, '>', n);
}
fs.writeFileSync('m.bin', Buffer.concat(bufs)); fs.writeFileSync('m.json', JSON.stringify(parts)); console.log('tris', T0, '>', T1, 'verts', V1, 'MB', off / 1e6);
