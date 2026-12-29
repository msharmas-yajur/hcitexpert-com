// SPDX-License-Identifier: CERN-OHL-S-2.0
// The clinic and the ward: eight small rooms, one for each job, each with its own short scene that repeats.
// A room is 5.2 by 3.8 m, x right, z towards the viewer, walls at the back and on the left. Everything here is invented.
// Asimov 1 has no hands and walks only while someone drives it. So a person loads and empties the tray, and every room
// has a robot driver, always in a corner: a person with a handheld control, or a console that stands for control software.
import * as THREE from 'three';
import { Kit, C, person, bed as bedModel, cart, console_ } from './people.js';
import { clamp, smooth, mix } from './robot.js';

export const W = 5.2, D = 3.8, H = 1.25;
const x0 = -W / 2, z0 = -D / 2, still = (k) => k.build();

// ---------------------------------------------------------------- fittings
const desk = (k, x, z, w, d, h = 0.78, top = C.wood) => k.box(w, h - 0.06, d, C.white, x, 0, z, { r: 0.05 }).box(w + 0.08, 0.06, d + 0.08, top, x, h - 0.06, z, { r: 0.025 });
const screen = (k, x, y, z, ry = 0) => { const s = Math.sin(ry), c = Math.cos(ry); k.box(0.44, 0.3, 0.04, C.ink, x, y, z, { ry, r: 0.015 }).box(0.38, 0.24, 0.012, C.screen, x + s * 0.024, y + 0.03, z + c * 0.024, { ry, r: 0.005, glow: 1 }); };
const chair = (k, x, z, ry, c = C.mid) => { const s = Math.sin(ry), co = Math.cos(ry); k.box(0.5, 0.08, 0.48, c, x, 0.4, z, { ry, r: 0.035 }).box(0.5, 0.44, 0.08, c, x - s * 0.24, 0.46, z - co * 0.24, { ry, r: 0.035 }).cyl(0.035, 0.4, C.steel, x, 0, z, { seg: 8 }).cyl(0.18, 0.04, C.steel, x, 0, z, { b: 0.015 }); };
const plant = (k, x, z) => k.cyl(0.16, 0.26, C.white, x, 0, z, { r2: 0.2 }).ball(0.25, C.greenDeep, x, 0.46, z, { s: [1, 1.2, 1] }).ball(0.16, C.green, x + 0.1, 0.62, z + 0.08);
const wall = (k, ax, a, b, at, h = H) => { const l = b - a, m = (a + b) / 2, [x, z, w, d] = ax === 'x' ? [m, at, l, 0.12] : [at, m, 0.12, l]; k.box(w, h, d, C.wall, x, 0, z, { r: 0.03 }).box(w + 0.03, 0.07, d + 0.03, C.cap, x, h - 0.02, z, { r: 0.028 }); };
const frame = (k, ax, a, b, at) => { for (const s of [a, b]) { const [x, z] = ax === 'x' ? [s, at] : [at, s]; k.box(0.17, H + 0.08, 0.17, C.cap, x, 0, z, { r: 0.04 }); } };
const shelves = (k, x, z, ry, w = 1.5) => { const s = Math.sin(ry), c = Math.cos(ry), put = (ox, y, oz, bw, h, d, col) => k.box(bw, h, d, col, x + c * ox + s * oz, y, z - s * ox + c * oz, { ry, r: 0.02 }); for (const o of [-w / 2, w / 2]) put(o, 0, 0, 0.05, 1.5, 0.4, C.white); put(0, 0, -0.18, w, 1.5, 0.04, C.panel); for (const y of [0.1, 0.52, 0.94, 1.36]) put(0, y, 0, w, 0.04, 0.4, C.white); return put; };
const base = (tint, walls = true) => { const k = new Kit(); k.box(W + 0.24, 0.1, D + 0.24, C.shade, 0, -0.105, 0, { r: 0.04 }); k.flat(W, D, tint, 0, 0, 0.003); if (walls) { wall(k, 'x', x0, -x0, z0); wall(k, 'z', z0, -z0, x0); } return k; };
// what is carried: small enough for the tray, standing on y = 0
const box = (c = C.sky, lid = C.white) => still(new Kit().box(0.18, 0.11, 0.19, c, 0, 0, 0, { r: 0.012 }).box(0.19, 0.03, 0.2, lid, 0, 0.1, 0, { r: 0.008 }));
const linen = () => { const k = new Kit(); for (let i = 0; i < 4; i++) k.box(0.18 - (i % 2) * 0.008, 0.035, 0.2, i % 2 ? '#8fb8dc' : '#dbe9f4', 0, i * 0.036, 0, { r: 0.014 }); return still(k); };
const meal = () => still(new Kit().box(0.18, 0.012, 0.215, C.coral, 0, 0, 0, { r: 0.004 }).cyl(0.052, 0.018, C.white, 0, 0.012, -0.03, { r2: 0.06 }).cyl(0.022, 0.055, C.sky, 0.05, 0.012, 0.06).box(0.05, 0.02, 0.035, C.yellow, -0.05, 0.012, 0.065, { r: 0.005 }));
const pillow = () => still(new Kit().box(0.19, 0.085, 0.21, '#dbe9f4', 0, 0, 0, { r: 0.04 }));
const sample = () => still(new Kit().box(0.15, 0.1, 0.17, C.white, 0, 0, 0, { r: 0.016 }).box(0.156, 0.024, 0.176, C.red, 0, 0.09, 0, { r: 0.008 }).box(0.05, 0.03, 0.003, C.red, 0, 0.035, 0.086, { r: 0.001 }));

// ---------------------------------------------------------------- the eight jobs
// moves: [start second, end second, points to pass, the way to face afterwards in degrees (0 = towards the viewer)]
// track: where the carried thing is, from that second on: 'robot', an actor's name, or a place [x, y, z]
export const FL = [-2.3, 1.6, 125], FR = [2.3, 1.6, -125]; // the two front corners, facing into the room
export const JOBS = {
  guide: { place: 'clinic', dur: 17, still: 8.4, labels: [['Front desk', [-1.45, 1.95, -1.25]], ['Visitor', 'visitor'], ['Robot driver', 'driver'], ['Room 2', [1.75, 1.62, -1.82]]],
    robot: { at: [-0.35, -0.35, 20], moves: [[3.6, 7.4, [[-0.35, -0.35], [0.5, 0.25], [1.0, -0.35]], 60], [12.5, 16, [[1.0, -0.35], [0.5, 0.25], [-0.35, -0.35]], 20]] }, point: [[7.4, 10.4]],
    people: { driver: ['driver', FR, []], clerk: ['clerk', [-1.45, -1.35, 0], []], visitor: ['patient', [-1.55, 1.45, 180], [[0.3, 2.2, [[-1.55, 1.45], [-1.3, 0.35]], 180], [4.4, 8.6, [[-1.3, 0.35], [-0.2, 0.8], [0.9, 0.75], [1.75, -0.35]], 180], [9.4, 11.2, [[1.75, -0.35], [1.75, -1.72]], 180]]] },
    build() { const k = new Kit(); const b = base('#e4dcf9', false); wall(b, 'x', x0, 1.25, z0); wall(b, 'x', 2.25, -x0, z0); wall(b, 'z', z0, -z0, x0); frame(b, 'x', 1.25, 2.25, z0); b.box(1, 0.03, 0.5, C.light, 1.75, -0.028, z0 - 0.1, { r: 0.005 }); desk(k, -1.45, -0.72, 1.7, 0.5, 0.94); desk(k, -0.3, -1.3, 0.5, 0.7); screen(k, -1.85, 0.94, -0.75, Math.PI); chair(k, -2.2, 0.55, Math.PI / 2); chair(k, -2.2, 1.2, Math.PI / 2); plant(k, 2.32, -0.9); return [still(b), still(k)]; },
    tick(t, a) { a.visitor.scale.setScalar(1 - smooth((t - 10.7) / 0.5) * 0.999 + smooth((t - 16.3) / 0.5) * 0.999); } },
  sample: { place: 'clinic', dur: 15, still: 7.6, labels: [['Nurse', 'nurse'], ['Robot driver', 'driver'], ['Laboratory', 'lab']], thing: sample,
    robot: { at: [-1.55, 0.35, 180], moves: [[4.4, 8, [[-1.55, 0.35], [-0.9, 1.05], [0.7, 1.05], [1.45, 0.35]], 180], [10.6, 14.2, [[1.45, 0.35], [0.7, 1.05], [-0.9, 1.05], [-1.55, 0.35]], 180]] },
    track: [[0, [-1.85, 0.78, -0.35]], [0.8, 'nurse'], [2.6, 'robot'], [8.8, 'lab'], [11, [2.05, 0.94, -0.36]]],
    people: { driver: ['driver', FL, []], nurse: ['nurse', [-1.55, -0.95, 0], []], lab: ['doctor', [1.45, -0.95, 0], []] },
    build() { const k = new Kit(), b = base('#dfeaf9'); desk(k, -1.55, -0.38, 1.3, 0.5); wall(k, 'z', z0, -0.45, 0.15); desk(k, 1.45, -0.38, 1.8, 0.5, 0.94, C.greenDeep); for (const x of [0.72, 0.87, 1.02]) k.cyl(0.035, 0.16, C.coral, x, 0.94, -0.45); k.box(1.2, 0.9, 0.4, C.white, 1.45, 0, -1.62, { r: 0.04 }).box(0.4, 0.34, 0.3, C.light, 1.2, 0.9, -1.62, { r: 0.05 }).cyl(0.13, 0.2, C.sky, 1.75, 0.9, -1.62); k.cyl(0.05, 0.1, C.coral, -1.1, 0.78, -0.35).cyl(0.05, 0.08, C.white, -1.25, 0.78, -0.3); plant(k, 2.3, 1.55); return [still(b), still(k)]; } },
  restock: { place: 'clinic', dur: 16, still: 7.2, labels: [['Porter', 'store'], ['Robot driver', 'driver'], ['Nurse', 'nurse']], thing: () => box(),
    robot: { at: [-1.25, -0.5, 180], moves: [[3.2, 7, [[-1.25, -0.5], [-0.8, 0.5], [0.3, 0.6], [1.05, 0.02]], 90], [9.6, 13.6, [[1.05, 0.02], [0.3, 0.6], [-0.8, 0.5], [-1.25, -0.5]], 180]] },
    track: [[0, [-2.02, 0.98, 0.55]], [0.5, 'store'], [2, 'robot'], [7.8, 'nurse'], [10, [1.2, 0.84, -0.6]]],
    people: { driver: ['driver', FL, []], store: ['porter', [-1.3, -1.45, 5], []], nurse: ['nurse', [2.0, -0.05, -80], []] },
    build() { const k = new Kit(), b = base('#e0edd3'); const p = shelves(k, -2.2, -0.5, Math.PI / 2, 1.9); for (const [o, y, c] of [[-0.6, 0.14, C.light], [-0.2, 0.14, C.coral], [0.35, 0.14, C.light], [-0.55, 0.56, C.teal], [0.1, 0.56, C.sky], [0.6, 0.56, C.white], [-0.65, 0.98, C.coral], [0.62, 0.98, C.teal]]) p(o, y, 0.02, 0.3, 0.22, 0.26, c); desk(k, 1.3, -0.6, 2, 0.55, 0.84, C.light); k.box(2, 0.5, 0.3, C.white, 1.3, 0.72, z0 + 0.2, { r: 0.04 }); for (const x of [0.65, 1.3, 1.95]) k.box(0.58, 0.42, 0.03, C.panel, x, 0.76, z0 + 0.36, { r: 0.012 }); k.box(0.24, 0.1, 0.18, C.white, 0.6, 0.84, -0.6, { r: 0.02 }).cyl(0.06, 0.15, C.teal, 2.05, 0.84, -0.65); plant(k, 2.3, 1.55); return [still(b), still(k)]; } },
  wait: { place: 'clinic', dur: 18, still: 8, labels: [['Doctor', 'doctor'], ['Robot driver', 'driver'], ['Patient', 'patient']],
    robot: { at: [-1.35, 0.75, 90], moves: [[0.8, 3, [[-1.35, 0.75], [-0.95, 0.7]], 90], [5.4, 7, [[-0.95, 0.7], [-2.05, 0.95]], -60], [14.6, 17, [[-2.05, 0.95], [-1.35, 0.75]], 90]] }, point: [[2.6, 5]],
    people: { driver: ['driver', FL, []], doctor: ['doctor', [1.55, -1.1, -10], []], patient: ['patient', [-2.0, 0.15, 90], [[0.8, 5.2, [[-2.0, 0.15], [-0.8, -0.25], [0.6, -0.2], [1.2, 0.15]], 160], [13, 16.6, [[1.2, 0.15], [0.6, -0.2], [-0.8, -0.25], [-2.0, 0.15]], 90]]] },
    build() { const k = new Kit(), b = base('#ece7fb'); wall(k, 'z', z0, -0.72, -0.25); wall(k, 'z', 0.24, 0.95, -0.25); wall(k, 'x', -0.25, -x0, 0.95, 0.42); frame(k, 'z', -0.72, 0.24, -0.25); desk(k, 1.75, -0.6, 1.1, 0.5); screen(k, 2.05, 0.78, -0.65, Math.PI); k.box(1.5, 0.5, 0.62, C.white, 0.75, 0, -1.5, { r: 0.05 }).box(1.54, 0.12, 0.66, C.teal, 0.75, 0.48, -1.5, { r: 0.05 }); chair(k, 1.1, 0.42, Math.PI); plant(k, 2.3, 1.6); const door = new Kit(); door.box(0.06, 1.18, 0.86, C.mid, 0, 0, 0.43, { r: 0.02 }).ball(0.035, C.gold, -0.05, 0.62, 0.74); const d = still(door); d.position.set(-0.25, 0.01, -0.67); d.name = 'door'; return [still(b), still(k), d]; },
    tick(t, a) { a.door.rotation.y = 1.45 * (1 - smooth((t - 5.2) / 1.2) + smooth((t - 12.2) / 1)); } },

  linen: { place: 'ward', dur: 16, still: 6.6, labels: [['Porter', 'store'], ['Robot driver', 'driver'], ['Nurse', 'nurse']], thing: linen,
    robot: { at: [-1.05, 1.25, -90], moves: [[3.2, 7, [[-1.05, 1.25], [-0.4, 0.95], [0.4, 0.95], [1.2, 0.85]], 90], [9.4, 13.4, [[1.2, 0.85], [0.4, 1.05], [-0.4, 1.0], [-1.05, 1.25]], -90]] },
    track: [[0, [-2.12, 0.98, 0.5]], [0.5, 'store'], [2, 'robot'], [7.6, 'nurse'], [10.6, [1.0, 0.66, 0.1]]],
    people: { driver: ['driver', FL, []], store: ['porter', [-1.82, 0.98, 75], []], nurse: ['nurse', [2.15, 0.85, -90], [[9.4, 10.4, [[2.15, 0.85], [1.8, 0.2]], -90], [14, 15.4, [[1.8, 0.2], [2.15, 0.85]], -90]]] },
    build() { const k = new Kit(), b = base('#e8e3fb'); const p = shelves(k, -2.2, 0.2, Math.PI / 2, 1.2); for (const y of [0.14, 0.56]) for (const o of [-0.32, 0.32]) p(o, y, 0.02, 0.36, 0.2, 0.28, y < 0.3 ? '#7fb4f2' : '#a9cdf6'); bed(k); const bd = bedModel({ blanket: C.light, lying: '#a87350' }), be = bedModel({}); bd.position.set(-0.75, 0, -0.65); be.position.set(1.0, 0, -0.65); return [still(b), still(k), bd, be]; } },
  tray: { place: 'ward', dur: 16, still: 6.4, labels: [['Patient', [-0.55, 1.3, -1.35]], ['Nurse', 'nurse'], ['Robot driver', 'driver'], ['Porter', 'cart']], thing: meal,
    robot: { at: [-0.75, 1.0, 180], moves: [[4, 7.4, [[-0.75, 1.0], [-0.1, 1.3], [0.6, 1.25], [1.15, 0.95]], 90], [10, 13.6, [[1.15, 0.95], [0.6, 1.25], [-0.1, 1.3], [-0.75, 1.0]], 180]] },
    track: [[0, [-0.32, 0.93, -0.05]], [0.8, 'nurse'], [2.6, 'robot'], [8, 'cart'], [10, [2.12, 0.92, 0.3]]],
    people: { driver: ['driver', FL, []], nurse: ['nurse', [-1.35, 0.25, 60], [[1.4, 2.4, [[-1.35, 0.25], [-1.0, 0.36]], 35], [14.4, 15.4, [[-1.0, 0.36], [-1.35, 0.25]], 60]]], cart: ['porter', [2.05, 0.95, -90], []] },
    build() { const k = new Kit(), b = base('#eae5fb'); bed(k); const bd = bedModel({ blanket: C.teal, lying: '#8a5a3c' }); bd.position.set(-0.55, 0, -0.65); k.box(0.8, 0.04, 0.36, C.wood, -0.4, 0.88, -0.1, { r: 0.018 }).box(0.05, 0.88, 0.05, C.steel, 0.02, 0, -0.1, { r: 0.01 }).box(0.08, 0.05, 0.5, C.steel, 0.02, 0, -0.1, { r: 0.01 }); k.box(0.5, 0.92, 0.7, C.white, 2.12, 0, 0.12, { r: 0.04 }); for (const y of [0.16, 0.4, 0.64]) k.box(0.02, 0.16, 0.56, C.light, 1.86, y, 0.12, { r: 0.008 }); k.cyl(0.03, 1.5, C.steel, -1.35, 0, -1.5, { seg: 8 }).box(0.15, 0.24, 0.07, '#d9f1ff', -1.27, 1.2, -1.5, { r: 0.03 }); plant(k, 2.25, -1.5); return [still(b), still(k), bd]; } },
  turn: { place: 'ward', dur: 17, still: 9.2, labels: [['Two staff do the turn', [0, 1.78, -0.75]], ['Robot driver', 'driver']], thing: pillow,
    robot: { at: [1.95, 1.1, -70], moves: [[1, 2.8, [[1.95, 1.1], [1.6, 0.75]], -110], [5, 7, [[1.6, 0.75], [1.95, 1.25]], -70]] },
    track: [[0, 'robot'], [3.2, 'nurse2'], [10, [0.3, 0.66, -0.5]], [15.8, 'robot']],
    people: { driver: ['driver', FL, []], nurse: ['nurse', [-0.88, -0.45, 90], []], nurse2: ['porter', [0.85, -0.1, -90], [[2.2, 2.9, [[0.85, -0.1], [0.85, 0.3]], 60], [4.6, 5.6, [[0.85, 0.3], [0.85, -0.45]], -90], [14.6, 15.4, [[0.85, -0.45], [0.85, -0.1]], -90]]] },
    build() { const k = new Kit(), b = base('#e8e3fb'); bed(k); const bd = bedModel({}); bd.position.set(0, 0, -0.65); const m = new Kit(); m.box(0.42, 0.2, 1.36, C.light, 0, -0.1, 0.22, { r: 0.09 }).ball(0.12, '#a87350', 0, 0.02, -0.66, { s: [0.95, 1, 1.12] }).ball(0.13, '#c9c6c0', 0, 0.02, -0.68, { cut: 1.6, rx: -1.4 }); const g = still(m); g.position.set(0, 0.74, -0.65); g.name = 'sleeper'; k.cyl(0.03, 1.5, C.steel, -0.85, 0, -1.55, { seg: 8 }).box(0.15, 0.24, 0.07, '#d9f1ff', -0.77, 1.2, -1.55, { r: 0.03 }); k.box(0.42, 0.62, 0.4, C.white, 1.1, 0, -1.55, { r: 0.04 }); plant(k, 2.28, -1.5); return [still(b), still(k), bd, g]; },
    tick(t, a) { const r = smooth((t - 6.6) / 2) * (1 - smooth((t - 13.4) / 1.6)); a.sleeper.rotation.z = 0.75 * r; a.sleeper.position.y = 0.74 + 0.06 * r; } },
  clear: { place: 'ward', dur: 15, still: 6.8, alarm: [2.2, 11], labels: [['Emergency team', 'n1'], ['Robot driver', 'driver']], thing: () => box(C.light),
    robot: { at: [-1.5, 0.75, 90], moves: [[0.2, 2.2, [[-1.5, 0.75], [0.3, 0.7]], 90], [2.6, 4.6, [[0.3, 0.7], [1.1, 0.3], [1.3, -1.0]], 0], [11.4, 14.6, [[1.3, -1.0], [1.0, 0.3], [-1.5, 0.75]], 90]] },
    track: [[0, 'robot']],
    people: { driver: ['driver', FR, []], n1: ['nurse', [-3.2, 0.3, 90], [[5, 9, [[-3.2, 0.3], [3.3, 0.3]], 90]]], n2: ['doctor', [-3.6, 1.2, 90], [[5, 9, [[-3.6, 1.2], [2.9, 1.2]], 90]]], cart: ['cart', [-2.9, 0.75, 90], [[5, 9, [[-2.9, 0.75], [3.6, 0.75]], 90]]] },
    build() { const k = new Kit(), b = base('#e4def9', false); wall(b, 'x', x0, 0.35, -0.55); wall(b, 'x', 1.65, -x0, -0.55); wall(b, 'z', z0, -0.55, 0.35); wall(b, 'z', z0, -0.55, 1.65); wall(b, 'x', 0.35, 1.65, z0); b.flat(1.18, 1.25, '#d0c5f5', 1.0, -1.2, 0.006); for (const z of [-0.2, 1.45]) b.flat(W - 0.1, 0.05, C.light, 0, z, 0.007); k.box(0.9, 0.62, 0.02, '#cfe6ff', -1.2, 0.4, -0.48, { r: 0.008 }).box(0.96, 0.05, 0.05, C.cap, -1.2, 1.02, -0.47, { r: 0.02 }); k.box(0.5, 0.42, 0.03, C.white, 2.12, 0.55, -0.47, { r: 0.012 }).box(0.1, 0.24, 0.02, C.red, 2.12, 0.64, -0.45, { r: 0.005 }).box(0.24, 0.1, 0.02, C.red, 2.12, 0.71, -0.45, { r: 0.005 }); return [still(b), still(k)]; },
    tick(t, a) { for (const n of ['n1', 'n2', 'cart']) a[n].visible = Math.abs(a[n].position.x) < W / 2 - 0.12; } },
};
function bed(k) { for (const x of [-1.55, 0.4, 2.2]) k.box(0.05, 0.5, 0.06, C.light, x, 0.62, z0 + 0.09, { r: 0.012 }); k.box(W - 0.3, 0.12, 0.05, C.light, 0, 0.98, z0 + 0.09, { r: 0.02 }); }

// ---------------------------------------------------------------- playing a job
const pos = new THREE.Vector3(), v = new THREE.Vector3(), curve = (pts) => new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
class Track {
  constructor(at, moves) { this.at = at; this.moves = moves.map(([a, b, pts, face]) => { const c = curve(pts); return { a, b, c, L: c.getLength(), face }; }); }
  /** position, heading in degrees or null to keep, metres walked so far, speed as a share of full */
  get(t) {
    let x = this.at[0], z = this.at[1], face = this.at[2], dist = 0, go = 0;
    for (const m of this.moves) { if (t < m.a) break; const u = clamp((t - m.a) / (m.b - m.a)), k = smooth(u); dist += m.L * k; m.c.getPointAt(k, pos); x = pos.x; z = pos.z; face = m.face; if (u < 1) { m.c.getTangentAt(clamp(k + 0.02), v); face = Math.atan2(v.x, v.z) * 57.29578; go = Math.min(1, u * 6, (1 - u) * 6); } }
    return { x, z, face, dist, go };
  }
}
const turnTo = (a, b, k) => { let d = ((b - a + 540) % 360) - 180; return a + d * k; };

export class Room {
  constructor(id) {
    const j = JOBS[id]; this.id = id; this.j = j; this.g = new THREE.Group(); this.a = {}; this.rt = new Track(j.robot.at, j.robot.moves); this.pt = {}; this.turn = {};
    for (const o of j.build()) { this.g.add(o); if (o.name) this.a[o.name] = o; }
    for (const n in j.people) { const [kind, at, moves] = j.people[n], o = kind === 'cart' ? cart() : person(kind); this.g.add(o); this.a[n] = o; this.pt[n] = new Track(at, moves); }
    const [dx, dz, df] = j.people.driver[1], c = (this.a.console = console_()); c.position.set(dx, 0, dz); c.rotation.y = df / 57.29578; this.g.add(c);
    this.link = [...Array(9)].map(() => { const m = new THREE.Mesh(DOT, GREEN); this.g.add(m); return m; }); this.driver('person');
    if (j.thing) { this.thing = j.thing(); this.g.add(this.thing); }
    const pick = new THREE.Mesh(new THREE.BoxGeometry(W, 0.9, D), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); pick.position.y = 0.45; pick.userData.job = id; this.g.add(pick);
  }
  /** who drives the robot here: 'person' or 'software' */
  driver(kind) { this.soft = kind === 'software'; this.a.driver.visible = !this.soft; this.a.console.visible = this.soft; }
  /** Put everyone where they are at second t. robot: the robot, or null when it is somewhere else. */
  play(t, dt, robot, snap) {
    const j = this.j, k = snap ? 1 : 1 - Math.exp(-dt * 9);
    for (const n in this.pt) { const p = this.pt[n].get(t), o = this.a[n]; o.position.set(p.x, 0.03 * Math.abs(Math.sin(p.dist * 7)) * p.go, p.z); this.turn[n] = snap || this.turn[n] == null ? p.face : turnTo(this.turn[n], p.face, k); o.rotation.y = this.turn[n] / 57.29578; }
    j.tick?.(t, this.a);
    this.link.forEach((m, i) => { m.visible = this.soft && !!robot; if (!m.visible) return; const c = this.a.console.position, r = robot.root.position, u = ((t * 0.22 + i / 9) % 1 + 1) % 1; m.position.set(mix(c.x, r.x, u), mix(1.5, 1.32, u) + 0.35 * Math.sin(Math.PI * u), mix(c.z, r.z, u)); m.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)); });
    if (robot) {
      const p = this.rt.get(t), S = robot.S; robot.root.position.set(p.x, 0, p.z); this.turn.robot = snap || this.turn.robot == null ? p.face : turnTo(this.turn.robot, p.face, k); robot.root.rotation.y = this.turn.robot / 57.29578;
      S.dist = p.dist; S.go = p.go; S.point = Math.max(0, ...(j.point || []).map(([a, b]) => clamp((t - a) / 0.6) * clamp((b - t) / 0.6)));
    }
    if (this.thing) {
      const at = (w, out) => { if (Array.isArray(w)) return out.set(...w); if (w === 'robot') return robot ? out.copy(robot.holdAt()).applyAxisAngle(UP, robot.root.rotation.y).add(robot.root.position) : out.set(0, -5, 0); const o = this.a[w]; return out.set(0, 0.95, 0.31).applyAxisAngle(UP, o.rotation.y).add(o.position); };
      let i = 0; while (i < j.track.length - 1 && j.track[i + 1][0] <= t) i++;
      const b = smooth((t - j.track[i][0]) / 0.7), from = j.track[i - 1], isR = (q) => (q && q[1] === 'robot' ? 1 : 0), next = j.track[i + 1];
      at(j.track[i][1], this.thing.position); if (from && b < 1) this.thing.position.lerpVectors(at(from[1], A), at(j.track[i][1], B), b);
      this.thing.visible = !!robot || (!isR(j.track[i]) && !(isR(from) && b < 1));
      const held = isR(j.track[i]) ? b : isR(from) ? 1 - b : 0; this.thing.rotation.y = mix(0, robot ? robot.root.rotation.y : 0, held); 
    }
    if (robot) { robot.S.grip = robot.S.tray = this.thing ? 1 : 0; robot.S.yaw = 0.35 * Math.sin(t * 0.9) * (1 - robot.S.go); }
  }
}
const DOT = new THREE.SphereGeometry(0.022, 10, 8), GREEN = new THREE.MeshBasicMaterial({ color: '#17b865', toneMapped: false });
const UP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3();

// ---------------------------------------------------------------- the limits: small scenes round the standing robot
export const flatRing = (r0, r1, c, o) => { const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false })); m.position.y = 0.012; return m; };
export const LIMITS = {
  fall: { box: [-0.9, 0.9, 1.3, -0.35, 0.35], also: [-1.38, 1.38, 0.03, -1.38, 1.38], az: 32, el: 24, build(g) { g.add(flatRing(0, 1.35, '#f0785a', 0.28), flatRing(1.3, 1.36, '#d9472b', 0.9)); }, labels: [['Room it could fall in', [0.5, 0.03, 1.1]]] },
  germs: { box: [-0.45, 0.45, 1.3, -0.35, 0.5], az: 34, el: 12, build() {}, mark: ['wrists', 'arms'], tray: 1, labels: [['Clean between patients', [0, 1.4, 0]]] },
  privacy: { box: [-1.15, 1.15, 1.35, -0.5, 3.2], az: 62, el: 26, build(g) {
    const bd = bedModel({ blanket: C.light, lying: '#a87350' }); bd.position.set(0, 0, 1.95); g.add(bd);
    const c = new THREE.Mesh(new THREE.ConeGeometry(1.0, 2.2, 4, 1, true).rotateY(Math.PI / 4), new THREE.MeshBasicMaterial({ color: '#17b865', transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false })); c.geometry.translate(0, -1.1, 0); c.rotation.x = -1.22; c.position.set(0, 1.1, 0.12); g.add(c); }, labels: [['What the camera takes in', [0, 1.2, 1.5]]] },
  charge: { box: [-0.5, 1.15, 1.7, -0.45, 0.6], az: 24, el: 12, build(g) { const n = person('driver'); n.position.set(0.8, 0, 0.2); n.rotation.y = -0.75; g.add(n); }, yaw: 0.5, labels: [['The robot driver', [0.8, 1.74, 0.2]]] },
  rules: { box: [-1.9, 1.9, 1.75, -1.3, 1.9], az: 28, el: 24, build(g) {
    const k = new Kit(), R = 1.12; for (const s of [-1, 1]) for (const q of [-1, 1]) k.cyl(0.045, 0.95, C.blue, R * s, 0, R * q).cyl(0.12, 0.05, C.ink, R * s, 0, R * q); for (const y of [0.5, 0.82]) for (const s of [-1, 1]) k.box(R * 2, 0.05, 0.03, C.yellow, 0, y, R * s, { r: 0.012 }).box(0.03, 0.05, R * 2, C.yellow, R * s, y, 0, { r: 0.012 }); g.add(k.build());
    for (const [w, x, z, r] of [['person1', -1.6, 1.5, 2.3], ['person2', 1.6, 1.45, -2.4]]) { const p = person(w); p.position.set(x, 0, z); p.rotation.y = r; g.add(p); } }, labels: [['Public kept out', [1.6, 1.78, 1.45]]] },
};
