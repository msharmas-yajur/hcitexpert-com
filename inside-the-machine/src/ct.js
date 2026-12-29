// A generic CT scanner. Invented design, no real product; the X-ray parts are drawn as closed boxes on purpose.
// The bore runs along z, the table comes in from +z, the ring turns in the x-y plane.
import * as THREE from 'three';
import {plate, rrect, hole, disc, rbox, cylY, cylX, cylZ, ringZ, tube, put, screenMat, D2R} from './shop.js';

const FOCUS = new THREE.Vector3(0, 1.5, 0), R = 2.98, HALF = 25 * D2R; // the detector arc is centred on the source
export function buildCT(M) {
  const root = new THREE.Group(), P = {};
  const part = (id, out, extra = {}, parent = root) => { const g = new THREE.Group(); parent.add(g); (P[id] ??= {groups: [], ...extra}).groups.push({g, out: new THREE.Vector3(...out), out2: extra.out2 && Object.fromEntries(Object.entries(extra.out2).map(([k, q]) => [k, new THREE.Vector3(...q)]))}); return g; };

  // ---- the covers: a front and a back shell with a funnel round the opening
  for (const s of [1, -1]) {
    const cv = part('covers', [0, 0, s > 0 ? 4.0 : -3.4], {view: [28, 8], out2: s < 0 ? {slipring: [-6.5, 0, -1], frame: [-6.5, 0, -1], ring: [0, 0, -3.4]} : Object.fromEntries(['ring', 'tube', 'filter', 'detector'].map((k) => [k, [-7, 0, -1.5]]))});
    const g = new THREE.Group(); if (s < 0) g.rotation.y = Math.PI; cv.add(g);
    put(g, plate(rrect(4.9, 4.7, 1.35), [disc(1.26)], 0.16, 0.06), M.shell, 0, 0, 0.72);
    put(g, plate(rrect(4.9, 4.7, 1.35), [hole(4.72, 4.52, 1.27)], 0.76, 0.02), M.shell, 0, 0, 0);
    put(g, ringZ(0.3, 0.9, 1.06, 1.12, 0.03), M.shellIn);
    put(g, ringZ(0.78, 0.92, 1.1, 1.3, 0.05), M.shell); put(g, ringZ(0.9, 0.935, 1.17, 1.215, 0.012), M.blue);
    if (s > 0) {
      put(g, rbox(0.86, 0.42, 0.06, 0.05), M.black, 0, 1.86, 0.9);
      put(g, new THREE.PlaneGeometry(0.76, 0.32), screenMat(380, 160, (x, w, h) => { x.fillStyle = '#0d0b26'; x.fillRect(0, 0, w, h); x.fillStyle = '#EADF4A'; x.font = '600 34px "JetBrains Mono", monospace'; x.fillText('DEMO', 24, 62); x.fillStyle = '#fff'; x.font = '600 34px Inter, sans-serif'; x.fillText('Ready', 24, 116); x.strokeStyle = '#7a5cff'; x.lineWidth = 10; x.beginPath(); x.arc(300, 80, 42, 0, 7); x.stroke(); }), 0, 1.86, 0.934);
      for (const x of [-1.62, 1.62]) { put(g, rbox(0.2, 0.62, 0.05, 0.05), M.black, x, 0.2, 0.89); for (let i = 0; i < 3; i++) put(g, cylZ(0.052, 0.04, 24), i ? M.shellIn : M.yellow, x, 0.4 - i * 0.2, 0.92); }
    }
  }
  // ---- the frame that stands still, and its feet
  const fr = part('frame', [0, 0, -2.1], {view: [150, 12], out2: {slipring: [5.4, 0, -1.6]}});
  put(fr, ringZ(-0.56, -0.44, 1.2, 2.12, 0.03), M.graphite); put(fr, ringZ(-0.44, -0.3, 1.98, 2.12, 0.03), M.gunmetal);
  for (const x of [-1.45, 1.45]) { put(fr, rbox(0.42, 1.5, 0.16, 0.04), M.graphite, x, -1.6, -0.5); put(fr, rbox(0.62, 0.14, 1.5, 0.05), M.black, x, -2.42, 0); }
  put(fr, rbox(3.3, 0.18, 0.24, 0.04), M.graphite, 0, -2.3, -0.5);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; put(fr, cylZ(0.05, 0.1, 16), M.steel, Math.cos(a) * 1.9, Math.sin(a) * 1.9, -0.42); }
  // ---- the slip ring: copper tracks on the turning side, brushes on the still side
  const sl = part('slipring', [0, 0, -1.05], {view: [150, 14]});
  put(sl, ringZ(-0.26, -0.2, 1.22, 1.82, 0.02), M.black);
  for (let i = 0; i < 5; i++) put(sl, ringZ(-0.285, -0.255, 1.29 + i * 0.105, 1.35 + i * 0.105, 0.01), M.copper);
  const slMark = put(sl, rbox(0.1, 0.12, 0.05, 0.02), M.yellow, 0, 1.78, -0.27);
  const br = part('slipring', [0, 0, -1.5]);
  put(br, rbox(0.34, 0.74, 0.12, 0.03), M.gunmetal, -1.52, 0.0, -0.37).rotation.z = Math.PI / 2;
  for (let i = 0; i < 5; i++) put(br, rbox(0.05, 0.16, 0.06, 0.01), M.yellow, -1.32 - i * 0.105, 0, -0.3);

  // ---- everything on the turning ring
  const spin = new THREE.Group(); root.add(spin);
  const ro = part('ring', [0, 0, 0], {view: [32, 12]}, spin);
  const holes = [disc(1.18)];
  for (let i = 0; i < 12; i++) { const a = ((i + 0.5) / 12) * Math.PI * 2; holes.push(disc(0.17, Math.cos(a) * 1.6, Math.sin(a) * 1.6)); }
  const outer = new THREE.Shape(); outer.absarc(0, 0, 1.95, 0, Math.PI * 2, false);
  put(ro, plate(outer, holes, 0.14, 0.02), M.steel, 0, 0, -0.16); put(ro, ringZ(-0.16, 0.1, 1.9, 1.96, 0.02), M.gunmetal); put(ro, ringZ(-0.02, 0.05, 1.18, 1.24, 0.015), M.blue);
  for (const s of [-1, 1]) { put(ro, rbox(0.5, 0.86, 0.4, 0.06), M.graphite, s * 1.55, 0.16, 0.2); for (let i = 0; i < 5; i++) put(ro, rbox(0.36, 0.03, 0.02, 0.005), M.black, s * 1.55, 0.44 - i * 0.12, 0.41); }

  // ---- the X-ray tube in its housing
  const xt = part('tube', [0, 0.95, 1.9], {view: [28, 16]}, spin);
  put(xt, rbox(0.92, 0.34, 0.5, 0.08), M.shell, 0, 1.6, 0.2); put(xt, cylX(0.21, 1.16, 40), M.gunmetal, 0, 1.66, 0.2);
  for (const s of [-1, 1]) { put(xt, cylX(0.225, 0.07, 40), M.blue, s * 0.56, 1.66, 0.2); put(xt, cylX(0.075, 0.16, 24), M.black, s * 0.66, 1.66, 0.2); }
  for (let i = 0; i < 7; i++) put(xt, rbox(0.03, 0.09, 0.44, 0.008), M.steel, -0.33 + i * 0.11, 1.85, 0.2);
  put(xt, rbox(0.3, 0.04, 0.2, 0.012), M.yellow, 0, 1.415, 0.2);
  // ---- the filter and collimator: a bow tie shaped block, then two lead blades
  const fl = part('filter', [0, 0.3, 1.9], {view: [24, -6]}, spin);
  put(fl, plate(rrect(0.62, 0.4, 0.05), [hole(0.4, 0.26, 0.03)], 0.06, 0.01).rotateX(Math.PI / 2), M.graphite, 0, 1.37, 0.2);
  const bow = new THREE.Shape(); bow.moveTo(-0.24, 0); bow.lineTo(0.24, 0); bow.lineTo(0.24, 0.12); bow.quadraticCurveTo(0, -0.05, -0.24, 0.12); bow.closePath();
  put(fl, new THREE.ExtrudeGeometry(bow, {depth: 0.22, bevelEnabled: false, curveSegments: 24}), M.copper, 0, 1.24, 0.09);
  for (const s of [-1, 1]) put(fl, rbox(0.56, 0.05, 0.12, 0.012), M.gunmetal, 0, 1.205, 0.2 + s * 0.1);

  // ---- the detector arc: 26 modules facing the source, a glowing layer over a circuit
  const dt = part('detector', [0, -0.45, 1.9], {view: [26, 30]}, spin);
  const n = 26;
  for (let i = 0; i < n; i++) {
    const a = -HALF + ((i + 0.5) / n) * HALF * 2, m = new THREE.Group();
    m.position.set(FOCUS.x + Math.sin(a) * R, FOCUS.y - Math.cos(a) * R, 0.2); m.rotation.z = a; dt.add(m);
    const w = (R * HALF * 2) / n * 0.88;
    put(m, rbox(w, 0.035, 0.42, 0.006), M.yellow, 0, 0.05, 0); put(m, rbox(w, 0.03, 0.42, 0.006), M.teal, 0, 0.012, 0); put(m, rbox(w * 0.9, 0.09, 0.36, 0.008), M.pcb, 0, -0.055, 0); put(m, rbox(w * 0.5, 0.03, 0.12, 0.004), M.chip, 0, -0.11, 0.06);
  }
  for (const z of [-0.05, 0.45]) { const pts = []; for (let i = 0; i <= 12; i++) { const a = -HALF * 1.03 + (i / 12) * HALF * 2.06; pts.push([Math.sin(a) * (R + 0.03), FOCUS.y - Math.cos(a) * (R + 0.03), z]); } put(dt, tube(pts, 0.03, 60, 10), M.graphite); }
  // the beam, drawn as a fan of light: only while the machine is whole and running
  const fan = new THREE.Shape(); fan.moveTo(0, 1.4); for (let i = 0; i <= 20; i++) { const a = -HALF + (i / 20) * HALF * 2; fan.lineTo(Math.sin(a) * (R - 0.08), FOCUS.y - Math.cos(a) * (R - 0.08)); } fan.closePath();
  const beam = new THREE.Mesh(new THREE.ShapeGeometry(fan), new THREE.MeshBasicMaterial({color: '#EADF4A', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false}));
  beam.position.z = 0.2; beam.visible = false; spin.add(beam);

  // ---- the table, with a plastic test object where a patient would lie
  const tb = part('table', [0, 0, 5.2], {view: [44, 16], out2: Object.fromEntries(['ring', 'tube', 'filter', 'detector'].map((k) => [k, [-5, 0, 3.5]]))});
  put(tb, rbox(1.0, 0.16, 1.9, 0.06), M.shell, 0, -2.4, 3.3); put(tb, rbox(0.66, 1.36, 1.0, 0.1), M.shell, 0, -1.65, 3.3); put(tb, rbox(0.7, 0.06, 1.04, 0.02), M.blue, 0, -1.28, 3.3); put(tb, rbox(0.74, 0.14, 2.7, 0.05), M.graphite, 0, -0.92, 3.1);
  const slide = new THREE.Group(); tb.add(slide);
  const cradle = []; for (let i = 0; i <= 16; i++) { const a = (-58 + (i / 16) * 116) * D2R; cradle.push([Math.sin(a) * 0.62, -Math.cos(a) * 0.62 - 0.1]); }
  const sh = new THREE.Shape(cradle.map(([x, y]) => new THREE.Vector2(x, y)).concat(cradle.slice().reverse().map(([x, y]) => new THREE.Vector2(x * 0.93, y * 0.91 - 0.01))));
  put(slide, new THREE.ExtrudeGeometry(sh, {depth: 3.9, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2}), M.shell, 0, 0, 0.75);
  put(slide, rbox(0.7, 0.05, 3.7, 0.025), M.blue, 0, -0.62, 2.7);
  put(slide, cylZ(0.42, 0.66, 56), M.vinyl, 0, -0.18, 1.3); put(slide, ringZ(0.94, 1.0, 0.28, 0.45, 0.02), M.shell, 0, -0.18, 0); put(slide, ringZ(1.6, 1.66, 0.28, 0.45, 0.02), M.shell, 0, -0.18, 0);
  for (const [x, y, r, m] of [[0.16, 0.12, 0.1, M.yellow], [-0.17, 0.06, 0.07, M.blue], [0.02, -0.2, 0.08, M.shell]]) put(slide, cylZ(r, 0.62, 28), m, x, -0.18 + y, 1.3);

  // ---- the computer
  const pc = part('computer', [1.3, 0, -2.4], {view: [-20, 8]});
  const desk = new THREE.Group(); desk.position.set(3.75, 0, 0.7); desk.rotation.y = -0.42; pc.add(desk);
  put(desk, rbox(1.7, 0.08, 0.9, 0.03), M.shell, 0, -1.12, 0); for (const x of [-0.72, 0.72]) put(desk, rbox(0.08, 1.24, 0.7, 0.02), M.graphite, x, -1.8, 0);
  put(desk, rbox(1.36, 0.92, 0.07, 0.04), M.black, 0, -0.42, -0.1); put(desk, rbox(0.12, 0.3, 0.08, 0.02), M.gunmetal, 0, -0.96, -0.14); put(desk, rbox(0.5, 0.03, 0.3, 0.01), M.gunmetal, 0, -1.07, -0.12);
  put(desk, new THREE.PlaneGeometry(1.26, 0.82), screenMat(630, 410, drawSlice), 0, -0.42, -0.062); put(desk, rbox(0.8, 0.03, 0.26, 0.012), M.shellIn, 0, -1.065, 0.24);

  let c0 = 0;
  return {
    id: 'ct', root, parts: P, floor: -2.5,
    order: ['covers', 'table', 'ring', 'tube', 'filter', 'detector', 'slipring', 'frame', 'computer'],
    needs: {ring: ['covers', 'table'], tube: ['covers', 'table'], filter: ['covers', 'table', 'tube'], detector: ['covers', 'table'], slipring: ['covers', 'table', 'frame'], frame: ['covers', 'table'], covers: ['table']},
    home: {az: 34, el: 9}, apart: {az: 62, el: 15},
    tick(c, open, running) { // c in turns of the ring; the ring eases home when something is open
      const a = -c * Math.PI * 2; spin.rotation.z = a * 1; sl.rotation.z = open > 0.01 ? 0 : a;
      const f = 0.5 - 0.5 * Math.cos(c * 0.55); slide.position.z = (open > 0.01 ? slide.position.z * 0.9 : -1.0 * f);
      beam.visible = running && open < 0.02; beam.material.opacity = 0.34; c0 = c; slMark.visible = true;
    },
    homeAt: (c) => Math.round(c),
  };
}

function drawSlice(x, w, h) {
  x.fillStyle = '#08070f'; x.fillRect(0, 0, w, h);
  const cx = 215, cy = 205, r = 150;
  x.fillStyle = '#6f7078'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = '#e8e8ee'; x.lineWidth = 9; x.stroke();
  for (const [dx, dy, q, f] of [[0.38, -0.29, 0.24, '#f2f2f6'], [-0.4, -0.14, 0.17, '#26262c'], [0.05, 0.48, 0.19, '#b9bac2']]) { x.fillStyle = f; x.beginPath(); x.arc(cx + dx * r, cy + dy * r, q * r, 0, 7); x.fill(); }
  x.fillStyle = '#EADF4A'; x.font = '600 24px "JetBrains Mono", monospace'; x.fillText('DEMO', 420, 74);
  x.fillStyle = '#c9c4ee'; x.font = '500 23px Inter, sans-serif'; x.fillText('Test object', 420, 116); x.fillText('One slice', 420, 148);
  for (let i = 0; i < 6; i++) { x.fillStyle = i === 3 ? '#7a5cff' : '#241f45'; x.fillRect(420 + (i % 3) * 62, 200 + Math.floor(i / 3) * 62, 52, 52); }
}
