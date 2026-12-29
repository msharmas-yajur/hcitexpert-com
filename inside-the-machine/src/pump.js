// A generic large volume (peristaltic) infusion pump. Invented design, no real product.
// x right, y up, z toward the viewer. Every part is its own group at its closed position.
import * as THREE from 'three';
import {plate, rrect, hole, disc, rbox, cylY, cylX, cylZ, ringY, gearGeo, tube, put, screenMat} from './shop.js';

const N = 10, Y0 = -0.24, PITCH = 0.082; // the pumping fingers
export function buildPump(M) {
  const root = new THREE.Group(), P = {};
  const part = (id, out, extra = {}) => { const g = new THREE.Group(); root.add(g); (P[id] ??= {groups: [], ...extra}).groups.push({g, out: new THREE.Vector3(...out), turn: extra.turn}); return g; };

  // ---- the case: a deep tray, a carry handle, a pole clamp
  const cs = part('case', [0, 0, -2.0], {view: [-150, 14]});
  put(cs, plate(rrect(2.5, 3.3, 0.26), [hole(2.3, 3.1, 0.18)], 1.06, 0.03), M.shell, 0, 0, -0.55);
  put(cs, plate(rrect(2.44, 3.24, 0.24), [], 0.1, 0.03), M.shell, 0, 0, -0.62);
  put(cs, plate(rrect(2.32, 3.12, 0.18), [], 0.02, 0), M.graphite, 0, 0, -0.51);
  for (const y of [-0.9, 0.2, 1.1]) put(cs, rbox(2.2, 0.05, 0.12, 0.01), M.shellIn, 0, y, -0.44);
  put(cs, tube([[-0.72, 1.6, -0.1], [-0.72, 1.92, -0.1], [-0.5, 2.03, -0.1], [0.5, 2.03, -0.1], [0.72, 1.92, -0.1], [0.72, 1.6, -0.1]], 0.085, 90, 18), M.blue);
  put(cs, rbox(0.7, 0.66, 0.2, 0.06), M.graphite, 0, 0.35, -0.72);
  put(cs, rbox(0.2, 0.66, 0.44, 0.05), M.graphite, -0.26, 0.35, -0.98);
  put(cs, rbox(0.2, 0.3, 0.44, 0.05), M.graphite, 0.28, 0.35, -0.98);
  put(cs, cylX(0.05, 0.5), M.steel, 0.36, 0.35, -1.04); put(cs, cylX(0.17, 0.12), M.blue, 0.66, 0.35, -1.04);
  for (const x of [-0.85, 0.85]) put(cs, rbox(0.36, 0.09, 0.6, 0.03), M.rubber, x, -1.67, 0);

  // ---- the battery: six cells in a cradle
  const bt = part('battery', [-0.5, 0, 1.25], {view: [-26, 16]});
  put(bt, rbox(0.62, 1.12, 0.06, 0.02), M.black, -0.72, -0.72, -0.42);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    put(bt, cylY(0.088, 0.46, 28), M.blue, -0.91 + i * 0.19, -0.97 + j * 0.5, -0.29);
    put(bt, cylY(0.09, 0.05, 28), M.yellow, -0.91 + i * 0.19, -0.79 + j * 0.5, -0.29);
    put(bt, cylY(0.035, 0.03, 16), M.steel, -0.91 + i * 0.19, -0.725 + j * 0.5, -0.29);
  }
  for (const y of [-1.2, -0.72, -0.24]) put(bt, rbox(0.62, 0.05, 0.2, 0.02), M.black, -0.72, y, -0.33);
  put(bt, tube([[-0.5, -0.24, -0.3], [-0.44, -0.05, -0.2], [-0.42, 0.12, -0.05]], 0.016, 30, 8), M.yellow);
  put(bt, tube([[-0.55, -0.24, -0.3], [-0.5, -0.04, -0.2], [-0.47, 0.12, -0.05]], 0.016, 30, 8), M.black);

  // ---- the drive: motor, two gears, and a camshaft whose discs sit at ten different angles
  const dr = part('drive', [0.2, 0, 0.5], {view: [42, 14]});
  put(dr, cylY(0.21, 0.42, 40), M.gunmetal, 0.62, -0.72, -0.12); put(dr, cylY(0.215, 0.05, 40), M.black, 0.62, -0.49, -0.12); put(dr, cylY(0.215, 0.05, 40), M.black, 0.62, -0.95, -0.12);
  put(dr, rbox(0.92, 0.05, 0.5, 0.02), M.graphite, 0.34, -1.06, -0.12);
  put(dr, rbox(0.3, 0.06, 0.36, 0.02), M.graphite, 0, -0.1, -0.08);
  const g1 = put(dr, gearGeo(14, 0.17, 0.13, 0.08, 0.03).rotateX(Math.PI / 2), M.yellow, 0.62, -1.14, -0.12);
  const g2 = put(dr, gearGeo(34, 0.4, 0.36, 0.08, 0.05).rotateX(Math.PI / 2), M.steel, 0.06, -1.14, -0.1);
  const cam = new THREE.Group(); cam.position.set(0, 0, -0.06); dr.add(cam);
  put(cam, cylY(0.05, 1.16, 24), M.steel, 0, -0.62, 0);
  for (let i = 0; i < N; i++) { const a = -(i / N) * Math.PI * 2; put(cam, cylY(0.105, 0.05, 32), i % 2 ? M.steel : M.copper, Math.sin(a) * 0.042, Y0 - i * PITCH, Math.cos(a) * 0.042); }

  // ---- the pumping fingers and the plate they slide through
  const fg = part('fingers', [0, 0, 2.1], {view: [30, 10]});
  put(fg, plate(rrect(2.16, 1.52, 0.1), [hole(0.42, N * PITCH + 0.03, 0.02, 0, Y0 + 0.72 - ((N - 1) * PITCH) / 2), disc(0.05, -0.95, 0.62), disc(0.05, 0.95, 0.62), disc(0.05, -0.95, -0.62), disc(0.05, 0.95, -0.62)], 0.08, 0.012), M.gunmetal, 0, -0.72, 0.3);
  for (const x of [-0.62, 0.62]) put(fg, rbox(0.5, 1.2, 0.03, 0.02), M.shellIn, x, -0.72, 0.39);
  const fingers = [];
  for (let i = 0; i < N; i++) { const f = new THREE.Group(); f.position.set(0, Y0 - i * PITCH, 0); fg.add(f); put(f, rbox(0.36, PITCH * 0.84, 0.36, 0.018), i % 2 ? M.shell : M.yellow, 0, 0, 0.24); fingers.push(f); }

  // ---- the sensors along the tubing
  const pr = part('pressure', [0.7, 0.1, 2.9], {view: [26, 16]});
  for (const y of [-0.085, -1.115]) { put(pr, rbox(0.42, 0.115, 0.12, 0.025), M.blue, 0, y, 0.38); put(pr, cylZ(0.042, 0.05, 28), M.steel, 0, y, 0.45); put(pr, tube([[0.2, y, 0.38], [0.42, y, 0.36], [0.46, y - 0.02, 0.24]], 0.012, 24, 8), M.black); }
  const ar = part('air', [-0.75, 0.15, 3.1], {view: [-24, 16]});
  put(ar, rbox(0.46, 0.13, 0.08, 0.02), M.teal, 0, -1.255, 0.38); for (const x of [-0.15, 0.15]) { put(ar, rbox(0.14, 0.13, 0.2, 0.025), M.teal, x, -1.255, 0.48); put(ar, cylX(0.03, 0.03, 20), M.steel, x * 0.52, -1.255, 0.51); }
  const cl = part('clamp', [0.8, 0.12, 3.3], {view: [24, 10]});
  put(cl, rbox(0.5, 0.1, 0.1, 0.02), M.graphite, 0, -1.41, 0.38); put(cl, rbox(0.12, 0.09, 0.2, 0.02), M.yellow, -0.13, -1.41, 0.5);
  const jaw = put(cl, rbox(0.1, 0.07, 0.18, 0.02), M.yellow, 0.12, -1.41, 0.5);

  // ---- the tubing: a drip chamber above, then straight down through the pump
  const tb = part('tubing', [0, 0.35, 3.9], {view: [20, 8]});
  put(tb, tube([[0, 2.6, 0.5], [0, 2.2, 0.5], [0, 1.5, 0.72], [0, 0.6, 0.74], [0, 0.1, 0.55], [0, -0.15, 0.5], [0, -0.7, 0.5], [0, -1.5, 0.5], [0, -1.8, 0.52], [0.25, -2.15, 0.6], [0.9, -2.3, 0.7]], 0.05, 160, 16), M.vinyl);
  put(tb, tube([[0, 2.2, 0.5], [0, 1.5, 0.72], [0, 0.6, 0.74], [0, 0.1, 0.55], [0, -0.15, 0.5], [0, -0.7, 0.5], [0, -1.5, 0.5], [0, -1.8, 0.52], [0.25, -2.15, 0.6], [0.9, -2.3, 0.7]], 0.028, 160, 10), M.fluid);
  put(tb, ringY(2.55, 3.2, 0.12, 0.145, 0.01), M.vinyl, 0, 0, 0.5); put(tb, cylY(0.118, 0.24, 32), M.fluid, 0, 2.68, 0.5);
  put(tb, cylY(0.155, 0.06, 32), M.blue, 0, 3.21, 0.5); put(tb, cylY(0.155, 0.05, 32), M.blue, 0, 2.54, 0.5); put(tb, new THREE.ConeGeometry(0.05, 0.3, 20), M.shell, 0, 3.38, 0.5);
  const drop = put(tb, new THREE.SphereGeometry(0.032, 16, 12), M.fluid, 0, 3.1, 0.5);

  // ---- the control board behind the screen
  const bd = part('board', [0.5, 0.35, 1.25], {view: [24, 12]});
  put(bd, rbox(2.02, 1.24, 0.04, 0.02), M.pcb, 0, 0.84, 0.06);
  for (const [x, y, w, h] of [[-0.45, 0.95, 0.42, 0.42], [0.2, 1.12, 0.28, 0.2], [0.2, 0.78, 0.28, 0.28], [0.68, 1.1, 0.2, 0.34], [-0.45, 0.48, 0.36, 0.16]]) { put(bd, rbox(w, h, 0.06, 0.012), M.chip, x, y, 0.11); put(bd, rbox(w + 0.05, h * 0.8, 0.015, 0.004), M.steel, x, y, 0.088); }
  for (let i = 0; i < 6; i++) put(bd, cylZ(0.038, 0.09, 16), i % 3 ? M.steel : M.blue, 0.1 + i * 0.12, 0.5, 0.12);
  for (let i = 0; i < 14; i++) put(bd, rbox(0.045, 0.025, 0.02, 0.004), M.copper, -0.9 + (i % 7) * 0.07, 1.32 - Math.floor(i / 7) * 0.07, 0.09);
  put(bd, cylZ(0.17, 0.09, 40), M.black, 0.72, 0.52, 0.12); put(bd, cylZ(0.07, 0.1, 30), M.gunmetal, 0.72, 0.52, 0.125);
  put(bd, rbox(0.7, 0.03, 0.1, 0.01), M.shell, -0.2, 0.27, 0.1);

  // ---- the front panel: screen, keys, a light bar
  const sc = part('screen', [0.2, 0.75, 4.9], {view: [16, 10]});
  put(sc, plate(rrect(2.5, 1.62, 0.26), [], 0.12, 0.035), M.shell, 0, 0.84, 0.51);
  put(sc, plate(rrect(1.72, 1.08, 0.08), [], 0.03, 0.01), M.black, -0.24, 0.9, 0.62);
  put(sc, new THREE.PlaneGeometry(1.58, 0.94), screenMat(632, 376, drawPumpScreen), -0.24, 0.9, 0.652);
  for (let i = 0; i < 4; i++) put(sc, cylZ(0.095, 0.05, 32), i === 0 ? M.yellow : i === 3 ? M.blue : M.shellIn, 0.9, 1.27 - i * 0.25, 0.64);
  put(sc, rbox(1.5, 0.035, 0.03, 0.014), M.blue, -0.24, 1.53, 0.63);

  // ---- the door, hinged on the left
  const dw = part('door', [-1.35, 0, 5.0], {view: [-26, 12], turn: -1.95});
  const hinge = new THREE.Vector3(-1.2, 0, 0.52);
  const di = new THREE.Group(); dw.add(di); dw.userData.hinge = {node: di, at: hinge};
  di.position.copy(hinge);
  const D = (geo, mat, x, y, z) => put(di, geo, mat, x - hinge.x, y, z - hinge.z);
  D(plate(rrect(2.5, 1.62, 0.26), [hole(0.62, 1.16, 0.08, 0, 0.02)], 0.14, 0.035), M.shell, 0, -0.82, 0.52);
  D(plate(rrect(0.66, 1.2, 0.09), [], 0.03, 0.008), M.glass, 0, -0.8, 0.58);
  D(rbox(0.2, 0.86, 0.035, 0.012), M.steel, 0, Y0 - ((N - 1) * PITCH) / 2, 0.552);
  D(rbox(0.13, 0.6, 0.09, 0.04), M.blue, 1.06, -0.8, 0.68);
  for (const y of [-0.3, -1.34]) D(cylY(0.055, 0.22, 20), M.graphite, -1.2, y, 0.56);

  return {
    id: 'pump', root, parts: P, floor: -1.72,
    order: ['door', 'screen', 'tubing', 'fingers', 'drive', 'pressure', 'air', 'clamp', 'battery', 'board', 'case'],
    // what else has to move out of the way when one part is opened on its own
    needs: {tubing: ['door'], fingers: ['door', 'tubing', 'pressure', 'air', 'clamp'], drive: ['door', 'tubing', 'fingers', 'pressure', 'air', 'clamp', 'screen'], pressure: ['door', 'tubing'], air: ['door', 'tubing'], clamp: ['door', 'tubing'], battery: ['door', 'tubing', 'fingers', 'pressure', 'air', 'clamp', 'screen', 'board', 'drive'], board: ['screen', 'door', 'tubing'], case: ['door', 'tubing', 'fingers', 'pressure', 'air', 'clamp', 'screen', 'board', 'drive', 'battery']},
    home: {az: 30, el: 12}, apart: {az: 58, el: 17},
    tick(c) { // c: the machine's own clock, in turns of the camshaft
      cam.rotation.y = c * Math.PI * 2; g2.rotation.y = c * Math.PI * 2; g1.rotation.y = -c * Math.PI * 2 * (34 / 14);
      for (let i = 0; i < N; i++) fingers[i].position.z = 0.012 + 0.04 * Math.cos((c - i / N) * Math.PI * 2);
      const k = (c * 1.5) % 1; drop.position.y = 3.12 - 0.32 * k * k; drop.scale.setScalar(k < 0.12 ? k / 0.12 : 1);
      jaw.position.x = 0.12;
    },
  };
}

function drawPumpScreen(x, w, h) {
  x.fillStyle = '#0d0b26'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#EADF4A'; x.font = '600 26px "JetBrains Mono", monospace'; x.fillText('DEMO', 28, 48);
  x.fillStyle = '#9fe3b4'; x.textAlign = 'right'; x.fillText('RUNNING', w - 28, 48); x.textAlign = 'left';
  x.fillStyle = '#fff'; x.font = '600 54px Inter, sans-serif'; x.fillText('Flow steady', 28, 138);
  x.fillStyle = '#b9b2ea'; x.font = '500 25px Inter, sans-serif'; x.fillText('Line clear   No air   Battery full', 28, 184);
  for (let i = 0; i < 30; i++) { x.fillStyle = i < 19 ? '#7a5cff' : '#2a2553'; x.fillRect(28 + i * 19.3, 228, 13, 48); }
  x.fillStyle = '#b9b2ea'; x.font = '500 22px Inter, sans-serif'; x.fillText('Invented display. No real settings.', 28, 330);
}
