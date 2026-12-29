// The run without any drawing, so that it can be tested without a browser: the ten steps, the verdict on each claim, and
// where the robot arm is at a given second.
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)); export const ease = (x) => { x = clamp(x); return x * x * x * (x * (6 * x - 15) + 10); };
const LONG = { 1: 6, 3: 7, 6: 11.5, 7: 6 }; let at = 0;
export const STEPS = Array.from({ length: 10 }, (_, i) => { const t0 = at; at += LONG[i] || 4.6; return { t0, t1: at }; }), END = at;
export const EVIDENCE = ['scan', 'log', 'control', 'image', 'sign'];

// A claim is backed up when its evidence is there, nothing went wrong, and every earlier claim that it rests on is backed up.
// wait: its step isn't over. yes: backed up. wrong: the evidence shows a fault. no: not shown.
export function judge(claims, { t, on, fault }) {
  const out = {};
  for (const c of claims) {
    const off = c.needs.filter((n) => n !== 'nothing' && !on[n]), rests = c.from.find((id) => out[id]?.v !== 'yes');
    out[c.id] = t < STEPS[c.step].t1 - 0.01 ? { v: 'wait' } : c.needs[0] === 'nothing' ? { v: 'no', why: 'never' } : off.length ? { v: 'no', why: 'off', off } : c.fault && c.fault === fault ? { v: 'wrong' } : rests ? { v: 'no', why: 'rests', rests } : { v: 'yes' };
  }
  return out;
}

// ---------------------------------------------------------------- the robot bench in the genomics area. One unit is a tenth of the bench's metre.
export const AT = { base: [0, 0, -1.7], cycler: [-4.2, 0, 0.5], rack: [0.2, 0, 2.1] }, ARM = { h: 2.3, a: 3.8, b: 3.6, hand: 1.35 }, LID = { open: 1.62, r: 2.45, hinge: [-4.2, 1.62, -0.9] };
export const BLOCK = [-4.2, 1.6, 0.45], RACK = [0.2, 1.1, 2.4], TUBE = 0.42, LOADED = 10.4, LOOP = 21;
export const span = (t, a, b) => ease((t - a) / (b - a)), lidAngle = (t) => LID.open * (1 - span(t, 7.3, 9.3) + span(t, 13.2, 14.9));
export const lidHandle = (a) => [LID.hinge[0], LID.hinge[1] + 0.22 * Math.cos(a) + LID.r * Math.sin(a), LID.hinge[2] + LID.r * Math.cos(a) - 0.22 * Math.sin(a)];
const HOME = [-0.6, 4.3, 0.9], up = (p, y) => [p[0], y, p[2]], R = [RACK[0], RACK[1] + 0.52, RACK[2]], B = [BLOCK[0], BLOCK[1] + 0.52, BLOCK[2]];
const KEYS = [[0, HOME, 0], [1, up(R, 3), 0], [1.7, R, 0], [2, R, 1], [2.8, up(R, 3.4), 1], [4, up(B, 3.8), 1], [4.9, B, 1], [5.2, B, 0], [6, up(B, 4), 0], [6.5, [-3.2, 4.6, 0.6], 1], [7.3, lidHandle(LID.open), 1], [9.3, lidHandle(0), 1], [9.6, lidHandle(0), 1], [LOADED, HOME, 0],
  [12, HOME, 0], [13, lidHandle(0), 1], [13.2, lidHandle(0), 1], [14.9, lidHandle(LID.open), 1], [15.6, up(B, 4), 0], [16.2, B, 0], [16.5, B, 1], [17.2, up(B, 3.8), 1], [18.4, up(R, 3.4), 1], [19, R, 1], [19.2, R, 0], [19.8, up(R, 3), 0], [LOOP, HOME, 0]];
export function arm(t) {
  t = clamp(t, 0, LOOP); let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1][0] <= t) i++; const [a, p, g] = KEYS[i], [b, q, h] = KEYS[i + 1], u = ease((t - a) / (b - a)), lid = lidAngle(t);
  const tip = (t > 7.3 && t < 9.6) || (t > 13 && t < 14.9) ? lidHandle(lid) : p.map((v, n) => v + (q[n] - v) * u), held = (t >= 1.85 && t < 5.05) || (t >= 16.35 && t < 19.1);
  return { tip, lid, grip: g + (h - g) * u, strip: held ? [tip[0], tip[1] - 0.52, tip[2]] : t >= 5.05 && t < 16.35 ? BLOCK : RACK, heat: t > 10 && t < 12.4 ? 0.5 + 0.5 * Math.sin(t * 9) : 0 };
}
export function joints(tip) {   // for a hand that points straight down
  const dx = tip[0] - AT.base[0], dz = tip[2] - AT.base[2], r = Math.hypot(dx, dz), y = tip[1] + ARM.hand - ARM.h, d = Math.hypot(r, y), { a, b } = ARM;
  const c = (d * d - a * a - b * b) / (2 * a * b), e = Math.acos(clamp(c, -1, 1)), s = Math.atan2(y, r) + Math.atan2(b * Math.sin(e), a + b * Math.cos(e)); return { yaw: Math.atan2(dx, dz), shoulder: s, elbow: e, wrist: e - s, ok: Math.abs(c) <= 1 };
}
