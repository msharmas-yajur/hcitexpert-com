// Where a part is at time t, and how much of its real colour it shows. Shared by the page and by scripts/still.mjs.
// The idea of clay parts that flash their system's colour as they land, and of a wave that turns clay into the real
// thing, comes from Nyxera0x/blueprint (houses/courtyard/film.py), MIT licence.
import { STAGES, TIME, F, H } from './plan.js';

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smoother = (x) => { x = clamp(x); return x * x * x * (x * (6 * x - 15) + 10); };
const TINT = Object.fromEntries(STAGES.map((s) => [s.id, s.tint]));
const S = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, k: 1, sy: 1 };
/** Height above the floor at which an opened building is cut. */
export const CUT = 1.5;

/** The pose of part p at time t. lift: 0 roof on, 1 roof away. cut: 0 full walls, 1 walls cut at CUT. Null while the part is not there. */
export function pose(p, t, lift = 0, cut = 0) {
  if (t < p.t0) return null;
  const u = clamp((t - p.t0) / p.dur), e = 1 - (1 - u) ** 3;
  S.x = p.x + p.fx * (1 - e); S.z = p.z + p.fz * (1 - e); S.y = p.y + p.fy * (1 - e) ** 1.3;
  S.rx = p.rx || 0; S.rz = p.rz || 0; S.ry = p.sp * (1 - e); S.k = 0.35 + 0.65 * Math.min(1, u * 2.2);
  S.sy = p.sy;
  if (cut > 0 && !p.keep && p.m !== 'wire' && !p.lift && p.st !== 'outside' && u >= 1) {
    const top = F + H + (CUT - H) * smoother(cut), low = p.y - p.sy / 2;
    if (low >= top - 0.005) return null;
    if (low + p.sy > top && p.k === 'box' && !p.rx && !p.rz) { S.sy = top - low; S.y = low + S.sy / 2; }
  }
  if (p.can && cut > 0) { const v = smoother(cut * 1.5); if (v >= 0.999) return null; S.k *= 1 - v; }
  if (p.lift && lift > 0) { const v = smoother(clamp(lift * 1.35 - (p.x + p.z) * 0.012)); if (v >= 0.999) return null; S.y += v * 5; S.k *= 1 - v; }
  return S;
}

/** [how real 0..1, flash 0..1, flash colour] */
export function tintAt(p, t, plan) {
  const d = Math.hypot(p.x - plan.xP / 2 - 1, p.z - 8) * 0.13, m = smoother((t - TIME.wave - d) / 0.7);
  const f = t < p.t1 ? 0.25 + 0.75 * clamp((t - p.t0) / p.dur) : Math.exp(-(t - p.t1) * 2.6);
  return [m, m > 0 ? f * (1 - m) : f < 0.01 ? 0 : f, TINT[p.st]];
}

/** Corners of everything that has to stay in the picture: the sheet, the building with its roof on, the trees and the sign. */
export function framePoints(plan) {
  const r = sheetRect(plan), out = [], box = (x0, x1, y0, y1, z0, z1) => { for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) out.push([x, y, z]); };
  box(r.x0, r.x1, 0, 0, r.z0, r.z1); box(0, plan.W, 0, 4, 0, plan.D);
  for (const p of plan.parts) if (p.st === 'outside' && p.y + p.sy / 2 > 1.5) box(p.x - p.sx / 2, p.x + p.sx / 2, p.y - p.sy / 2, p.y + p.sy / 2, p.z - p.sz / 2, p.z + p.sz / 2);
  return out;
}
/** Where a camera must stand, looking along f with r to its right and u above, for every point to fit. tx and ty are the
 *  tangents of the half angles to fill. Returns [right, up, forward]. The maximum is a soft one, so the camera moves without jerks. */
export function fitView(pts, r, u, f, tx, ty, soft = 0.12) {
  const dot = (p, v) => p[0] * v.x + p[1] * v.y + p[2] * v.z, most = (fn) => { let m = -Infinity, s = 0; for (const p of pts) m = Math.max(m, fn(p)); for (const p of pts) s += Math.exp((fn(p) - m) / soft); return m + soft * Math.log(s); };
  const R = most((p) => dot(p, r) - tx * dot(p, f)), L = most((p) => -dot(p, r) - tx * dot(p, f)), U = most((p) => dot(p, u) - ty * dot(p, f)), D = most((p) => -dot(p, u) - ty * dot(p, f));
  return [(R - L) / 2, (U - D) / 2, Math.min(-(R + L) / (2 * tx), -(U + D) / (2 * ty))];
}

/** The sheet of blueprint paper the clinic stands on. */
export const sheetRect = (plan) => ({ x0: -3.4, x1: plan.W + 3.4, z0: -2.6, z1: plan.D + 5.6 });
