// SPDX-License-Identifier: CERN-OHL-S-2.0  (this whole folder; the licence is in LICENSE.txt, the notices in NOTICE.txt)
// Asimov 1, an open source humanoid robot by Menlo Research (https://github.com/asimovinc/asimov-1), standing, walking
// and coming apart. Its parts come from the maker's own files by way of assets/robot-on-the-ward/asimov-1.{json,bin}.
// What is ours: the colours, the green light, the glass, the screws in the maker's holes, the boards' blocks, the cells
// in the battery, the camera, the speaker, the inside of the waist motor and the tray. The page says so too.
// The look, the materials and the shape kit are cutaway's (MIT, Copyright (c) 2026 Nyxera0x, Copyright (c) 2026
// whaleyxbt, https://github.com/Nyxera0x/cutaway); the lens eye is adapted from its tarantula-shared/spider.js.
// Axes inside the robot are the maker's: x forward, y to its left, z up, metres. Outside: x right, y up, z to the viewer.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PAL, makeMaterials, ring, rbox, cylX, cylZ, gearGeo, tube, coil, put } from '../../cutaway-robots/vendor/tarantula-shared/parts.js';
import { ORANGE_TO } from '../../cutaway-robots/vendor/green/look.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2;
const THIGH = 0.24764, SHIN = 0.294662, ANKLE = 0.0455, STAND = 0.618, HIPX = -0.052, STRIDE = 0.24;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;

/** One mesh per material for everything in g that does not move on its own. */
function bake(g) {
  const by = new Map(), gone = [];
  const walk = (o, m) => { for (const c of o.children) { if (c.userData.own || c.isInstancedMesh) continue; c.updateMatrix(); const w = m.clone().multiply(c.matrix); if (c.isMesh) { const q = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone(); for (const n of Object.keys(q.attributes)) if (n !== 'position' && n !== 'normal') q.deleteAttribute(n); q.applyMatrix4(w); if (!by.has(c.material)) by.set(c.material, []); by.get(c.material).push(q); gone.push(c); } else walk(c, w); } };
  walk(g, new THREE.Matrix4()); for (const c of gone) { c.parent.remove(c); c.geometry.dispose(); }
  for (const [mat, list] of by) { const m = put(g, mergeGeometries(list), mat); if (mat.userData.clear) m.castShadow = false; }
}
const cylY = (r, h, seg = 32) => new THREE.CylinderGeometry(r, r, h, seg), ringY = (...a) => ring(...a).rotateZ(Math.PI / 2), ringUp = (...a) => ring(...a).rotateY(-Math.PI / 2);
// a small screw along +y: a head with a slot, and the thread that shows once it is out
const SCREW = mergeGeometries([new THREE.CylinderGeometry(0.0036, 0.0042, 0.003, 10).translate(0, 0.0012, 0), new THREE.CylinderGeometry(0.0018, 0.0015, 0.015, 7).translate(0, -0.0078, 0), new THREE.BoxGeometry(0.0058, 0.0008, 0.0012).translate(0, 0.0029, 0)].map((g) => { g.deleteAttribute('uv'); return g.toNonIndexed(); }));


// ---------------------------------------------------------------- what each of the maker's parts is
// name in asimov-1.json: [our part, material, where it goes when the part opens (robot axes, metres), when it starts, turns]
const ROLE = {
  'waist_yaw/4484': ['shell', 'shell', [0.3, 0, 0], 0.15], 'waist_yaw/95048': ['shell', 'shell', [-0.26, 0, 0], 0.15], 'waist_yaw/186886': ['shell', 'graphite', [0.14, 0, -0.02], 0.3], 'waist_yaw/175104': null,
  'waist_yaw/186672': null, 'waist_yaw/110518': ['battery', 'glass', [0, 0, -0.02], 0.3], 'waist_yaw/103664': ['computer', 'graphite', [0, 0, 0]],
  'waist_yaw/109188': ['waist', 'shell', [0, 0, 0.17], 0.1], 'pelvis/180870': ['waist', 'graphite', [0, 0, 0.12], 0.1], 'pelvis/169146': ['waist', 'steel', [0, 0, 0.085], 0.15, 3], 'pelvis/168360': ['waist', 'motor', [0, 0, 0]], 'pelvis/171506': ['waist', 'gunmetal', [0, 0, 0.1], 0.2], 'pelvis/171646': ['waist', 'warn', [0, 0, 0]], 'pelvis/163386': ['waist', 'warn', [0, 0, 0]],
  'waist_yaw/186302': ['head', 'motor', [0, 0, 0]], 'waist_yaw/172168': ['head', 'shell', [0, 0, 0.045], 0.1], 'neck_yaw/6524': ['head', 'motor', [0, 0, 0]], 'neck_yaw/3640': ['head', 'steel', [-0.05, 0, 0], 0.1], 'neck_yaw/0': ['head', 'steel', [0.05, 0, 0], 0.1],
  'neck_pitch/7670': ['head', 'shell', [0.15, 0, -0.02], 0.2], 'neck_pitch/29118': ['head', 'shell', [0, 0, 0.17], 0.2], 'neck_pitch/2070': ['head', 'black', [0, -0.12, 0], 0.15], 'neck_pitch/43248': ['head', 'black', [0, 0.12, 0], 0.15], 'neck_pitch/0': ['head', 'graphite', [0, 0, 0]],
  'waist_yaw/3540': ['shoulders', 'motor', [0, 0, 0]], 'waist_yaw/193750': ['shoulders', 'motor', [0, 0, 0]], 'waist_yaw/0': ['shoulders', 'graphite', [0, 0.05, 0], 0.1], 'waist_yaw/188350': ['shoulders', 'graphite', [0, -0.05, 0], 0.1], 'waist_yaw/173922': ['shoulders', 'lit', [0, 0.025, 0], 0.1, 3], 'waist_yaw/185120': ['shoulders', 'lit', [0, -0.025, 0], 0.1, -3],
  'shoulder_pitch/2426': ['shoulders', 'graphite', [0, -0.02, 0]], 'shoulder_pitch/0': ['shoulders', 'steel', [-0.06, 0, 0], 0.2], 'shoulder_pitch/836': ['shoulders', 'steel', [0.06, 0, 0], 0.2],
  'shoulder_roll/1810': ['shoulders', 'shell', [-0.1, 0.03, 0], 0.25], 'shoulder_roll/11126': ['shoulders', 'shell', [0.1, 0.03, 0], 0.25], 'shoulder_roll/17000': ['shoulders', 'motor', [0, 0, 0.0]], 'shoulder_roll/1046': ['shoulders', 'motor', [0, 0, -0.03], 0.3], 'shoulder_roll/0': ['shoulders', 'lit', [0, 0, -0.06], 0.3, 4],
  'shoulder_yaw/6318': ['arms', 'shell', [0, 0, 0]], 'shoulder_yaw/13850': ['arms', 'motor', [0.12, 0, 0], 0.25], 'shoulder_yaw/0': ['arms', 'steel', [0, 0.06, 0], 0.15], 'shoulder_yaw/1328': ['arms', 'steel', [0, -0.06, 0], 0.15], 'shoulder_yaw/3354': ['arms', 'gunmetal', [0, 0, 0.05], 0.15, 3],
  'elbow/4420': ['arms', 'shell', [0, 0, 0]], 'elbow/7442': ['arms', 'motor', [0.09, 0, 0], 0.3], 'elbow/2770': ['arms', 'lit', [0.05, 0, 0], 0.2], 'elbow/0': ['arms', 'steel', [0, -0.05, 0], 0.15], 'elbow/1638': ['arms', 'steel', [0, 0.05, 0], 0.15],
  'wrist_yaw/3432': ['wrists', 'shell', [0, -0.07, 0], 0.15], 'wrist_yaw/8744': ['wrists', 'shell', [0, 0.07, 0], 0.15], 'wrist_yaw/17278': ['wrists', 'motor', [0, 0, 0]], 'wrist_yaw/0': ['wrists', 'steel', [0.02, 0, -0.08], 0.2], 'wrist_yaw/13946': ['wrists', 'lit', [0.02, 0, 0.08], 0.2],
  'pelvis/0': ['hips', 'shell', [-0.24, 0, 0], 0.15], 'pelvis/179364': ['hips', 'black', [0.17, 0, 0], 0.1], 'pelvis/180370': ['hips', 'lit', [0.13, 0, 0], 0.1], 'pelvis/141848': ['hips', 'motor', [0, 0.02, 0]], 'pelvis/155104': ['hips', 'motor', [0, -0.02, 0]], 'pelvis/142634': ['hips', 'steel', [0, 0.06, 0], 0.15, 3], 'pelvis/155890': ['hips', 'steel', [0, -0.06, 0], 0.15, 3], 'pelvis/176642': ['hips', 'graphite', [0, 0.09, 0], 0.2], 'pelvis/134178': ['hips', 'graphite', [0, -0.09, 0], 0.2], 'pelvis/144994': ['hips', 'gunmetal', [0, 0, 0]], 'pelvis/158250': ['hips', 'gunmetal', [0, 0, 0]],
  'hip_pitch/0': ['hips', 'motor', [0, 0, 0]], 'hip_pitch/1234': ['hips', 'graphite', [0, -0.03, 0], 0.2], 'hip_pitch/10252': ['hips', 'shell', [0, 0.09, 0], 0.2], 'hip_pitch/19156': ['hips', 'shell', [-0.09, 0, 0], 0.2], 'hip_roll/0': ['hips', 'steel', [0.05, 0, -0.04], 0.2],
  'hip_yaw/21968': ['legs', 'graphite', [0, 0, 0]], 'hip_yaw/0': ['legs', 'glass', [0.14, 0, 0], 0.1], 'hip_yaw/21204': ['legs', 'motor', [0, 0, 0.1], 0.25], 'hip_yaw/36620': ['legs', 'motor', [-0.12, 0, 0], 0.3], 'hip_yaw/33552': ['legs', 'steel', [0, 0.06, 0], 0.2], 'hip_yaw/35452': ['legs', 'steel', [0, -0.06, 0], 0.2], 'hip_yaw/36976': ['legs', 'steel', [0.05, 0, 0], 0.2],
  'knee/8450': ['legs', 'shell', [0, 0, 0]], 'knee/1724': ['legs', 'shell', [-0.13, 0, 0], 0.1], 'knee/0': ['legs', 'motor', [-0.09, 0, 0], 0.35], 'knee/22614': ['legs', 'motor', [-0.09, 0, 0], 0.35], 'knee/372': ['legs', 'steel', [0, -0.06, 0], 0.2], 'knee/6426': ['legs', 'steel', [0, 0.06, 0], 0.2], 'knee/22986': ['legs', 'steel', [0.07, 0, 0], 0.2, 0], 'knee/25678': ['legs', 'steel', [0.07, 0, 0], 0.2, 0], 'knee/24238': ['legs', 'graphite', [0, 0, 0]],
  'ankle_pitch/0': ['feet', 'gunmetal', [0, 0, 0.06], 0.15], 'ankle_roll/29388': ['feet', 'shell', [0, 0, 0.02], 0.1], 'ankle_roll/35718': ['feet', 'lit', [0, 0, -0.03], 0.1], 'ankle_roll/79186': ['feet', 'rubber', [0, 0, -0.07], 0.1],
  'ankle_roll/48586': ['feet', 'steel', [0.0, 0, 0.075], 0.25], 'ankle_roll/66442': ['feet', 'steel', [0, 0, 0.075], 0.25], 'ankle_roll/0': ['feet', 'steel', [0.03, 0.03, 0.075], 0.25], 'ankle_roll/22928': ['feet', 'steel', [0.03, -0.03, 0.075], 0.25], 'ankle_roll/79058': ['feet', 'steel', [0.03, 0, 0.11], 0.25],
};
const HOME = { pelvis: 'hips', knee: 'legs', ankle_roll: 'feet', hip_yaw: 'legs', wrist_yaw: 'wrists' };
// where each of our parts goes, in the viewer's axes (right, up, towards the viewer); limbs mirror the first number
const OUT = { head: [0, 0.34, 0], camera: [0, 0.3, 0.46], shell: [0, 0.14, 0], computer: [0.38, 0.32, 0.1], battery: [-0.36, 0, 0.36], waist: [0, 0.02, 0.42], shoulders: [0.27, 0.15, 0], arms: [0.41, 0.06, 0], wrists: [0.46, -0.05, 0], hips: [0, -0.02, 0], legs: [0.2, -0.06, 0], feet: [0.24, -0.17, 0] };

/** data: asimov-1.json, bin: asimov-1.bin as an ArrayBuffer */
export function buildRobot(data, bin) {
  PAL.orange = ORANGE_TO;
  const M = makeMaterials(), std = (o) => new THREE.MeshStandardMaterial(o);
  Object.assign(M, { lit: std({ color: '#17b865', emissive: '#10c468', emissiveIntensity: 0.75, roughness: 0.32 }), warn: std({ color: '#f2c61f', roughness: 0.4 }), motor: std({ color: '#1a1c20', roughness: 0.42, metalness: 0.45 }), copper: std({ color: '#c67a3c', roughness: 0.35, metalness: 0.85 }), germ: std({ color: '#f0785a', roughness: 0.55, emissive: '#7a2410', emissiveIntensity: 0.35 }) });
  M.amber.emissive.set('#3dffa0'); M.amber.emissiveIntensity = 2.2; M.glass.userData.clear = M.lensGlass.userData.clear = true; M.steel.roughness = 0.32; M.steel.color.set('#aeb4ba');
  const root = new THREE.Group(), P = {}, all = []; let now = null;
  const node = (par, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); par.add(g); return g; }, joint = (...a) => { const g = node(...a); g.userData.own = true; all.push(g); return g; };
  const lift = joint(root), inner = joint(lift); inner.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0, 1), V(1, 0, 0), V(0, 1, 0)));

  // ---- the maker's joints, the left limbs' ones used again for the right
  const L = { pelvis: [joint(inner)] }, rest = {}, q0 = (r, s) => new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0] * s, r[1], r[2] * s, 'ZYX'));
  for (const j of data.joints) { L[j.link] = (j.side ? [1, -1] : [1]).map((s, i) => { const p = L[j.parent], g = joint(p[p.length > 1 ? i : 0], j.at[0], j.at[1] * s, j.at[2]); g.quaternion.copy(q0(j.rpy, s)); return g; }); rest[j.link] = (j.side ? [1, -1] : [1]).map((s) => q0(j.rpy, s)); }

  /** the group of one of our parts in one link; on the right it is a mirror image */
  const seat = new Map(), at = (id, link, i, half = null) => { // half: a part in the middle link that belongs to one side
    const k = id + link + i + half; if (seat.has(k)) return seat.get(k); const two = L[link].length > 1, s = i ? -1 : 1, g = joint(L[link][i]); P[id] ??= { groups: [], pieces: [], screws: [] }; const o = OUT[id]; P[id].groups.push({ g, out: V(two ? o[0] * s : half != null ? (half ? -o[0] : o[0]) : ['computer', 'battery'].includes(id) ? o[0] : 0, o[1], o[2]), side: two ? i : half });
    const c = joint(g); if (s < 0) c.scale.y = -1; seat.set(k, c); return c;
  };
  const piece = (par, out, { a = 0.2, b = 1, axis = null, turn = 0, at: h = [0, 0, 0] } = {}) => { const g = joint(par, ...h); P[now].pieces.push({ g, home: g.position.clone(), out: V(...out), a, b, axis: axis && V(...axis), turn }); return g; };
  const screws = (par, list) => { const im = new THREE.InstancedMesh(SCREW, M.black, list.length); im.castShadow = true; par.add(im); P[now].screws.push({ im, list, k: -1 }); };
  const geo = (p) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Int16Array(bin, p.o[0], p.v * 3), 3, true)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(bin, p.o[1], p.v * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(p.v < 65536 ? new Uint16Array(bin, p.o[2], p.i) : new Uint32Array(bin, p.o[2], p.i), 1)); return g; };

  const mid = {}; for (const p of data.parts) { const l = p.n.split('/')[0]; (mid[l] ??= new THREE.Box3()).expandByPoint(V(...p.c)); }
  for (const p of data.parts) {
    const [link] = p.n.split('/'), r = p.n in ROLE ? ROLE[p.n] : [HOME[link], 'steel', [0, 0, 0]]; if (!r || !r[0]) continue; const g3 = geo(p), [id, mat, out, a = 0.2, turn = 0] = r, ax = p.d.indexOf(Math.min(...p.d)), axis = [0, 1, 2].map((k) => (k === ax ? 1 : 0));
    L[link].forEach((_, i) => {
      now = id; const par = at(id, link, i, id === 'shoulders' && link === 'waist_yaw' ? +(p.c[1] < 0) : null), g = piece(par, out, { a, axis: turn ? axis : null, turn, at: turn ? p.c : [0, 0, 0] }), m = put(g, g3, M[mat], ...(turn ? [0, 0, 0] : p.c)); m.scale.setScalar(p.s); m.userData.own = true; if (M[mat].userData.clear) m.castShadow = false;
      if (mat === 'motor') { const s = [...p.d].sort((x, y) => x - y), odd = Math.abs(s[2] - s[1]) > Math.abs(s[1] - s[0]) ? p.d.indexOf(s[2]) : p.d.indexOf(s[0]), R = (p.d.reduce((x, y) => x + y, 0) - p.d[odd]) / 4000, H = p.d[odd] / 1000, n = node(g, ...p.c); if (odd === 1) n.rotation.z = Math.PI / 2; if (odd === 2) n.rotation.y = -Math.PI / 2; for (const e of [-0.3, 0.26]) put(n, ring(H * e, H * e + 0.0045, R - 0.002, R + 0.0009, 0.0006), M.lit); for (let k = 0; k < 10; k++) { const f = node(n); f.rotation.x = (k / 10) * TAU; put(f, rbox(H * 0.42, 0.0022, 0.004, 0.0008), M.graphite, -H * 0.0, R - 0.0002, 0); } }
      if (p.h && !turn) screws(g, p.h.map((h) => { const A = V(h[0], h[1], h[2]).divideScalar(1000), B = V(h[3], h[4], h[5]).divideScalar(1000), c = mid[link].getCenter(V(0, 0, 0)), far = A.distanceTo(c) > B.distanceTo(c), hd = far ? A : B, n = hd.clone().sub(far ? B : A).normalize(); return [hd.clone().addScaledVector(n, 0.0004), n]; }));
    });
  }

  // ================================================================ what the maker's 3D files leave out, drawn by us
  // the camera: a lens eye behind the hole low on the face, where the maker's head has one 12 mm wide, x forward
  now = 'camera'; {
    const cam = at('camera', 'neck_pitch', 0), eye = node(cam, 0.0875, 0, -0.003), R0 = 0.0245, f = R0 / 0.2; let i = 0; eye.scale.setScalar(0.27); const lay = (off, o = {}) => piece(eye, [off * 0.16, 0, 0], { a: 0.1 + 0.03 * (i % 9), axis: [1, 0, 0], turn: i++ % 2 ? 4 : -3.4, ...o }), rg = (off, x0, x1, r0, r1, m, rd = 0.0006) => { const g = lay(off); put(g, ring(x0 * f, x1 * f, r0 * R0, r1 * R0, rd), m); return g; };
    const pl = piece(cam, [-0.012, 0, 0], { a: 0.1, at: [0.076, 0, -0.003] }); put(pl, rbox(0.0016, 0.03, 0.03, 0.0006), M.pcb); put(pl, rbox(0.004, 0.013, 0.013, 0.0008), M.black, 0.003, 0, 0); put(pl, rbox(0.004, 0.012, 0.005, 0.0006), M.white ?? M.shell, -0.0026, 0, -0.011); screws(pl, [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([y, z]) => [V(0.001, 0.0125 * y, 0.0125 * z), V(1, 0, 0)]));
    rg(0.1, -0.09, 0.074, 0.84, 1.0, M.black, 0.001); rg(0.24, 0.05, 0.09, 0.9, 1.12, M.lit, 0.0009); rg(0.36, 0.03, 0.062, 0.72, 0.88, M.graphite); rg(0.44, 0.036, 0.054, 0.56, 0.74, M.gunmetal); rg(0.1, -0.02, 0.03, 0, 0.9, M.black);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, b = piece(eye, [0.09, Math.cos(a) * 0.008, Math.sin(a) * 0.008], { a: 0.4, axis: [1, 0, 0], turn: 1.1 }), m = put(b, rbox(0.0009, R0 * 0.46, R0 * 0.26, 0.0003), k % 2 ? M.black : M.graphite, 0.046 * f, Math.cos(a) * R0 * 0.42, Math.sin(a) * R0 * 0.42); m.rotation.x = a + 0.6; }
    const inn = lay(0.74), q = put(inn, new THREE.SphereGeometry(R0 * 0.36, 28, 14, 0, TAU, 0, 1.2), M.lens, 0.002, 0, 0); q.rotation.z = -Math.PI / 2; put(inn, cylX(R0 * 0.1, R0 * 0.1, 0.0014, 18), M.amber, 0.002 + R0 * 0.36, 0, 0);
    const d = put(lay(1.0), new THREE.SphereGeometry(R0, 48, 20, 0, TAU, 0, 1.0), M.lensGlass, 0.07 * f - R0 * Math.cos(1.0) + 0.001, 0, 0); d.rotation.z = -Math.PI / 2;
  }
  // the speaker sits in the opening at the front of the chest
  now = 'shell'; {
    const c = at('shell', 'waist_yaw', 0), o = [0.047, 0, 0.2325], fr = piece(c, [0.42, 0, 0], { a: 0.2, at: o }), co = piece(c, [0.47, 0, 0], { a: 0.3, at: o }), mg = piece(c, [0.37, 0, 0], { a: 0.15, at: o }), cone = new THREE.LatheGeometry([[0.0065, -0.009], [0.012, -0.0058], [0.0185, -0.0008], [0.0195, 0]].map(([r, y]) => new THREE.Vector2(r, y)), 48).rotateZ(-Math.PI / 2), paper = M.graphite.clone(); paper.side = THREE.DoubleSide; for (const g of [fr, co, mg]) g.scale.setScalar(0.74);
    put(fr, ring(-0.003, 0.0012, 0.0212, 0.0262, 0.0008), M.black); put(fr, ring(-0.001, 0.0018, 0.0262, 0.0276, 0.0005), M.lit); put(fr, ring(-0.012, -0.003, 0.0185, 0.0225, 0.0006), M.gunmetal);
    put(co, cone, paper); put(co, ring(-0.0012, 0.0022, 0.0188, 0.0222, 0.0012), M.rubber); const d = put(co, new THREE.SphereGeometry(0.0085, 28, 12, 0, TAU, 0, 1.1), M.black, -0.0125, 0, 0); d.rotation.z = -Math.PI / 2;
    put(mg, cylX(0.0155, 0.0155, 0.009, 36), M.steel, -0.018, 0, 0); put(mg, cylX(0.012, 0.012, 0.004, 30), M.black, -0.0245, 0, 0);
  }
  // boards: outlines and the places of the bigger parts are read from the maker's board files, the blocks are ours
  const board = (g, b, z, hgt = 0.005) => { put(g, rbox(b.h / 1000, b.w / 1000, 0.0016, 0.0005), M.pcb, 0, 0, z); b.f.forEach(([x, y, w, h], i) => put(g, rbox(h / 1000, w / 1000, w * h > 150 ? hgt * 1.7 : hgt, 0.0004), w * h > 700 ? M.black : i % 4 === 1 ? M.steel : i % 5 === 2 ? M.warn : i % 3 ? M.black : M.graphite, y / 1000, -x / 1000, z + 0.0008 + (w * h > 150 ? hgt * 0.85 : hgt / 2))); };
  now = 'computer'; {
    const c = at('computer', 'waist_yaw', 0), o = [-0.002, 0, 0.2155], base = piece(c, [0, 0, 0.05], { a: 0.1, at: o }), cm = piece(c, [0, 0, 0.09], { a: 0.2, at: o }), top = piece(c, [0, 0, 0.14], { a: 0.3, at: o }), b = data.boards;
    board(base, b.mcb, 0.006); for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) put(base, cylZ(0.0026, 0.0026, 0.006, 10), M.steel, 0.042 * x, 0.046 * y, 0.002);
    put(cm, rbox(0.055, 0.04, 0.0014, 0.0004), M.pcb, -0.004, 0, 0.0135); put(cm, rbox(0.017, 0.017, 0.002, 0.0004), M.steel, 0.002, 0.002, 0.0152); put(cm, rbox(0.012, 0.012, 0.0016, 0.0003), M.black, -0.017, -0.006, 0.015); put(cm, rbox(0.012, 0.01, 0.0016, 0.0003), M.black, -0.018, 0.009, 0.015);
    board(top, b.pdb, 0.024, 0.007); for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) put(top, cylZ(0.0026, 0.0026, 0.016, 10), M.steel, 0.038 * x, 0.038 * y, 0.015);
  }
  now = 'head'; {
    const c = at('head', 'neck_pitch', 0), o = [0.012, 0, 0.056], pi = piece(c, [0, 0, 0.035], { a: 0.2, at: o }), hat = piece(c, [0, 0, 0.08], { a: 0.3, at: o });
    put(pi, rbox(0.056, 0.085, 0.0016, 0.0005), M.pcb, 0, 0, 0.004); for (const [x, y, w, h, z, m] of [[0.0, -0.01, 0.017, 0.017, 0.003, 'steel'], [0.0, 0.012, 0.012, 0.014, 0.002, 'black'], [0.018, 0.036, 0.016, 0.018, 0.013, 'steel'], [0, 0.036, 0.015, 0.018, 0.013, 'steel'], [-0.018, 0.034, 0.016, 0.02, 0.013, 'steel'], [-0.0245, -0.01, 0.005, 0.05, 0.008, 'black']]) put(pi, rbox(w, h, z, 0.0005), M[m], x, y, 0.0048 + z / 2); put(pi, rbox(0.05, 0.004, 0.0012, 0.0004), M.lit, 0, -0.038, 0.0052);
    board(hat, data.boards.hat, 0.021, 0.004);
    for (const s of [-1, 1]) { const m = piece(c, [0, 0.15 * s, 0], { a: 0.1, axis: [0, 1, 0], turn: 4 * s, at: [0.028, 0.0615 * s, 0.072] }); put(m, cylY(0.0125, 0.004, 24), M.black); put(m, ringY(-0.0022, 0.0026, 0.0126, 0.0152, 0.0008), M.lit); put(m, cylY(0.0045, 0.006, 16), M.steel); }
  }
  // the battery's 39 cells, 13 in a row by 3, sized 18 by 65 mm as its data sheet says
  now = 'battery'; {
    const c = at('battery', 'waist_yaw', 0); for (let r = 0; r < 5; r++) { const row = piece(c, [(r - 2) * 0.035, 0, 0.0 + (r % 2) * 0.03], { a: 0.4 }); for (let k = 0; k < 8 - (r === 4 ? 1 : 0); k++) { const x = 0.0046 + (r - 2) * 0.0192, y = (k - 3.5 + (r === 4 ? 0.5 : 0)) * 0.0186; put(row, cylZ(0.009, 0.009, 0.062, 18), M.black, x, y, 0.146); put(row, cylZ(0.0093, 0.0093, 0.016, 18), M.lit, x, y, 0.158); put(row, cylZ(0.0042, 0.0042, 0.066, 10), M.steel, x, y, 0.146); } }
    const w = piece(c, [0, 0, 0.07], { a: 0.25 }); for (let k = 0; k < 4; k++) put(w, rbox(0.088, 0.012, 0.0012, 0.0004), M.steel, 0.0046, (k - 1.5) * 0.037, 0.1805); put(w, rbox(0.03, 0.05, 0.006, 0.001), M.pcb, 0.0046, 0, 0.186); put(w, tube([[0.02, 0.02, 0.188], [0.03, 0.04, 0.2], [0.02, 0.06, 0.203]], 0.0028, 20, 8), M.warn); put(w, tube([[0.012, 0.02, 0.188], [0.018, 0.045, 0.2], [0.008, 0.06, 0.203]], 0.0028, 20, 8), M.black);
  }
  // inside the waist motor: a ring of coils, then planet gears
  const gears = []; now = 'waist'; {
    const c = at('waist', 'pelvis', 0), o = [-0.052, 0, 0], st = piece(c, [0, 0, 0.13], { a: 0.25, at: [o[0], 0, 0.028], axis: [0, 0, 1], turn: 2 }), pg = piece(c, [0, 0, 0.19], { a: 0.35, at: [o[0], 0, 0.056] });
    put(st, ringUp(-0.009, 0.009, 0.034, 0.038, 0.001), M.graphite); for (let k = 0; k < 12; k++) { const n = node(st); n.rotation.z = (k / 12) * TAU; const q = put(n, coil(0.0052, 0.0011, 6, 0.012, 80), M.copper, 0.0195, 0, 0); put(n, cylX(0.0042, 0.0042, 0.016, 10), M.graphite, 0.026, 0, 0); q.castShadow = false; }
    put(pg, ringUp(-0.005, 0.005, 0.031, 0.036, 0.0008), M.gunmetal); for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU, t = joint(pg, Math.cos(a) * 0.0195, Math.sin(a) * 0.0195, 0); put(t, gearGeo(16, 0.0115, 0.0098, 0.008, 0.003, 4), M.steel); put(t, ringUp(0.004, 0.0052, 0.003, 0.006, 0.0004), M.lit); gears.push([t, -1.6]); } const sun = joint(pg); put(sun, gearGeo(11, 0.0088, 0.0072, 0.011, 0.002), M.lit); gears.push([sun, 2.4]);
  }
  // our own tray, clipped to the two bare wrists; the robot has no hands
  const tray = joint(L.waist_yaw[0], 0.0, 0, 0.0); { const z = 0.0365; put(tray, rbox(0.2, 0.236, 0.006, 0.0028), M.shell, 0.262, 0, z); for (const [w, d, x, y] of [[0.2, 0.006, 0.262, 0.118], [0.2, 0.006, 0.262, -0.118], [0.006, 0.236, 0.162, 0], [0.006, 0.236, 0.362, 0]]) put(tray, rbox(w, d, 0.018, 0.0026), M.graphite, x, y, z + 0.008); put(tray, rbox(0.004, 0.2, 0.004, 0.001), M.lit, 0.3655, 0, z + 0.008);
    for (const s of [-1, 1]) { put(tray, ring(0.188, 0.212, 0.0385, 0.0455, 0.002), M.graphite, 0, 0.1625 * s, 0.031); put(tray, ring(0.197, 0.203, 0.0445, 0.0468, 0.001), M.lit, 0, 0.1625 * s, 0.031); } }

  for (const g of all) bake(g);

  // ================================================================ the pose
  const S = { dist: 0, go: 0, grip: 0, tray: 0, point: 0, yaw: 0, nod: 0, lean: 0, limp: 0, apart: 0, tick: 0 }, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), qa = new THREE.Quaternion();
  const turn = (link, i, list) => { const g = L[link][i]; g.quaternion.copy(rest[link][i]); for (const [ax, a] of list) g.quaternion.multiply(qa.setFromAxisAngle(ax, a)); };
  /** S.dist metres walked · S.go 0 to 1 how much it is walking · S.grip arms held level, with the tray if S.tray · S.point right arm out */
  function pose() {
    const lp = S.limp;    const go = S.go, ph = S.dist / (STRIDE / 0.6), w = go, bob = 0.006 * w * Math.cos(ph * Math.PI * 4), sway = 0.01 * w * Math.sin(ph * TAU), H = mix(STAND - 0.012 * w + bob, 0.5, lp);
    inner.position.set(sway, H + 0.27 * S.apart, -HIPX);
    turn('waist_yaw', 0, [[Z, 0.05 * w * Math.sin(ph * TAU)], [Y, S.lean + 0.03 * w + 0.25 * lp]]); turn('neck_yaw', 0, [[Z, S.yaw]]); turn('neck_pitch', 0, [[Y, clamp(S.nod - S.lean - 0.03 * w, -0.32, 0.39)]]);
    for (const i of [0, 1]) {
      const s = i ? -1 : 1, p = (((ph + i * 0.5) % 1) + 1) % 1, st = p < 0.6, q = (p - 0.6) / 0.4, x = (st ? STRIDE / 2 - (STRIDE * p) / 0.6 : -STRIDE / 2 + STRIDE * smooth(q)) * go + 0.004, up = st ? 0 : 0.032 * Math.sin(Math.PI * q) * go;
      const dz = H - 0.044 - ANKLE - up, d = clamp(Math.hypot(x, dz), 0.2, THIGH + SHIN - 0.0006), al = Math.acos(clamp((THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d), -1, 1)), be = Math.PI - Math.acos(clamp((THIGH * THIGH + SHIN * SHIN - d * d) / (2 * THIGH * SHIN), -1, 1)), hp = -Math.atan2(x, dz) - al;
      turn('hip_pitch', i, [[Y, hp]]); turn('hip_roll', i, []); turn('hip_yaw', i, []); turn('knee', i, [[Y, be]]); turn('ankle_pitch', i, [[Y, -(hp + be) + (st ? 0 : 0.16 * Math.sin(Math.PI * q) * go * (q < 0.5 ? 1 : -0.5))]]); turn('ankle_roll', i, []);
      const g = smooth(S.grip), pt = i ? smooth(S.point) : 0, sw = 0.26 * w * Math.sin(ph * TAU + (i ? 0 : Math.PI));
      turn('shoulder_pitch', i, [[Y, mix(mix(0.06 + sw, -0.2, g), -1.15, pt)]]); turn('shoulder_roll', i, [[X, s * mix(mix(0.1, 0, g), 0.45, pt)]]); turn('shoulder_yaw', i, []); turn('elbow', i, [[Y, -mix(mix(0.32 - 0.2 * Math.max(0, sw), 1.283, g), 0.35, pt)]]); turn('wrist_yaw', i, []);
    }
    tray.visible = S.tray > 0.5 && S.grip > 0.5;
    for (const [g, d] of gears) g.rotation.z = S.tick * d;
  }
  const eye = node(L.neck_pitch[0], 0.1, 0, -0.003); eye.userData.own = true; // where the camera looks out, along x
  const holdAt = () => V(0, STAND + 0.074755 + 0.041, 0.262); // the middle of the tray, in the robot's own space
  for (const p in P) for (const { g } of P[p].groups) g.traverse((o) => { if (o.isMesh) o.userData.part = p; });
  // open the parts: o[part] 0 to 1, `reach` how far the pieces go of their own way. `out` is given in the robot's own axes, so undo the joint's turn first
  const inv = new THREE.Quaternion(), rq = new THREE.Quaternion(), sm = new THREE.Matrix4(), sq = new THREE.Quaternion(), sq2 = new THREE.Quaternion(), UP = V(0, 1, 0), one = V(1, 1, 1), sp = V(0, 0, 0);
  function open(o, reach = 1) {
    root.getWorldQuaternion(rq);
    for (const p in P) {
      const x = o[p] || 0, q = P[p];
      for (const { g, out } of q.groups) { const k = smooth(x / 0.8); if (k < 0.0001) { g.position.set(0, 0, 0); continue; } g.parent.getWorldQuaternion(inv).invert(); g.position.copy(out).applyQuaternion(rq).applyQuaternion(inv).multiplyScalar(k); }
      for (const c of q.pieces) { const k = smooth((x - c.a) / (c.b - c.a)); c.g.position.copy(c.home).addScaledVector(c.out, k * reach); if (c.axis) c.g.quaternion.setFromAxisAngle(c.axis, c.turn * k); }
      const k = smooth(x / 0.5) * reach; for (const s of q.screws) { if (Math.abs(s.k - k) < 0.0005) continue; s.k = k; s.list.forEach(([at, n], i) => { sq.setFromUnitVectors(UP, n).multiply(sq2.setFromAxisAngle(UP, i * 1.3 - k * 16)); s.im.setMatrixAt(i, sm.compose(sp.copy(at).addScaledVector(n, k * 0.034), sq, one)); }); s.im.instanceMatrix.needsUpdate = true; s.im.boundingBox = s.im.boundingSphere = null; }
    }
  }
  /** plain see-through glass in place of the refracting kind, for the rooms and slow machines */
  const full = new Map([M.glass, M.lensGlass].map((m) => [m, { transmission: m.transmission, color: m.color.clone() }]));
  function cheap(on) { for (const [m, f] of full) { if (m.transparent === on) continue; m.transmission = on ? 0 : f.transmission; m.transparent = on; m.opacity = on ? (m === M.glass ? 0.2 : 0.5) : 1; m.depthWrite = !on; m.color.set(on && m === M.lensGlass ? '#101114' : f.color); m.needsUpdate = true; } }
  const plain = new Map();
  function mark(ids) { for (const [m, mat] of plain) m.material = mat; plain.clear(); for (const p of ids) for (const { g } of P[p].groups) g.traverse((o) => { if (o.isMesh && !plain.has(o) && o.material !== M.black && !o.material.userData.clear) { plain.set(o, o.material); o.material = M.germ; } }); }
  open({});
  return { root, parts: P, S, pose, open, mark, cheap, M, holdAt, eye, order: ['head', 'camera', 'shell', 'computer', 'battery', 'waist', 'shoulders', 'arms', 'wrists', 'hips', 'legs', 'feet'],
    pairs: ['shoulders', 'arms', 'wrists', 'legs', 'feet'], // limbs come in pairs: the camera shows the left one
    needs: { computer: ['shell'], battery: ['shell'] },
    view: { head: [34, 12], camera: [38, 10], shell: [62, 12], computer: [30, 22], battery: [-28, 18], waist: [34, 16], shoulders: [38, 10], arms: [40, 8], wrists: [44, 10], hips: [16, 14], legs: [52, 8], feet: [50, 16] } };
}
