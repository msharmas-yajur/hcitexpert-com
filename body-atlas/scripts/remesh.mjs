// Rebuilds a solid as one smooth surface: voxelise, close small gaps, blur, extract (surface nets).
import { BufferGeometry, BufferAttribute } from 'three';

export function remesh(geo, { voxel, close = 0, blur = 2 }) {
  const P = geo.attributes.position.array, I = geo.index.array; geo.computeBoundingBox(); const b = geo.boundingBox;
  const pad = Math.ceil(close / voxel) + 4, o = [b.min.x - pad * voxel, b.min.y - pad * voxel, b.min.z - pad * voxel];
  const n = [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z].map((s) => Math.ceil(s / voxel) + 2 * pad), [nx, ny, nz] = n;
  const cols = Array.from({ length: nx * ny }, () => null);
  for (let t = 0; t < I.length; t += 3) { // rays along z
    const [a, c, d] = [I[t] * 3, I[t + 1] * 3, I[t + 2] * 3];
    const x = [P[a], P[c], P[d]].map((v) => (v - o[0]) / voxel + 1.3e-4), y = [P[a + 1], P[c + 1], P[d + 1]].map((v) => (v - o[1]) / voxel + 2.7e-4), z = [P[a + 2], P[c + 2], P[d + 2]].map((v) => (v - o[2]) / voxel);
    const A = (x[1] - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (y[1] - y[0]); if (Math.abs(A) < 1e-9) continue;
    for (let j = Math.ceil(Math.min(...y)); j <= Math.max(...y); j++) for (let i = Math.ceil(Math.min(...x)); i <= Math.max(...x); i++) {
      const u = ((i - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (j - y[0])) / A, v = ((x[1] - x[0]) * (j - y[0]) - (i - x[0]) * (y[1] - y[0])) / A;
      if (u < 0 || v < 0 || u + v > 1) continue; (cols[j * nx + i] ??= []).push([z[0] + u * (z[1] - z[0]) + v * (z[2] - z[0]), A > 0 ? 1 : -1]);
    }
  }
  const solid = new Uint8Array(nx * ny * nz);
  cols.forEach((c, q) => { if (!c) return; c.sort((p, r) => p[0] - r[0]); let w = 0; for (let k = 0; k < c.length - 1; k++) { w += c[k][1]; if (w) for (let m = Math.ceil(c[k][0]); m <= c[k + 1][0]; m++) solid[m * nx * ny + q] = 1; } });
  return fromField(sdf(solid, n, close / voxel), n, o, voxel, blur);
}
// Smooth surface through any function f(x, y, z) that is positive inside.
export function implicit(f, min, max, voxel, blur = 1) {
  const n = max.map((m, i) => Math.ceil((m - min[i]) / voxel)), F = new Float32Array(n[0] * n[1] * n[2]); let q = 0;
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) F[q++] = f(min[0] + i * voxel, min[1] + j * voxel, min[2] + k * voxel);
  return fromField(F, n, min, voxel, blur);
}
function edt(mask, want, [nx, ny, nz]) { // distance to the nearest voxel whose mask equals want
  const D = new Float32Array(mask.length); for (let i = 0; i < D.length; i++) D[i] = mask[i] === want ? 0 : 1e8;
  const m = Math.max(nx, ny, nz), f = new Float64Array(m), v = new Int32Array(m), z = new Float64Array(m + 1);
  const line = (s, st, n) => { for (let i = 0; i < n; i++) f[i] = D[s + i * st]; let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20;
    for (let q = 1; q < n; q++) { let r; do { r = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); } while (r <= z[k] && --k > -1); k++; v[k] = q; z[k] = r; z[k + 1] = 1e20; }
    k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; D[s + q * st] = (q - v[k]) ** 2 + f[v[k]]; } };
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) line((k * ny + j) * nx, 1, nx);
  for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) line(k * ny * nx + i, nx, ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) line(j * nx + i, nx * ny, nz);
  return D.map(Math.sqrt);
}
function sdf(solid, n, r) {
  let s = solid; if (r > 0) { const d = edt(solid, 1, n); s = Uint8Array.from(d, (v) => v <= r ? 1 : 0); }
  const inn = edt(s, 0, n), out = edt(s, 1, n); return inn.map((v, i) => (v > 0 ? v - .5 : .5 - out[i]) - (r > 0 ? r : 0));
}
function fromField(F, [nx, ny, nz], o, h, blur) {
  const st = [1, nx, nx * ny], N = [nx, ny, nz]; let G = F;
  for (let p = 0; p < blur * 2; p++) for (let a = 0; a < 3; a++) { const out = new Float32Array(G.length); for (let i = 0; i < G.length; i++) { const c = Math.floor(i / st[a]) % N[a]; out[i] = (G[i] * 2 + (c ? G[i - st[a]] : G[i]) + (c < N[a] - 1 ? G[i + st[a]] : G[i])) / 4; } G = out; }
  const V = [], idx = new Int32Array(G.length).fill(-1), T = [];
  const cor = []; for (let c = 0; c < 8; c++) cor.push([c & 1, c >> 1 & 1, c >> 2 & 1]);
  const at = (i, j, k) => i + j * nx + k * nx * ny;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const g = cor.map(([a, b, c]) => G[at(i + a, j + b, k + c)]); if (g.every((v) => v > 0) || g.every((v) => v <= 0)) continue;
    let s = [0, 0, 0], m = 0; for (let a = 0; a < 8; a++) for (const e of [1, 2, 4]) { const b = a | e; if (b === a || (g[a] > 0) === (g[b] > 0)) continue; const t = g[a] / (g[a] - g[b]); for (let q = 0; q < 3; q++) s[q] += cor[a][q] + t * (cor[b][q] - cor[a][q]); m++; }
    idx[at(i, j, k)] = V.length / 3; V.push(o[0] + (i + s[0] / m) * h, o[1] + (j + s[1] / m) * h, o[2] + (k + s[2] / m) * h);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const q = at(i, j, k), p = G[q] > 0;
    for (let a = 0; a < 3; a++) { if (p === G[q + st[a]] > 0) continue; const u = st[(a + 1) % 3], w = st[(a + 2) % 3]; const f = [idx[q], idx[q - u], idx[q - u - w], idx[q - w]]; if (f.some((v) => v < 0)) continue; if (p) T.push(f[0], f[1], f[2], f[0], f[2], f[3]); else T.push(f[0], f[2], f[1], f[0], f[3], f[2]); } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(V), 3)); g.setIndex(new BufferAttribute(new Uint32Array(T), 1)); return g;
}
