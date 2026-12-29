// The building, its furniture, the road and the garden. Everything here stands still, so it becomes two meshes.
import { Kit, C, bedModel } from './models.js';
import { WALLS, ROOMS, INSURER } from './data.js';
import * as THREE from 'three';

const T = 0.2; // wall thickness
export function buildPlace() {
  const g = new THREE.Group(), k = new Kit();
  // ground, road, paths
  k.flat(420, 300, C.lot, 0, 0, -0.02);
  k.box(150, 0.06, 7.4, C.road, 0, -0.035, 20.6, { r: 0.005 }); for (let x = -72; x < 74; x += 4) k.flat(1.9, 0.16, C.lane, x, 20.6, 0.04);
  k.box(4.4, 0.06, 6.4, C.road, -22, -0.033, 14.1, { r: 0.005 }); for (const s of [-1.75, 1.75]) k.flat(0.12, 4.6, C.lane, -22 + s, 14.4, 0.042); k.flat(3.4, 0.12, C.lane, -22, 12.2, 0.042);
  k.box(150, 0.07, 1.7, C.path, 0, -0.03, 15.1, { r: 0.005 }); k.box(4.6, 0.08, 6, C.path, -2.5, -0.03, 13.9, { r: 0.005 });
  for (let i = 0; i < 5; i++) k.flat(0.42, 1.5, C.lane, -4.3 + i * 0.9, 15.95, 0.058);
  // floors
  k.box(52.6, 0.1, 25.6, C.shade, 0, -0.06, -1.5, { r: 0.04 }); k.flat(52, 4.5, C.hall, 0, -2.25, 0.05);
  const tint = { imaging: '#e2dbf9', lab: '#dfeaf9', records: '#d0c5f5', theatre: '#d3ece8', recovery: '#eae5fb', emergency: '#ece7fb', reception: '#e4dcf9', pharmacy: '#e0edd3', ward: '#e8e3fb' };
  for (const r of ROOMS) k.flat(r.x[1] - r.x[0], r.z[1] - r.z[0], tint[r.id], (r.x[0] + r.x[1]) / 2, (r.z[0] + r.z[1]) / 2, 0.052);
  for (const z of [-3.95, -0.55]) k.flat(51.4, 0.09, C.light, 0, z, 0.056); // the corridor's guide lines
  // walls: white with a blue cap, cut at the doorways
  for (const w of WALLS) {
    const cuts = [...(w.gaps || []), ...(w.counter ? [w.counter] : [])].sort((a, b) => a[0] - b[0]); let p = w.from - T / 2; const spans = [];
    for (const [a, b] of cuts) { spans.push([p, a]); p = b; } spans.push([p, w.to + T / 2]);
    for (const [a, b] of spans) { const l = b - a, m = (a + b) / 2, [x, z, sx, sz] = w.dir === 'x' ? [m, w.at, l, T] : [w.at, m, T, l]; k.box(sx, w.h, sz, C.wall, x, 0, z, { r: 0.05 }); k.box(sx + 0.05, 0.12, sz + 0.05, C.cap, x, w.h - 0.05, z, { r: 0.045 }); }
    for (const [a, b] of w.gaps || []) if (w.h > 1) for (const s of [a, b]) { const [x, z] = w.dir === 'x' ? [s, w.at] : [w.at, s]; k.box(0.3, w.h + 0.1, 0.3, C.cap, x, 0, z, { r: 0.07 }); }
    if (w.counter) k.box(0.62, 1, w.counter[1] - w.counter[0], C.white, w.at, 0, (w.counter[0] + w.counter[1]) / 2, { r: 0.07 }).box(0.8, 0.09, w.counter[1] - w.counter[0] + 0.06, C.greenDeep, w.at, 0.98, (w.counter[0] + w.counter[1]) / 2, { r: 0.03 });
  }
  // windows along the back and left walls
  for (let x = -24.4; x < 26; x += 3.05) if (![-14, -5, 1, 14].some((w) => Math.abs(w - x) < 0.9)) { k.box(1.7, 1, 0.08, C.light, x, 0.95, -13.9, { r: 0.03 }); k.box(1.5, 0.8, 0.1, '#cfe6ff', x, 1.05, -13.88, { r: 0.03 }); }
  for (const z of [-11.6, -7.4, 3, 7.4]) { k.box(0.08, 1, 1.7, C.light, -25.9, 0.95, z, { r: 0.03 }); k.box(0.1, 0.8, 1.5, '#cfe6ff', -25.88, 1.05, z, { r: 0.03 }); }

  const screen = (x, y, z, ry, w = 0.62, c = C.screen) => { const s = Math.sin(ry), co = Math.cos(ry); k.box(w, w * 0.66, 0.06, C.ink, x, y, z, { ry, r: 0.025 }); k.box(w * 0.88, w * 0.52, 0.02, c, x + s * 0.035, y + w * 0.07, z + co * 0.035, { ry, r: 0.008, glow: 1 }); };
  const desk = (x, z, w, d, top = C.wood) => { k.box(w, 0.72, d, C.white, x, 0, z, { r: 0.07 }); k.box(w + 0.12, 0.08, d + 0.12, top, x, 0.7, z, { r: 0.03 }); };
  const chair = (x, z, ry, c = C.mid) => { const s = Math.sin(ry), co = Math.cos(ry); k.box(0.66, 0.1, 0.62, c, x, 0.4, z, { ry, r: 0.045 }); k.box(0.66, 0.56, 0.1, c, x - s * 0.33, 0.46, z - co * 0.33, { ry, r: 0.045 }); k.cyl(0.05, 0.4, C.steel, x, 0, z, { seg: 8 }); k.cyl(0.24, 0.05, C.steel, x, 0, z, { b: 0.02 }); };
  const plant = (x, z, s = 1) => { k.cyl(0.24 * s, 0.36 * s, C.white, x, 0, z, { r2: 0.28 * s }); k.ball(0.34 * s, C.greenDeep, x, 0.66 * s, z, { s: [1, 1.15, 1] }); k.ball(0.22 * s, C.green, x + 0.14 * s, 0.86 * s, z + 0.12 * s); };
  const monitor = (x, z, ry = 0) => { k.cyl(0.04, 1.5, C.steel, x, 0, z, { seg: 8 }); k.cyl(0.22, 0.05, C.ink, x, 0, z, { b: 0.02 }); screen(x, 1.32, z, ry, 0.6, '#7ff0c9'); };
  const drip = (x, z) => { k.cyl(0.03, 1.7, C.steel, x, 0, z, { seg: 8, b: 0.01 }); k.cyl(0.18, 0.05, C.steel, x, 0, z, { b: 0.02 }); k.box(0.18, 0.3, 0.08, '#d9f1ff', x + 0.1, 1.36, z, { r: 0.035 }); };
  const cabinet = (x, z, ry, w = 1.6, c = C.light) => { k.box(w, 1.05, 0.5, C.white, x, 0, z, { ry, r: 0.05 }); const s = Math.sin(ry), co = Math.cos(ry); for (const o of [-w / 4, w / 4]) k.box(w / 2 - 0.1, 0.86, 0.04, c, x + co * o + s * 0.25, 0.1, z - s * o + co * 0.25, { ry, r: 0.015 }); };

  // emergency: three bays with curtains, a triage point, the doctors' desk
  for (const x of [-22.3, -18.75]) { k.box(0.07, 1.35, 2.9, '#c9b9f7', x, 0.12, 1.65, { r: 0.03 }); k.cyl(0.04, 3, C.steel, x, 1.5, 0.15, { rx: Math.PI / 2, seg: 8, b: 0.01 }); }
  for (const x of [-25.2, -21.7, -18.1]) monitor(x + 0.1, 0.55); drip(-16, 0.6); drip(-23, 0.6);
  desk(-11.7, 10, 1.5, 0.8); screen(-11.95, 0.78, 10, -Q); chair(-10.5, 9, -Q, C.light); chair(-19.6, 7.5, 0); desk(-19.4, 9.6, 3.2, 0.9); screen(-19.9, 0.78, 9.6, Math.PI); screen(-18.7, 0.78, 9.6, Math.PI); cabinet(-25.6, 9.7, Q, 1.8, C.teal); plant(-14.6, 10.3);
  // reception: front desk, insurance desk, waiting chairs
  k.box(0.7, 0.98, 4.1, C.white, 0.55, 0, 7.3, { r: 0.1 }); k.box(0.86, 0.09, 4.3, C.blue, 0.55, 0.96, 7.3, { r: 0.035 }); k.box(0.06, 0.5, 3.4, C.mid, 0.18, 0.26, 7.3, { r: 0.02 }); screen(0.62, 1.05, 6.6, Q, 0.5); screen(0.62, 1.05, 8.2, Q, 0.5);
  for (const z of [1.5, 2.8, 4.1]) chair(-7.05, z, Q); plant(-7.3, 10.2, 1.2); plant(2.3, 10.2, 1.2); plant(-7.3, 0.6); k.box(3, 0.03, 1.5, C.mid, -2.5, 0.05, 10, { r: 0.01 });
  // imaging: the CT scanner and its control desk
  k.add(new THREE.TorusGeometry(1.42, 0.5, 18, 44), C.white, -20, 1.24, -11.7, { s: [1, 1, 1.15] }); k.add(new THREE.TorusGeometry(0.97, 0.06, 10, 44), C.mid, -20, 1.24, -11.12); k.box(3.3, 0.5, 1.15, C.panel, -20, 0, -11.7, { r: 0.12 }); k.box(0.5, 0.2, 0.05, C.screen, -20, 2.42, -11.1, { r: 0.02, glow: 1 });
  desk(-16.4, -8, 0.8, 2.2); screen(-16.4, 0.78, -8.5, Q); screen(-16.4, 0.78, -7.5, Q); k.box(0.08, 1.5, 3, '#cfe0ff', -17.2, 0, -8, { r: 0.03 }); cabinet(-24.6, -13.4, 0, 2); k.box(0.7, 1, 0.6, C.white, -24.6, 0, -8.6, { r: 0.1 }); screen(-24.6, 1.05, -8.6, Q, 0.55);
  // laboratory: benches, two analysers, the hand-over counter
  k.box(8, 0.9, 0.9, C.white, -9.5, 0, -13.25, { r: 0.07 }); k.box(8.1, 0.08, 1, C.light, -9.5, 0.88, -13.2, { r: 0.03 }); k.box(3, 0.95, 0.75, C.white, -9.5, 0, -8.1, { r: 0.07 }); k.box(3.1, 0.08, 0.86, C.light, -9.5, 0.93, -8.1, { r: 0.03 });
  for (const [x, w] of [[-12, 1.8], [-9.4, 1.3]]) { k.box(w, 0.72, 0.8, C.white, x, 0.95, -13.2, { r: 0.12 }); k.box(w * 0.55, 0.34, 0.04, C.navy, x - w * 0.12, 1.2, -12.79, { r: 0.02 }); k.box(0.2, 0.12, 0.03, '#7ff0c9', x + w * 0.32, 1.3, -12.78, { r: 0.01, glow: 1 }); }
  k.cyl(0.09, 0.4, C.ink, -7.3, 0.95, -13.2, { rx: 0.3 }); k.cyl(0.16, 0.08, C.ink, -7.3, 0.95, -13.1); for (let i = 0; i < 6; i++) k.cyl(0.045, 0.2, [C.red, C.mid, C.gold][i % 3], -10.4 + i * 0.12, 1, -8.1, { seg: 8, b: 0.01 }); screen(-6.2, 0.96, -13.2, 0, 0.6);
  // records: three racks of servers and a desk
  for (const x of [-3.9, -2.6, -1.3]) { k.box(1.05, 2, 0.85, C.navy, x, 0, -12.6, { r: 0.07 }); for (let y = 0; y < 6; y++) { k.box(0.88, 0.2, 0.04, '#3a2090', x, 0.25 + y * 0.28, -12.17, { r: 0.015 }); k.box(0.07, 0.07, 0.02, y % 3 ? '#7ff0c9' : C.gold, x - 0.34, 0.31 + y * 0.28, -12.14, { r: 0.008, glow: 1 }); k.box(0.07, 0.07, 0.02, '#7ff0c9', x - 0.2, 0.31 + y * 0.28, -12.14, { r: 0.008, glow: 1 }); } }
  desk(0.45, -8.2, 0.7, 1.9); screen(0.5, 0.78, -8.2, -Q, 0.7);
  // theatre: the lamp, the anaesthetic machine, the instrument table, the camera screen
  k.cyl(0.1, 2.7, C.steel, 4.9, 0, -12.4, { seg: 12 }); k.cyl(0.3, 0.08, C.steel, 4.9, 0, -12.4); k.pill(0.07, 2.9, C.steel, 6.2, 2.7, -11.1, { rz: Math.PI / 2 - 0.02, ry: 0.79 }); k.cyl(0.72, 0.2, C.white, 7.4, 2.32, -9.9, { b: 0.09, seg: 28 }); k.cyl(0.56, 0.03, '#fffbe0', 7.4, 2.3, -9.9, { b: 0.01, seg: 28, glow: 1 });
  k.box(0.8, 1.2, 0.6, C.white, 9.1, 0, -12.6, { r: 0.08 }); screen(9.1, 1.25, -12.5, -0.3, 0.6, '#7ff0c9'); k.cyl(0.13, 0.8, C.teal, 9.75, 0, -12.6); k.box(1.4, 0.07, 0.6, C.steel, 10.6, 0.82, -10.3, { r: 0.025 }); for (const x of [10, 11.2]) k.cyl(0.04, 0.82, C.steel, x, 0, -10.3, { seg: 8 }); for (let i = 0; i < 6; i++) k.box(0.05, 0.03, 0.34, C.white, 10.15 + i * 0.18, 0.89, -10.3, { r: 0.01 });
  k.cyl(0.04, 1.6, C.steel, 9.9, 0, -8.2, { seg: 8 }); screen(9.9, 1.4, -8.2, -2.2, 1, '#ffb3a0'); cabinet(12.9, -13.4, 0, 1.8, C.teal); cabinet(2.4, -13.4, 0, 1.8, C.teal);
  // recovery and the ward
  for (const x of [15.3, 18.9]) monitor(x + 0.05, -13.3); monitor(22.5, -13.3); desk(23.6, -6.3, 2.4, 0.8); screen(23.3, 0.78, -6.3, 0); plant(25.3, -13.3); drip(21.2, -13.2);
  for (const x of [13.6, 16.35, 23.1]) k.box(0.07, 1.35, 2.7, '#c9b9f7', x, 0.12, 1.55, { r: 0.03 }); for (const x of [11.2, 14.1, 20.6, 23.65]) monitor(x + 0.05, 0.5); for (const x of [12.9, 22.45, 25.4]) k.box(0.44, 0.62, 0.44, C.wood, x + 0.02, 0, 0.55, { r: 0.05 });
  desk(12.6, 9.85, 3.4, 0.9); screen(12, 0.78, 9.85, Math.PI); screen(13.3, 0.78, 9.85, Math.PI); plant(25.2, 10.2, 1.2); chair(24.3, 8.4, Math.PI, C.light); chair(22.9, 8.4, Math.PI, C.light); k.cyl(0.5, 0.5, C.wood, 23.6, 0, 9.6, { b: 0.06 });
  // pharmacy shelves
  for (const [x, z, ry, n] of [[4.75, 0.42, 0, 3], [9.32, 0.42, 0, 1], [3.45, 8, Q, 5]]) { const w = n * 0.95; k.box(w, 1.5, 0.45, C.white, x, 0, z, { ry, r: 0.05 }); for (let r = 0; r < 3; r++) for (let i = 0; i < n * 3; i++) { const o = -w / 2 + 0.22 + i * ((w - 0.44) / (n * 3 - 1)), s = Math.sin(ry), c = Math.cos(ry); k.box(0.2, 0.26, 0.12, [C.green, C.mid, C.coral, C.sky, C.gold, C.teal][(i * 5 + r * 3) % 6], x + c * o + s * 0.22, 0.16 + r * 0.46, z - s * o + c * 0.22, { ry, r: 0.02 }); } }
  k.box(4.6, 0.8, 0.6, C.white, 6.6, 0, 10.4, { r: 0.06 }); for (let i = 0; i < 9; i++) k.box(0.3, 0.22, 0.24, [C.green, C.mid, C.coral, C.sky, C.gold, C.teal][i * 5 % 6], 4.7 + i * 0.47, 0.8, 10.4, { r: 0.03 });
  k.box(1.9, 0.86, 0.8, C.white, 6.2, 0, 6.6, { r: 0.07 }); k.box(2, 0.07, 0.9, C.greenDeep, 6.2, 0.85, 6.6, { r: 0.03 }); screen(5.8, 0.92, 6.6, 0.4, 0.5);

  // entrance canopy, garden, trees
  k.box(5.4, 0.22, 2.2, C.blue, -2.5, 2.25, 12, { r: 0.1 }); for (const x of [-4.9, -0.1]) k.cyl(0.1, 2.3, C.white, x, 0, 12.8, { seg: 12 }); for (const s of [-1, 1]) k.box(0.13, 0.62, 0.13, C.white, -2.5 + 0.2 * s, 2.47, 12.7, { r: 0.03 }); k.box(0.4, 0.13, 0.13, C.white, -2.5, 2.72, 12.7, { r: 0.03 });
  k.box(4.4, 0.2, 1.7, C.blue, -22, 2.1, 11.6, { r: 0.09 }); for (const x of [-24, -20]) k.cyl(0.09, 2.15, C.white, x, 0, 12.2, { seg: 12 });
  const tree = (x, z, s) => { k.cyl(0.16 * s, 1 * s, C.trunk, x, 0, z, { seg: 10 }); k.ball(1 * s, C.greenDeep, x, 1.75 * s, z, { s: [1, 0.95, 1] }); k.ball(0.68 * s, C.green, x + 0.45 * s, 2.3 * s, z + 0.3 * s); };
  for (const [x, z, s] of [[-30, 3, 1.3], [-31, -5, 1.1], [-29.4, -11, 1.4], [-16.6, 13.2, 0.8], [-13, 13.4, 0.95], [-9.2, 13.2, 0.8], [3.4, 13.3, 0.85], [7.4, 13.4, 1], [11.6, 13.2, 0.85], [16, 13.4, 1], [20.4, 13.3, 0.9], [24.8, 13.2, 1], [29.6, 6, 1.2], [30, 12, 1], [-12, -18, 1.2], [-3, -18.4, 1.4], [6, -18, 1.1], [15, -18.6, 1.3], [24, -18, 1.2], [-21, -18.4, 1.3], [-38, 10, 1.2], [38, 12.6, 1], [44, 4, 1.3], [-10, 26, 1.1], [4, 26.4, 1.3], [20, 26, 1.1], [-26, 26.4, 1.2], [36, 26.4, 1.2]]) tree(x, z, s);
  for (let x = 1.6; x < 26; x += 1.5) k.ball(0.42, C.greenDeep, x, 0.24, 11.9, { s: [1.5, 0.8, 0.9] }); for (let x = -18.8; x < -5.8; x += 1.5) k.ball(0.42, C.greenDeep, x, 0.24, 11.9, { s: [1.5, 0.8, 0.9] });
  // the insurer's office, off to one side
  { const [x, y, z] = INSURER; k.box(7.4, 0.1, 6.4, C.shade, x, -0.05, z, { r: 0.04 }); k.box(5, 4.4, 4.2, C.white, x, 0, z, { r: 0.25 }); k.box(5.2, 0.3, 4.4, C.blue, x, 4.3, z, { r: 0.12 }); for (let r = 0; r < 3; r++) { for (let i = 0; i < 4; i++) k.box(0.8, 0.85, 0.06, '#cfe6ff', x - 1.65 + i * 1.1, 0.6 + r * 1.25, z + 2.1, { r: 0.025 }); for (let i = 0; i < 3; i++) k.box(0.06, 0.85, 0.8, '#cfe6ff', x + 2.5, 0.6 + r * 1.25, z - 1.2 + i * 1.2, { r: 0.025 }); } k.cyl(0.07, 0.9, C.steel, x, 4.6, z, { seg: 8 }); k.ball(0.2, C.gold, x, y + 0.15, z, { glow: 1 }); }
  // city blocks far behind
  for (const [x, z, w, h, d] of [[-46, -26, 9, 5, 7], [-34, -30, 8, 7.5, 7], [-22, -27, 9, 4.6, 6], [-10, -31, 8, 8.4, 7], [2, -28, 9, 5.6, 6], [14, -31, 8, 7.2, 7], [26, -28, 9, 5, 6], [40, -30, 9, 8, 7], [54, -26, 8, 5.4, 7], [-54, -8, 7, 5, 9], [-50, 6, 7, 6.6, 8], [56, -8, 7, 6, 8]]) { k.box(w, h, d, '#efecfb', x, 0, z, { r: 0.3 }); k.box(w + 0.2, 0.25, d + 0.2, C.light, x, h - 0.1, z, { r: 0.1 }); for (let r = 0; r + 1.6 < h; r += 1.4) for (let i = 0; i < Math.floor(w / 1.5); i++) k.box(0.8, 0.7, 0.06, '#d3cbf2', x - w / 2 + 1 + i * 1.5, 0.7 + r, z + d / 2, { r: 0.02 }); }
  const prints = k.prints; g.add(k.build());
  const put = (o, x, z) => { const b = bedModel(o); b.position.set(x, 0.05, z); g.add(b); return b; };
  const bay2 = put({ blanket: C.light, sleeper: 2 }, -20.5, 1.75), bay2empty = put({}, -20.5, 1.75);
  put({ blanket: C.light, sleeper: 1 }, 12.2, 1.75); put({}, 15, 1.75); put({ blanket: C.light, sleeper: 3 }, 24.6, 1.75); put({ blanket: C.light, sleeper: 0 }, 16.4, -12);
  for (const [x, z] of [[-20.5, 1.75], [12.2, 1.75], [15, 1.75], [24.6, 1.75], [16.4, -12]]) prints.push({ x, z, w: 1, d: 2.2, ry: 0, k: 0.8 });
  return { group: g, bay2, bay2empty, prints };
}
const Q = Math.PI / 2;
