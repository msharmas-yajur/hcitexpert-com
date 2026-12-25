// Turns the standing model into the pose of Leonardo's Vitruvian Man: arms level and legs closed, plus a second set of
// limbs ("ghost", skin only) with the arms raised and the legs apart. Limbs turn in the plane of the picture around the
// shoulder and hip joints. Skin near a joint turns part of the way, so nothing tears or collapses.
import { BufferGeometry, BufferAttribute } from 'three';

const P = (g) => g.attributes.position.array;
const smooth = (x) => x * x * (3 - 2 * x);
const centre = (a, ok = () => true) => { const c = [0, 0, 0]; let n = 0; for (let i = 0; i < a.length; i += 3) if (ok(a[i], a[i + 1], a[i + 2])) { c[0] += a[i]; c[1] += a[i + 1]; c[2] += a[i + 2]; n++; } return c.map((v) => v / n); };
const top = (a) => { let m = -9; for (let i = 1; i < a.length; i += 3) m = Math.max(m, a[i]); return m; };

// Joint, direction and side of each limb, read from the bones.
function limbs(parts) {
  return ['l', 'r'].flatMap((s) => {
    const hum = P(parts[`humerus_${s}`]), fem = P(parts[`femur_${s}`]), hy = top(hum), fy = top(fem), side = Math.sign(centre(hum)[0]);
    const inner = Math.min(...Array.from({ length: fem.length / 3 }, (_, i) => fem[i * 3 + 1] > fy - .07 ? fem[i * 3] * side : 9));
    const mk = (kind, joint, tip, bones) => ({ kind, side, joint, tip, bones, angle: Math.atan2(tip[1] - joint[1], (tip[0] - joint[0]) * side) });
    return [mk('arm', centre(hum, (x, y) => y > hy - .045), centre(P(parts[`hand_${s}`])), ['humerus', 'forearm', 'hand'].map((b) => `${b}_${s}`)),
      mk('leg', centre(fem, (x, y) => y > fy - .07 && x * side < inner + .035), centre(P(parts[`foot_${s}`])), ['femur', 'patella', 'lower_leg', 'foot'].map((b) => `${b}_${s}`))];
  });
}

// How much each skin point follows a limb: 1 on the limb, 0 on the trunk, and an even spread in between.
function weights(g, limb) {
  const p = P(g), n = p.length / 3, ix = g.index.array, nb = Array.from({ length: n }, () => new Set());
  for (let i = 0; i < ix.length; i += 3) for (let k = 0; k < 3; k++) { const a = ix[i + k], b = ix[i + (k + 1) % 3]; nb[a].add(b); nb[b].add(a); }
  const { joint: J, tip: T, side, kind } = limb, L = Math.hypot(T[0] - J[0], T[1] - J[1]), d = [(T[0] - J[0]) / L, (T[1] - J[1]) / L];
  const along = (i) => (p[i * 3] - J[0]) * d[0] + (p[i * 3 + 1] - J[1]) * d[1];
  // the limb: everything past the joint that is connected to the hand or foot
  let start = 0, best = 9; for (let i = 0; i < n; i++) { const q = Math.hypot(p[i * 3] - T[0], p[i * 3 + 1] - T[1], p[i * 3 + 2] - T[2]); if (q < best) { best = q; start = i; } }
  const flood = (from, seeds = [start]) => { const on = new Uint8Array(n), todo = [...seeds]; for (const i of seeds) on[i] = 1; while (todo.length) for (const j of nb[todo.pop()]) if (!on[j] && along(j) > from && p[j * 3] * side > 0) { on[j] = 1; todo.push(j); } return on; };
  const inward = (i) => -((p[i * 3] - J[0]) * -d[1] + (p[i * 3 + 1] - J[1]) * d[0]) * side * Math.sign(-d[1]); // distance from the middle of the arm towards the trunk, so the flank below the armpit stays put
  const spills = (on) => kind === 'arm' && on.some((v, i) => v && (inward(i) > .08 && along(i) < .32)); // the cut was above the armpit, so the trunk came along
  let from = .16, on = flood(from); while (spills(on) && from < .32) on = flood(from += .01);
  // the male model has a second layer of skin just inside the first, joined to it only at the head: find its hand or foot and take that limb along too
  const outer = [], seeds = [start]; for (let i = 0; i < n; i++) if (on[i] && along(i) > .4) outer.push(i);
  for (let i = 0; i < n; i++) if (!on[i] && along(i) > .4 && p[i * 3] * side > 0) for (const j of outer) if ((p[i * 3] - p[j * 3]) ** 2 + (p[i * 3 + 1] - p[j * 3 + 1]) ** 2 + (p[i * 3 + 2] - p[j * 3 + 2]) ** 2 < .008 ** 2) { seeds.push(i); break; }
  on = flood(from, seeds); while (spills(on) && from < .32) on = flood(from += .01, seeds);
  const w = new Float32Array(n), free = [];
  for (let i = 0; i < n; i++) {
    if (on[i]) { w[i] = 1; continue; }
    const x = p[i * 3] * side, r = Math.hypot(p[i * 3] - J[0], p[i * 3 + 1] - J[1]);
    if (kind === 'arm' ? r < from + .06 && x > J[0] * side - .1 && along(i) < from + .02 && inward(i) < .1 - Math.max(0, along(i)) * .3 : x > -.002 && p[i * 3 + 1] < J[1] + .1) { free.push(i); w[i] = .5; }
  }
  for (let t = 0; t < 900; t++) for (const i of free) { let s = 0; for (const j of nb[i]) s += w[j]; w[i] = s / nb[i].size; }
  return { w: w.map(smooth), from, d, nb };
}

const turn = (p, nrm, i, J, a) => { const c = Math.cos(a), s = Math.sin(a), x = p[i * 3] - J[0], y = p[i * 3 + 1] - J[1]; p[i * 3] = J[0] + x * c - y * s; p[i * 3 + 1] = J[1] + x * s + y * c; if (nrm) { const u = nrm[i * 3], v = nrm[i * 3 + 1]; nrm[i * 3] = u * c - v * s; nrm[i * 3 + 1] = u * s + v * c; } };

export function vitruvian(parts) {
  const all = limbs(parts), skin = parts.skin, p0 = P(skin).slice(), n = p0.length / 3;
  for (const l of all) Object.assign(l, weights(skin, l));
  // angle to turn a limb so that it points to `to` (radians above the horizontal, pointing outwards)
  const by = (l, to) => (to - l.angle) * l.side;
  const posed = (arm, leg) => { const p = p0.slice(); for (const l of all) { const a = by(l, l.kind === 'arm' ? arm : leg); for (let i = 0; i < n; i++) if (l.w[i] > 0) turn(p, null, i, l.joint, a * l.w[i]); } return p; };
  const geom = (p) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setIndex(new BufferAttribute(skin.index.array.slice(), 1)); return g; };

  // closed legs: heels about a foot's width apart, straight below the body
  const closed = Math.min(...all.filter((l) => l.kind === 'leg').map((l) => -Math.PI / 2 + Math.asin((.085 - Math.abs(l.joint[0])) / Math.hypot(l.tip[0] - l.joint[0], l.tip[1] - l.joint[1]))));
  const ARM = 0, LEG = closed;
  // vessels of a limb ease into the turn as they pass the joint; bones of the limb turn as one piece
  for (const l of all) for (const b of ['arteries', 'veins']) {
    const p = P(parts[`${b}_${l.kind}_${l.bones[0].slice(-1)}`]), a = by(l, l.kind === 'arm' ? ARM : LEG);
    for (let i = 0; i < p.length / 3; i++) { const t = (p[i * 3] - l.joint[0]) * l.d[0] + (p[i * 3 + 1] - l.joint[1]) * l.d[1]; turn(p, null, i, l.joint, a * smooth(Math.min(1, Math.max(0, (t + .02) / .12)))); }
  }
  for (const l of all) for (const b of l.bones) { const p = P(parts[b]), a = by(l, l.kind === 'arm' ? ARM : LEG); for (let i = 0; i < p.length / 3; i++) turn(p, null, i, l.joint, a); }

  // second set of limbs: fingertips as high as the head; the circle runs through them and the ground
  const main = posed(ARM, LEG); let head = -9, ground = 9; for (let i = 1; i < main.length; i += 3) { head = Math.max(head, main[i]); ground = Math.min(ground, main[i]); }
  const solve = (lo, hi, f) => { for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
  const tip = (p) => { let k = 0; for (let i = 0; i < n; i++) if (p[i * 3] > p[k * 3]) k = i; return [p[k * 3], p[k * 3 + 1] - ground]; };
  const up = solve(0, .9, (a) => tip(posed(a, LEG))[1] + ground - head), T = tip(posed(up, LEG)), R = (T[0] ** 2 + T[1] ** 2) / (2 * T[1]);
  const apart = LEG + .5; // about 29 degrees each way, which leaves the feet on the circle to within two centimetres
  const ghost = geom(posed(up, apart)), fade = new Float32Array(n); for (const l of all) for (let i = 0; i < n; i++) fade[i] = Math.max(fade[i], l.w[i]);
  const keep = []; const ix = ghost.index.array; for (let i = 0; i < ix.length; i += 3) if (Math.max(fade[ix[i]], fade[ix[i + 1]], fade[ix[i + 2]]) > .02) keep.push(ix[i], ix[i + 1], ix[i + 2]);
  ghost.computeVertexNormals(); ghost.setIndex(keep); ghost.setAttribute('fade', new BufferAttribute(fade.map((v) => smooth(Math.min(1, Math.max(0, (v - .5) / .5)))), 1));
  // Lifting the arm pulls a web of skin out of the armpit. Let it draw tight between the arm and the ribs.
  for (const l of all) if (l.kind === 'arm') {
    const J = l.joint, loose = []; for (let i = 0; i < n; i++) { const x = (main[i * 3] - J[0]) * l.side, y = main[i * 3 + 1] - J[1]; if (y < -.05 && y > -.24 && x > -.05 && x < .2 && y < -.05 - Math.max(0, x - .12)) loose.push(i); }
    for (let t = 0; t < 400; t++) for (const i of loose) {
      for (let k = 0; k < 3; k++) { let s = 0; for (const j of l.nb[i]) s += main[j * 3 + k]; main[i * 3 + k] = s / l.nb[i].size; }
      const x = (main[i * 3] - J[0]) * l.side + .005, y = main[i * 3 + 1] - J[1] + .06, q = Math.hypot(x, y); if (x > 0 && y < 0) { const pull = Math.min(.003, q * .1) / q; main[i * 3] -= x * l.side * pull; main[i * 3 + 1] -= y * pull; } // towards the armpit
    }
  }
  P(skin).set(main);
  const deg = (a) => (a * 180 / Math.PI).toFixed(1); console.log('pose', { arms: deg(all[0].angle) + ' to 0', raised: deg(up), legs: deg(all[1].angle) + ' to ' + deg(LEG), apart: deg(apart), cut: all.map((l) => l.from.toFixed(2)).join(' '), circle: R.toFixed(3), height: (head - ground).toFixed(3), halfSpan: tip(main)[0].toFixed(3) });
  parts.ghost = ghost;
}
