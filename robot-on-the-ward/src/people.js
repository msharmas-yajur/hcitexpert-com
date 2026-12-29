// SPDX-License-Identifier: CERN-OHL-S-2.0
// People, beds and furniture for the clinic and the ward, drawn for this page alone: plain figures, no 3D files.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const C = { wall: '#f7f6f1', cap: '#2f3238', white: '#f7f6f1', panel: '#e6ebe7', shade: '#cfd8d2', light: '#a9d8bf', mid: '#4f8f74', blue: '#2f3238', ink: '#23262b', steel: '#aeb6b3', wood: '#dcc3a0', green: '#6cc48f', greenDeep: '#2c8a5b', teal: '#2f9e8f', sky: '#8fb8dc', coral: '#ef8d6c', yellow: '#efc94c', red: '#e5484d', screen: '#bdf5d8', linen: '#ffffff', gold: '#d9b64a' };
const matte = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.66 }), bright = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), tint = new THREE.Color();

/** Shapes gathered into one mesh. Boxes and cylinders stand on their y; balls sit at it. */
export class Kit {
  constructor() { this.list = []; this.lights = []; }
  add(geo, color, x, y, z, { rx = 0, ry = 0, rz = 0, s = [1, 1, 1], glow = 0 } = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count, a = new Float32Array(n * 3); g.deleteAttribute('uv'); tint.set(color); for (let i = 0; i < n; i++) tint.toArray(a, i * 3);
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(...s))); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); (glow ? this.lights : this.list).push(g); return this;
  }
  box(w, h, d, color, x = 0, y = 0, z = 0, o = {}) { const r = Math.min(o.r ?? 0.04, w / 2.05, h / 2.05, d / 2.05); return this.add(r < 0.012 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 2, r), color, x, y + h / 2, z, o); }
  cyl(r, h, color, x = 0, y = 0, z = 0, o = {}) { return this.add(new THREE.CylinderGeometry(o.r2 ?? r, r, h, o.seg ?? 20), color, x, y + h / 2, z, o); }
  ball(r, color, x = 0, y = 0, z = 0, o = {}) { return this.add(new THREE.SphereGeometry(r, 20, 14, 0, Math.PI * 2, 0, o.cut ?? Math.PI), color, x, y, z, o); }
  limb(r, len, color, x, y, z, o = {}) { return this.add(new THREE.CapsuleGeometry(r, len, 4, 12), color, x, y, z, o); }
  flat(w, d, color, x, z, y = 0.004) { return this.add(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), color, x, y, z); }
  build() { const g = new THREE.Group(); for (const [l, m] of [[this.list, matte], [this.lights, bright]]) if (l.length) { const o = new THREE.Mesh(mergeGeometries(l), m); o.castShadow = o.receiveShadow = m === matte; g.add(o); } return g; }
}

// one clear colour for each job
const WHO = {
  patient: ['#efc94c', '#8a5a3c', '#2b2422', 'long'], nurse: ['#2f9e8f', '#a87350', '#2b2422', 'bun'], doctor: ['#f7f6f1', '#7a4d34', '#2b2422', 'short'], porter: ['#5b7fa6', '#95613f', '#2b2422', 'short'], clerk: ['#a9d8bf', '#a87350', '#2b2422', 'bun'],
  driver: ['#3a3f46', '#8a5a3c', '#2b2422', 'short'], person1: ['#c9a7a0', '#a87350', '#c9c6c0', 'short'], person2: ['#ef8d6c', '#7a4d34', '#2b2422', 'long'],
};
/** a standing person, 1.62 m tall, facing the viewer */
export function person(kind) {
  const [cloth, skin, hair, cut] = WHO[kind], k = new Kit(), dark = kind === 'doctor' ? '#5c6b75' : '#3b4249';
  for (const s of [-1, 1]) { k.limb(0.072, 0.56, kind === 'nurse' || kind === 'driver' ? cloth : dark, 0.09 * s, 0.42, 0); k.box(0.115, 0.07, 0.24, C.ink, 0.09 * s, 0, 0.035, { r: 0.03 }); }
  k.add(new THREE.CylinderGeometry(0.155, 0.19, kind === 'doctor' ? 0.72 : 0.5, 24), cloth, 0, kind === 'doctor' ? 0.94 : 1.02, 0, { s: [1.12, 1, 0.76] }).ball(0.175, cloth, 0, 1.26, 0, { s: [1.13, 0.52, 0.74] });
  k.cyl(0.055, 0.12, skin, 0, 1.3, 0).ball(0.118, skin, 0, 1.48, 0.005, { s: [0.94, 1.14, 1] }); k.ball(0.128, hair, 0, 1.505, -0.016, { cut: 1.75, rx: -0.42, s: [0.98, 1.06, 1] }); for (const s of [-1, 1]) k.ball(0.0125, '#2b2422', 0.042 * s, 1.49, 0.115);
  if (cut === 'bun') k.ball(0.06, hair, 0, 1.6, -0.1); if (cut === 'long') k.box(0.2, 0.26, 0.09, hair, 0, 1.24, -0.085, { r: 0.045 });
  const holds = kind === 'driver'; for (const s of [-1, 1]) { k.limb(0.05, 0.2, cloth, 0.215 * s, 1.12, 0.02, { rx: -0.25, rz: 0.12 * s }); k.limb(0.042, 0.2, kind === 'doctor' ? cloth : skin, (holds ? 0.17 : 0.205) * s, 0.96, 0.14, { rx: -1.15, ry: holds ? -0.45 * s : -0.12 * s }); k.ball(0.044, skin, (holds ? 0.09 : 0.19) * s, 0.99, 0.27); }
  if (holds) k.box(0.17, 0.05, 0.09, C.ink, 0, 0.97, 0.3, { r: 0.022 }).cyl(0.012, 0.022, '#17b865', -0.045, 1.02, 0.3).cyl(0.012, 0.022, '#17b865', 0.045, 1.02, 0.3); if (kind === 'doctor') k.add(new THREE.TorusGeometry(0.09, 0.009, 8, 24), C.ink, 0, 1.26, 0.05, { rx: 1.1 }); if (kind === 'nurse') k.box(0.07, 0.045, 0.012, C.white, 0.07, 1.14, 0.128, { r: 0.004 });
  return k.build();
}
/** a hospital bed, head at -z. blanket: a colour or null; lying: which skin, or null for an empty bed */
export function bed({ blanket = null, lying = null } = {}) {
  const k = new Kit(); for (const x of [-0.36, 0.36]) for (const z of [-0.82, 0.82]) k.cyl(0.055, 0.06, C.ink, x, 0, z).cyl(0.022, 0.38, C.steel, x, 0.06, z); k.box(0.84, 0.08, 2.0, C.steel, 0, 0.42, 0, { r: 0.02 }).box(0.88, 0.15, 2.02, C.linen, 0, 0.5, 0, { r: 0.06 });
  for (const [z, h] of [[-1.05, 0.56], [1.05, 0.34]]) k.box(0.92, h, 0.05, C.white, 0, 0.42, z, { r: 0.022 }).box(0.7, 0.03, 0.056, '#17b865', 0, 0.42 + h - 0.09, z, { r: 0.01 }); for (const s of [-1, 1]) k.box(0.025, 0.05, 0.8, C.cap, 0.46 * s, 0.74, -0.25, { r: 0.012 }); k.box(0.6, 0.12, 0.38, C.panel, 0, 0.64, -0.76, { r: 0.055 });
  if (blanket) k.box(0.92, 0.09, 1.3, blanket, 0, 0.59, 0.34, { r: 0.04 }); if (lying != null) { k.box(0.44, 0.2, 1.36, blanket || C.light, 0, 0.62, 0.22, { r: 0.09 }).ball(0.12, lying, 0, 0.82, -0.68, { s: [0.95, 1, 1.12] }).ball(0.13, lying === '#a87350' ? '#c9c6c0' : '#2b2422', 0, 0.82, -0.7, { cut: 1.6, rx: -1.4 }); } return k.build();
}
export function cart() { const k = new Kit(); for (const x of [-0.2, 0.2]) for (const z of [-0.26, 0.26]) k.cyl(0.045, 0.07, C.ink, x, 0, z); k.box(0.5, 0.72, 0.66, C.red, 0, 0.1, 0, { r: 0.03 }); for (const y of [0.18, 0.36, 0.54]) k.box(0.43, 0.14, 0.012, C.white, 0, y, 0.333, { r: 0.004 }); k.box(0.54, 0.03, 0.7, C.white, 0, 0.82, 0, { r: 0.012 }).box(0.24, 0.16, 0.2, C.ink, 0.06, 0.85, -0.12, { r: 0.03 }).box(0.17, 0.09, 0.01, C.screen, 0.06, 0.89, -0.016, { r: 0.003, glow: 1 }).cyl(0.05, 0.12, C.sky, -0.15, 0.85, 0.14); return k.build(); }
/** what stands in for a person when software drives the robot: a small console with a screen and a light */
export function console_() { const k = new Kit(); k.box(0.44, 0.06, 0.36, C.ink, 0, 0, 0, { r: 0.025 }).box(0.09, 0.98, 0.07, C.white, 0, 0.05, -0.04, { r: 0.025 }).box(0.5, 0.36, 0.05, C.ink, 0, 0.94, 0.02, { rx: -0.32, r: 0.03 }).box(0.43, 0.29, 0.012, '#0d3b26', 0, 0.985, 0.05, { rx: -0.32, r: 0.006, glow: 1 }); for (const [w, x, y] of [[0.2, -0.08, 1.2], [0.3, -0.03, 1.13], [0.14, -0.11, 1.06]]) k.box(w, 0.022, 0.012, '#6cf0ad', x, y, 0.075 - (y - 1.12) * 0.33, { rx: -0.32, r: 0.004, glow: 1 }); k.cyl(0.01, 0.2, C.steel, 0.17, 1.27, -0.05, { seg: 8 }).ball(0.034, '#17b865', 0.17, 1.49, -0.05, { glow: 1 }); return k.build(); }
