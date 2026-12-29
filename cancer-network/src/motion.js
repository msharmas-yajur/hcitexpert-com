// The clock, and where a part is at time t and how much of its real colour it shows. Shared by the page and the scripts.
// The idea of clay parts that flash their system's colour as they land, and of a wave that turns clay into the real
// thing, comes from Nyxera0x/blueprint (houses/courtyard/film.py), MIT licence. Carried over from hcitexpert.com/blueprint-clinic/.
import { F, H } from './kit.js';

export const TIME = { hold: 1.5, wave: 21.6, lift: 24.6, end: 27.0 };
export const WINDOW = { ground: [1.5, 3.0], floor: [2.9, 4.9], walls: [4.6, 11.0], open: [10.4, 12.4], furniture: [12.0, 14.6], clinical: [14.2, 16.2], tech: [15.8, 17.6], outside: [17.2, 18.9], roof: [18.7, 20.6] };

export function schedule(plan, rand = seeded()) {
  const by = {}, win = plan.windowAt || WINDOW; for (const p of plan.parts) (by[p.st] ??= []).push(p);
  for (const id in by) {
    const list = by[id]; list.forEach((p, i) => { p.key = p.o ?? i * 0.05; }); list.sort((a, b) => a.key - b.key); const [a, b] = win[id];
    list.forEach((p, i) => {
      p.t0 = a + (b - a) * (i / Math.max(1, list.length - 1)) + rand() * 0.12; p.dur = 0.55 + rand() * 0.3; p.t1 = p.t0 + p.dur;
      const ang = rand() * 6.283, far = 0.6 + rand() * 2.2; p.fx = Math.cos(ang) * far; p.fz = Math.sin(ang) * far; p.fy = 3.2 + rand() * 2.6; p.sp = (rand() - 0.5) * 2.4; p.sh = 0.965 + rand() * 0.07; p.d = Math.hypot(p.x - plan.wave[0], p.z - plan.wave[1]) * 1.55 / Math.hypot(plan.W, plan.D);
    });
  }
  return plan;
}
export function seeded(s = 7) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smoother = (x) => { x = clamp(x); return x * x * x * (x * (6 * x - 15) + 10); };
const S = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, k: 1, sy: 1 };
/** Height above the floor at which an opened building is cut. */
export const CUT = 1.5;

/** The pose of part p at time t. lift: 0 roof on, 1 roof away. cut: 0 full walls, 1 walls cut at CUT. Null while the part is not there. */
export function pose(p, t, lift = 0, cut = 0) {
  if (t < p.t0) return null;
  const u = clamp((t - p.t0) / p.dur), e = 1 - (1 - u) ** 3;
  S.x = p.x + p.fx * (1 - e); S.z = p.z + p.fz * (1 - e); S.y = p.y + p.fy * (1 - e) ** 1.3;
  S.rx = p.rx || 0; S.rz = p.rz || 0; S.ry = (p.ry || 0) + p.sp * (1 - e); S.k = 0.35 + 0.65 * Math.min(1, u * 2.2); S.sy = p.sy;
  if (cut > 0 && !p.keep && p.m !== 'wire' && !p.lift && !p.whole && p.st !== 'outside' && u >= 1) {
    const top = F + H + (CUT - H) * smoother(cut), low = p.y - p.sy / 2;
    if (low >= top - 0.005) return null;
    if (low + p.sy > top && p.k === 'box' && !p.rx && !p.rz) { S.sy = top - low; S.y = low + S.sy / 2; }
  }
  if (p.can && cut > 0) { const v = smoother(cut * 1.5); if (v >= 0.999) return null; S.k *= 1 - v; }
  if (p.lift && lift > 0) { const v = smoother(clamp(lift * 1.35 - p.d * 0.22)); if (v >= 0.999) return null; S.y += v * 5; S.k *= 1 - v; }
  return S;
}

const TINTS = new WeakMap();
/** [how real 0..1, flash 0..1, flash colour] */
export function tintAt(p, t, plan) {
  let tint = TINTS.get(plan); if (!tint) TINTS.set(plan, (tint = Object.fromEntries(plan.stages.map((s) => [s.id, s.tint]))));
  const m = smoother((t - TIME.wave - p.d) / 0.7), f = t < p.t1 ? 0.25 + 0.75 * clamp((t - p.t0) / p.dur) : Math.exp(-(t - p.t1) * 2.6);
  return [m, m > 0 ? f * (1 - m) : f < 0.01 ? 0 : f, tint[p.st]];
}

/** Corners of everything that has to stay in the picture: the sheet, the building, the trees and the sign. The building's top is given
 *  apart, as it changes while the upper floors land and lift away. */
export function framePoints(plan) {
  const r = plan.sheet, low = [], box = (x0, x1, y0, y1, z0, z1, to = low) => { for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) to.push([x, y, z]); };
  box(r.x0, r.x1, 0, 0, r.z0, r.z1); if (!plan.map) box(0, plan.W, 0, 4, 0, plan.D);
  for (const p of plan.parts) if ((p.st === 'outside' || plan.map) && p.y + p.sy / 2 > 1.5) box(p.x - p.sx / 2, p.x + p.sx / 2, p.y - p.sy / 2, p.y + p.sy / 2, p.z - p.sz / 2, p.z + p.sz / 2);
  const up = plan.parts.filter((p) => p.lift && p.y > F + 4.5), top = []; if (up.length) { const v = (f, k) => up.reduce((m, p) => f(m, p[k] + (f === Math.min ? -1 : 1) * p['s' + k] / 2), f === Math.min ? 1e9 : -1e9); box(v(Math.min, 'x'), v(Math.max, 'x'), 4, 4 + 1, v(Math.min, 'z'), v(Math.max, 'z'), top); plan.rise = v(Math.max, 'y') - 4; }
  return { low, top };
}
/** Where a camera must stand, looking along f with r to its right and u above, for every point to fit. tx and ty are the
 *  tangents of the half angles to fill. Returns [right, up, forward]. The maximum is a soft one, so the camera moves without jerks. */
export function fitView(pts, r, u, f, tx, ty, soft = 0.12) {
  const dot = (p, v) => p[0] * v.x + p[1] * v.y + p[2] * v.z, most = (fn) => { let m = -Infinity, s = 0; for (const p of pts) m = Math.max(m, fn(p)); for (const p of pts) s += Math.exp((fn(p) - m) / soft); return m + soft * Math.log(s); };
  const R = most((p) => dot(p, r) - tx * dot(p, f)), L = most((p) => -dot(p, r) - tx * dot(p, f)), U = most((p) => dot(p, u) - ty * dot(p, f)), D = most((p) => -dot(p, u) - ty * dot(p, f));
  return [(R - L) / 2, (U - D) / 2, Math.min(-(R + L) / (2 * tx), -(U + D) / (2 * ty))];
}
