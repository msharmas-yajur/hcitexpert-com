// Every model on the map, built from rounded boxes, lathes and spheres. No 3D files and nothing downloaded.
// The look follows the rules of Nyxera0x/simulator (toy proportions, generous bevels, few colours, one highlight colour); the models are our own.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const C = {
  lot: '#d9d4f3', road: '#c9c2ec', lane: '#ffffff', path: '#e9e5fa', floor: '#f3f1fc', hall: '#e4def9', wall: '#fbfaff', cap: '#4500c8',
  white: '#fbfaff', panel: '#e8e4f7', shade: '#c5bde6', blue: '#4500c8', mid: '#7a4df0', light: '#b9a4f5', navy: '#1e0a5c', ink: '#2a2146',
  yellow: '#f1d92e', gold: '#eadf4a', teal: '#2fb3a6', tealDeep: '#1d8379', green: '#8fc75a', greenDeep: '#6ea732', trunk: '#a98667', red: '#e5484d', steel: '#b8b4cf', linen: '#ffffff', screen: '#8fd6ff', wood: '#e2c39c', coral: '#f0896b', sky: '#7fb4f2',
};
const geos = new Map(), cached = (k, f) => { if (!geos.has(k)) geos.set(k, f()); return geos.get(k); };
const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), col = new THREE.Color();
export const solid = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0 });
export const glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });

/** Collects coloured shapes and merges them into one mesh per material, so the whole building is two draws. */
export class Kit {
  constructor() { this.parts = [[], []]; this.prints = []; }
  add(geo, color, x = 0, y = 0, z = 0, { rx = 0, ry = 0, rz = 0, glow: g = 0, s = null } = {}) {
    const c = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const n of Object.keys(c.attributes)) if (n !== 'position' && n !== 'normal') c.deleteAttribute(n);
    m4.compose(v.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), s ? new THREE.Vector3(...s) : one); c.applyMatrix4(m4);
    col.set(color); const n = c.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([col.r, col.g, col.b], i * 3);
    c.setAttribute('color', new THREE.BufferAttribute(a, 3)); this.parts[g ? 1 : 0].push(c); return this;
  }
  /** box standing on y */
  box(w, h, d, color, x = 0, y = 0, z = 0, o = {}) {
    if (y < 0.2 && y > -0.02 && h > 0.25) this.prints.push({ x, z, w, d, ry: o.ry || 0, k: Math.min(1, 0.45 + h * 0.4) });
    const r = Math.min(o.r ?? 0.08, Math.min(w, h, d) / 2 - 0.001);
    return this.add(cached(['b', w, h, d, r].map((n) => (+n ? (+n).toFixed(3) : n)).join(), () => (r < 0.026 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, Math.min(w, h, d) < 0.36 ? 1 : 2, r))), color, x, y + h / 2, z, o);
  }
  /** cylinder with a soft edge, standing on y */
  cyl(r, h, color, x = 0, y = 0, z = 0, o = {}) {
    if (y < 0.2 && y > -0.02 && h > 0.25 && r > 0.12 && !o.rx && !o.rz) this.prints.push({ x, z, w: r * 1.7, d: r * 1.7, ry: 0, k: 0.8 });
    const b = Math.min(o.b ?? 0.05, h / 2.01, r / 2), seg = o.seg ?? (r < 0.15 ? 10 : 18), r2 = o.r2 ?? r;
    return this.add(cached(['c', r, r2, h, b, seg].join(), () => { const p = [[0, 0], [r - b, 0]]; for (let i = 1; i <= 3; i++) p.push([r - b + b * Math.sin(i * Math.PI / 6), b - b * Math.cos(i * Math.PI / 6)]); for (let i = 0; i <= 3; i++) p.push([r2 - b + b * Math.cos(i * Math.PI / 6), h - b + b * Math.sin(i * Math.PI / 6)]); p.push([0, h]); return new THREE.LatheGeometry(p.map(([a, c]) => new THREE.Vector2(Math.max(a, 0.0001), c)), seg); }), color, x, y, z, o);
  }
  ball(r, color, x = 0, y = 0, z = 0, o = {}) { return this.add(cached('s' + r + (o.cut || ''), () => new THREE.SphereGeometry(r, r < 0.1 ? 8 : 18, r < 0.1 ? 6 : 13, 0, Math.PI * 2, 0, o.cut || Math.PI)), color, x, y, z, o); }
  pill(r, len, color, x, y, z, o = {}) { return this.add(cached(['p', r, len].join(), () => new THREE.CapsuleGeometry(r, len, 5, 12)), color, x, y, z, o); }
  flat(w, d, color, x, z, y = 0.01, o = {}) { return this.add(cached(['f', w, d].join(), () => new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2)), color, x, y, z, o); }
  build() {
    const g = new THREE.Group();
    this.parts.forEach((p, i) => { if (!p.length) return; const m = new THREE.Mesh(mergeGeometries(p), i ? glow : solid); m.castShadow = !i; m.receiveShadow = !i; g.add(m); p.forEach((x) => x.dispose()); });
    return g;
  }
}

// ---------------------------------------------------------------- people: peg dolls with arms, hair and one clear colour per job
const SKIN = ['#c98d62', '#a86f48', '#8a5636', '#d9a57c'], HAIR = '#2a1d1a';
const LOOKS = {
  patient: { body: C.yellow, skin: 0, hair: 'long', trim: '#d9be12' }, nurse: { body: C.teal, skin: 1, hair: 'bun', trim: C.white }, doctor: { body: C.white, skin: 0, hair: 'short', trim: C.mid, scope: 1 },
  surgeon: { body: C.tealDeep, skin: 3, hair: 'cap', trim: C.teal, mask: 1 }, porter: { body: C.blue, skin: 2, hair: 'short', trim: C.light }, clerk: { body: C.mid, skin: 3, hair: 'bun', trim: C.white },
  person1: { body: C.shade, skin: 1, hair: 'short', trim: C.white }, person2: { body: C.coral, skin: 2, hair: 'long', trim: C.white }, person3: { body: C.sky, skin: 0, hair: 'grey', trim: C.white }, person4: { body: '#9b93c4', skin: 3, hair: 'short', trim: C.white },
};
export function person(kind, extra) {
  const L = LOOKS[kind], skin = SKIN[L.skin], k = new Kit();
  k.add(cached('body', () => new THREE.LatheGeometry([[0.001, 0], [0.27, 0], [0.32, 0.05], [0.33, 0.14], [0.31, 0.5], [0.27, 0.85], [0.21, 1.02], [0.12, 1.1], [0.001, 1.12]].map((p) => new THREE.Vector2(...p)), 22)), L.body);
  k.cyl(0.335, 0.09, L.trim, 0, 0.07, 0, { b: 0.03 });
  for (const s of [-1, 1]) { k.pill(0.085, 0.42, L.body, 0.31 * s, 0.68, 0.05, { rz: 0.2 * s, rx: -0.25 }); k.ball(0.085, skin, 0.355 * s, 0.44, 0.13); }
  k.ball(0.285, skin, 0, 1.33, 0);
  for (const s of [-1, 1]) k.ball(0.032, HAIR, 0.1 * s, 1.35, 0.268);
  const hair = L.hair === 'grey' ? '#b9b4c4' : L.hair === 'cap' ? L.trim : HAIR;
  k.ball(0.31, hair, 0, 1.36, -0.025, { cut: 1.62, rx: -0.42 });
  if (L.hair === 'bun') k.ball(0.13, hair, 0, 1.55, -0.24);
  if (L.hair === 'long') { k.pill(0.13, 0.34, hair, 0, 1.12, -0.24); k.ball(0.2, hair, 0, 1.24, -0.16); }
  if (L.mask) k.ball(0.2, '#cfeee9', 0, 1.24, 0.12);
  if (L.scope) { k.add(cached('scope', () => new THREE.TorusGeometry(0.17, 0.022, 8, 20)), C.ink, 0, 0.98, 0.07, { rx: 1.15 }); k.cyl(0.05, 0.03, C.steel, 0, 0.72, 0.31, { rx: 1.4 }); }
  extra?.(k); return k.build();
}
/** A bed on castors, head towards -z. blanket: colour, or null for an empty bed. sleeper: someone lying in it */
export function bedModel({ blanket = null, rails = C.blue, sleeper = null } = {}) {
  const k = new Kit();
  for (const x of [-0.38, 0.38]) for (const z of [-0.85, 0.85]) { k.cyl(0.09, 0.1, C.ink, x, 0, z, { rz: 0, b: 0.03 }); k.cyl(0.035, 0.4, C.steel, x, 0.08, z, { b: 0.01, seg: 10 }); }
  k.box(0.92, 0.12, 2.12, C.steel, 0, 0.44, 0); k.box(1, 0.2, 2.2, C.linen, 0, 0.54, 0, { r: 0.09 });
  k.box(1.02, 0.52, 0.09, rails, 0, 0.42, -1.13, { r: 0.04 }); k.box(1.02, 0.34, 0.09, rails, 0, 0.42, 1.13, { r: 0.04 });
  k.box(0.72, 0.16, 0.42, C.panel, 0, 0.7, -0.78, { r: 0.075 });
  if (blanket) k.box(1.06, 0.16, 1.35, blanket, 0, 0.64, 0.36, { r: 0.075 });
  if (sleeper !== null) { k.box(0.56, 0.24, 1.3, blanket || C.light, 0, 0.74, 0.34, { r: 0.11 }); k.ball(0.25, SKIN[sleeper], 0, 0.98, -0.72); k.ball(0.27, sleeper === 1 ? '#b9b4c4' : HAIR, 0, 0.97, -0.76, { cut: 1.6, rx: -1.35 }); }
  return k.build();
}
const wheels = (k, r, w, xs, zs) => { for (const x of xs) for (const z of zs) { k.cyl(r, w, C.ink, x + (x > 0 ? w / 2 : w / 2), r, z, { rz: Math.PI / 2, b: 0.05 }); k.cyl(r * 0.5, w + 0.03, C.white, x + w / 2 + 0.015, r, z, { rz: Math.PI / 2, b: 0.02 }); } };
export function vehicle(kind) {
  const k = new Kit(); // the front is towards +z
  if (kind === 'ambulance') {
    k.box(2, 0.3, 4.3, C.ink, 0, 0.32, 0, { r: 0.1 }); k.box(2.06, 1.72, 2.9, C.white, 0, 0.5, -0.72, { r: 0.2 }); k.box(1.98, 1.02, 1.5, C.white, 0, 0.5, 1.35, { r: 0.22 }); k.box(1.72, 0.7, 0.95, C.navy, 0, 1.18, 0.98, { r: 0.2 });
    k.box(2.1, 0.26, 2.92, C.blue, 0, 0.95, -0.72, { r: 0.05 }); k.box(2.02, 0.2, 1.3, C.blue, 0, 0.95, 1.36, { r: 0.05 });
    for (const s of [-1, 1]) { k.box(0.05, 0.56, 0.17, C.blue, 1.045 * s, 1.42, -0.9, { r: 0.02 }); k.box(0.05, 0.17, 0.56, C.blue, 1.045 * s, 1.615, -0.9, { r: 0.02 }); k.box(0.3, 0.16, 0.06, '#fff7d0', 0.66 * s, 0.82, 2.11, { r: 0.02, glow: 1 }); }
    k.box(1.2, 0.14, 0.28, C.panel, 0, 2.2, 0.45, { r: 0.05 }); wheels(k, 0.38, 0.26, [-1.06, 0.8], [1.35, -1.3]);
  } else if (kind === 'auto') {
    k.box(1.35, 0.42, 2.2, '#6ea732', 0, 0.32, -0.1, { r: 0.16 }); k.box(1.3, 0.5, 0.75, '#6ea732', 0, 0.62, -0.82, { r: 0.14 }); k.box(0.72, 0.62, 0.42, '#6ea732', 0, 0.4, 1.02, { r: 0.18 }); k.box(1.12, 0.62, 0.06, C.navy, 0, 0.98, 0.78, { r: 0.03, rx: -0.22 });
    k.box(1.42, 0.3, 2.12, C.yellow, 0, 1.56, -0.12, { r: 0.15 }); for (const s of [-1, 1]) for (const z of [0.7, -0.95]) k.cyl(0.04, 0.95, C.ink, 0.6 * s, 0.68, z, { seg: 8, b: 0.01 });
    k.box(1.05, 0.2, 0.5, C.navy, 0, 0.74, -0.35, { r: 0.08 }); k.ball(0.12, '#fff7d0', 0, 0.82, 1.24, { glow: 1 }); k.ball(0.21, SKIN[2], 0, 1.3, 0.32); k.ball(0.23, HAIR, 0, 1.32, 0.3, { cut: 1.6, rx: -0.4 }); k.cyl(0.22, 0.5, '#c9a86a', 0, 0.72, 0.3);
    k.cyl(0.24, 0.16, C.ink, 0.08, 0.24, 1.02, { rz: Math.PI / 2 }); wheels(k, 0.26, 0.18, [-0.72, 0.54], [-0.72]);
  } else {
    const c = kind === 'car' ? C.sky : C.coral;
    k.box(1.7, 0.62, 3.3, c, 0, 0.32, 0, { r: 0.24 }); k.box(1.46, 0.58, 1.75, C.navy, 0, 0.82, -0.16, { r: 0.24 }); k.box(1.4, 0.12, 1.3, c, 0, 1.32, -0.18, { r: 0.055 }); wheels(k, 0.34, 0.22, [-0.9, 0.68], [1.02, -1.02]);
    for (const s of [-1, 1]) k.box(0.3, 0.14, 0.06, '#fff7d0', 0.55 * s, 0.62, 1.63, { r: 0.02, glow: 1 });
  }
  return k.build();
}
export function trolleyModel() { const k = new Kit(); for (const x of [-0.24, 0.24]) for (const z of [-0.16, 0.16]) k.cyl(0.06, 0.1, C.ink, x, 0, z, { b: 0.02 }); k.box(0.66, 0.66, 0.46, C.white, 0, 0.12, 0, { r: 0.07 }); for (const y of [0.24, 0.42, 0.6]) k.box(0.52, 0.12, 0.03, C.teal, 0, y, 0.235, { r: 0.01 }); k.box(0.72, 0.05, 0.52, C.teal, 0, 0.78, 0, { r: 0.02 }); k.cyl(0.07, 0.16, C.coral, -0.18, 0.83, 0.04); k.cyl(0.06, 0.12, C.white, 0.02, 0.83, 0.08); k.box(0.2, 0.08, 0.16, C.sky, 0.2, 0.83, 0, { r: 0.02 }); return k.build(); }
export function sampleModel() { const k = new Kit(); k.box(0.46, 0.3, 0.34, C.white, 0, 0, 0, { r: 0.06 }); k.box(0.48, 0.07, 0.36, C.red, 0, 0.23, 0, { r: 0.03 }); return k.build(); }
