// Builds the web-sized anatomy models used by Body Atlas. Usage: node scripts/build-anatomy.mjs [male|female]
// Source: open-anatomy-3d (CC BY 4.0), adapted from BodyParts3D (c) DBCLS (CC BY 4.0). The female model adds
// organs from the Human Reference Atlas, HuBMAP (CC BY 4.0) and a MakeHuman body (CC0).
// Keeps the structures the tour needs, smooths the coarse organs and decimates the dense ones.
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { dequantize, meshopt } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { BufferGeometry, BufferAttribute } from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { LoopSubdivision } from 'three-subdivide';
import { remesh, implicit } from './remesh.mjs';
import { vitruvian } from './pose.mjs';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
const female = process.argv[2] === 'female';
const src = fileURLToPath(new URL(`node_modules/open-anatomy-3d/models/anatomy-${female ? 'female' : 'male'}.glb`, root));
const out = fileURLToPath(new URL(`../assets/body-atlas/anatomy${female ? '-female' : ''}.glb`, root));

await MeshoptDecoder.ready; await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

// name -> target triangles (0 = keep as is), or { sub } = Loop subdivision steps
const bones = ['skull', 'mandible', 'teeth', 'spine_cervical', 'spine_thoracic', 'spine_lumbar', 'sternum', 'pelvis',
  'ribs_l', 'ribs_r', 'clavicle_l', 'clavicle_r', 'scapula_l', 'scapula_r', 'humerus_l', 'humerus_r', 'forearm_l', 'forearm_r',
  'hand_l', 'hand_r', 'femur_l', 'femur_r', 'patella_l', 'patella_r', 'lower_leg_l', 'lower_leg_r', 'foot_l', 'foot_r'];
const vessels = ['aorta', 'carotid_l', 'carotid_r', 'vena_cava_inferior', 'vena_cava_superior', 'pulmonary_vessels',
  'arteries_thorax', 'arteries_abdomen', 'arteries_pelvis', 'arteries_head', 'arteries_arm_l', 'arteries_arm_r', 'arteries_leg_l', 'arteries_leg_r',
  'veins_thorax', 'veins_abdomen', 'veins_pelvis', 'veins_arm_l', 'veins_arm_r', 'veins_leg_l', 'veins_leg_r'];
const organs = {
  brain: 16000, cerebellum: 3000, brainstem: 2500, heart: 0, coronary_arteries: 0, 
  liver: { voxel: .0018, close: .006, blur: 3, tris: 14000 }, gallbladder: { voxel: .0009, blur: 2, tris: 2500 },
  lung_l: 0, lung_r: 7000, stomach: { voxel: .0018, blur: 3, tris: 8000 }, pancreas: { voxel: .0011, close: .002, blur: 2, tris: 9000 }, spleen: { voxel: .0013, blur: 3, tris: 8000 }, small_intestine: { sub: 1 }, colon: { sub: 1 },
  
  kidney_l: { voxel: .0011, blur: 3, tris: 8000 }, kidney_r: { voxel: .0011, blur: 3, tris: 8000 }, adrenal_l: { voxel: .0007, blur: 2, tris: 2500 }, adrenal_r: { voxel: .0007, blur: 2, tris: 2500 }, ureter_l: { sub: 1 }, ureter_r: { sub: 1 },
  bladder: { voxel: .0011, blur: 3, tris: 6000 }, thymus: { sub: 1 }, trachea: { sub: 1 }, bronchi: { sub: 1 }, esophagus: { sub: 1 }, larynx: 3500,
};
if (female) Object.assign(organs, { uterus: 6000, ovary_l: { sub: 1 }, ovary_r: { sub: 1 }, fallopian_tubes: 5000 });
const plan = { skin: 22000, ...organs };
const long = new Set(['femur_l', 'femur_r', 'humerus_l', 'humerus_r', 'forearm_l', 'forearm_r', 'lower_leg_l', 'lower_leg_r', 'clavicle_l', 'clavicle_r', 'patella_l', 'patella_r']);
for (const b of bones) plan[b] = long.has(b) ? { sub: 1 } : 0.4;
for (const v of vessels) plan[v] = 0.45;

// Parts of the skin that are relaxed so the body outline stays neutral.
const REGIONS = female ? [{ x: .05, y0: .72, y1: .84, z: -.03 }] : [{ x: .062, y0: .70, y1: .90, z: -.02 }];

const input = await io.read(src);
await input.transform(dequantize());
const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('body');
let total = 0; const made = {};
for (const node of input.getRoot().listNodes()) {
  const name = node.getName(); const p = plan[name];
  if (p === undefined || !node.getMesh()) continue;
  const prim = node.getMesh().listPrimitives()[0];
  const m = node.getWorldMatrix(); const posIn = prim.getAttribute('POSITION').getArray();
  const pos = new Float32Array(posIn.length);
  for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++)
    pos[i + k] = m[k] * posIn[i] + m[4 + k] * posIn[i + 1] + m[8 + k] * posIn[i + 2] + m[12 + k];
  let g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setIndex(new BufferAttribute(new Uint32Array(prim.getIndices().getArray()), 1));
  g = mergeVertices(g, 1e-5);
  if (name === 'bladder') g = keep(g, (y) => y > bladderNeck(g)); // drop the urethra
  if (name === 'skin') REGIONS.forEach((R) => relax(g, R));
  if (p.voxel) g = simplify(remesh(g, p), p.tris);
  else if (typeof p === 'object') g = mergeVertices(stripped(LoopSubdivision.modify(g, p.sub, { split: false, uvSmooth: false, preserveEdges: false, flatOnly: false })), 1e-5);
  else if (p) g = simplify(g, p < 1 ? (g.index.count / 3) * p : p);
  made[name] = g; delete plan[name];
}
made.thyroid = simplify(thyroid(), 7000);
vitruvian(made);
for (const name in made) write(name, made[name]);
function write(name, g) {
  if (name !== 'ghost') g.computeVertexNormals();
  const tris = g.index.count / 3; total += tris;
  const np = doc.createPrimitive()
    .setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(g.index.array)).setBuffer(buf))
    .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(g.attributes.position.array)).setBuffer(buf))
    .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(new Float32Array(g.attributes.normal.array)).setBuffer(buf));
  if (g.attributes.fade) np.setAttribute('_FADE', doc.createAccessor().setType('SCALAR').setArray(new Float32Array(g.attributes.fade.array)).setBuffer(buf));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(np)));
}
if (Object.keys(plan).length) throw new Error('Missing structures: ' + Object.keys(plan));
doc.getRoot().getAsset().copyright = 'Anatomy: BodyParts3D (c) The Database Center for Life Science, CC BY 4.0.' + (female ? ' Female organs: Human Reference Atlas, HuBMAP, CC BY 4.0. Female body: MakeHuman, CC0.' : '') + ' Modified by open-anatomy-3d and Body Atlas, CC BY 4.0.';
await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 13, quantizeNormal: 8 }));
await io.write(out, doc);
console.log('triangles', total);

function stripped(g) { const n = new BufferGeometry(); n.setAttribute('position', g.attributes.position); if (g.index) n.setIndex(g.index); return n; }
function compact(g) {
  const map = new Map(); const p = g.attributes.position.array; const v = []; const ix = [];
  for (const i of g.index.array) { if (!map.has(i)) { map.set(i, v.length / 3); v.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); } ix.push(map.get(i)); }
  const n = new BufferGeometry(); n.setAttribute('position', new BufferAttribute(new Float32Array(v), 3)); n.setIndex(new BufferAttribute(new Uint32Array(ix), 1)); return n;
}
function simplify(g, tris) {
  const idx = g.index.array, [ni] = MeshoptSimplifier.simplify(new Uint32Array(idx), g.attributes.position.array, 3, Math.min(idx.length, 3 * Math.round(tris)), 0.05);
  g.setIndex(new BufferAttribute(ni, 1)); return mergeVertices(compact(g), 1e-6);
}
function keep(g, ok) { const p = g.attributes.position, o = []; const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) if (ok((p.getY(ix[i]) + p.getY(ix[i + 1]) + p.getY(ix[i + 2])) / 3)) o.push(ix[i], ix[i + 1], ix[i + 2]); g.setIndex(o); return compact(g); }
// Height where the bladder narrows into the urethra: the first level, from the bottom, wider than 25 mm.
function bladderNeck(g) { const p = g.attributes.position; g.computeBoundingBox(); const { min, max } = g.boundingBox; for (let y = min.y; y < max.y; y += .002) { let a = 1, b = -1; for (let i = 0; i < p.count; i++) if (Math.abs(p.getY(i) - y) < .004) { a = Math.min(a, p.getX(i)); b = Math.max(b, p.getX(i)); } if (b - a > .025) return y; } return min.y; }
function relax(g, R) {
  const p = g.attributes.position, n = p.count, nb = Array.from({ length: n }, () => new Set()), ix = g.index.array;
  for (let i = 0; i < ix.length; i += 3) for (let k = 0; k < 3; k++) { nb[ix[i + k]].add(ix[i + (k + 1) % 3]); nb[ix[i + (k + 1) % 3]].add(ix[i + k]); }
  const free = []; for (let i = 0; i < n; i++) if (Math.abs(p.getX(i)) < R.x && p.getY(i) > R.y0 && p.getY(i) < R.y1 && p.getZ(i) > R.z) free.push(i);
  for (let t = 0; t < 1500; t++) for (const i of free) { let x = 0, y = 0, z = 0; for (const j of nb[i]) { x += p.getX(j); y += p.getY(j); z += p.getZ(j); } const c = nb[i].size; p.setXYZ(i, x / c, y / c, z / c); }
  console.log('relaxed', free.length);
}
// The source has no thyroid, so this one is drawn: two lobes and a bridge, wrapped around the windpipe.
function thyroid() {
  const l = made.larynx, t = made.trachea; l.computeBoundingBox(); t.computeBoundingBox(); const y0 = Math.max(t.boundingBox.max.y - .018, l.boundingBox.min.y - .004);
  let fz = -1, cx = 0, n = 0; for (const g of [l, t]) { const a = g.attributes.position; for (let i = 0; i < a.count; i++) if (Math.abs(a.getY(i) - y0) < .012) { fz = Math.max(fz, a.getZ(i)); cx += a.getX(i); n++; } } cx /= n;
  const blob = (x, y, z, c, r) => Math.hypot((x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]) - 1, smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
  const f = (X, Y, Z) => { const x = X - cx, y = Y - y0, z = Z - fz, ax = Math.abs(x); const lean = ax - Math.max(0, y) * .1, back = z + .0075 + Math.max(0, y) * .22;
    let d = smin(blob(lean, y, back, [.0135, -.003, 0], [.0082, .0165, .0088]), blob(lean, y, back, [.0145, .011, 0], [.0055, .0135, .0062]), .5); d = smin(d, blob(x, y, z + x * x * 28, [0, -.007, .0012], [.0165, .0068, .0042]), .5); return -(d * .006) / .0004; };
  return implicit(f, [cx - .032, y0 - .03, fz - .03], [cx + .032, y0 + .035, fz + .014], .0006, 1);
}
