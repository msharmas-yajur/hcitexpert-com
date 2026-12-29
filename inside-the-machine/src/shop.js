// The shop every part is cut from. sweepX, ringProfile, tube, gearGeo and put are adapted from
// cutaway (sims/tarantula-shared/parts.js), https://github.com/Nyxera0x/cutaway
// MIT License, Copyright (c) 2026 Nyxera0x, Copyright (c) 2026 whaleyxbt. Full text: assets/inside-the-machine/LICENSES.txt
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export const D2R = Math.PI / 180;
export const PAL = {white: '#f4f2f8', blue: '#4500C8', yellow: '#EADF4A', graphite: '#34363f', black: '#14141a', steel: '#cfd2da', copper: '#c9814a'};

export function makeMaterials() {
  const phys = (o) => new THREE.MeshPhysicalMaterial(o);
  const std = (o) => new THREE.MeshStandardMaterial(o);
  return {
    shell: phys({color: PAL.white, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.08}),
    shellIn: std({color: '#c3bfd6', roughness: 0.65, side: THREE.DoubleSide}),
    blue: phys({color: PAL.blue, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.1}),
    yellow: phys({color: PAL.yellow, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.2}),
    graphite: std({color: PAL.graphite, roughness: 0.42, metalness: 0.55}),
    gunmetal: std({color: '#6a6e79', roughness: 0.32, metalness: 0.85}),
    black: phys({color: PAL.black, roughness: 0.32, metalness: 0.1, clearcoat: 0.7, clearcoatRoughness: 0.15}),
    rubber: std({color: '#22222a', roughness: 0.75}),
    steel: std({color: PAL.steel, roughness: 0.24, metalness: 0.95}),
    copper: std({color: PAL.copper, roughness: 0.28, metalness: 0.95}),
    pcb: std({color: '#1c5a45', roughness: 0.55, metalness: 0.1}),
    chip: std({color: '#1b1c22', roughness: 0.5, metalness: 0.2}),
    teal: phys({color: '#0f8f94', roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.15}),
    glass: phys({color: '#dfe6ff', roughness: 0.05, transparent: true, opacity: 0.26, clearcoat: 1, clearcoatRoughness: 0.03, depthWrite: false, side: THREE.DoubleSide}),
    vinyl: phys({color: '#cfe0ff', roughness: 0.12, transparent: true, opacity: 0.55, clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false}),
    fluid: phys({color: '#5aa0ff', roughness: 0.15, transparent: true, opacity: 0.85, clearcoat: 1}),
  };
}

// a closed (x, r) profile turned round the x axis, whole or as an arc with capped ends
export function sweepX(profile, {a0 = 0, a1 = Math.PI * 2, segs = 64, smooth = 32} = {}) {
  let P = profile.map(([x, r]) => [x, Math.max(0, r)]);
  let area = 0;
  for (let i = 0; i < P.length; i++) { const [x0, r0] = P[i], [x1, r1] = P[(i + 1) % P.length]; area += x0 * r1 - x1 * r0; }
  if (area < 0) P = P.reverse();
  const n = P.length, EN = [];
  for (let i = 0; i < n; i++) { const [x0, r0] = P[i], [x1, r1] = P[(i + 1) % n], l = Math.hypot(x1 - x0, r1 - r0) || 1; EN.push([(r1 - r0) / l, -(x1 - x0) / l]); }
  const cosS = Math.cos(smooth * D2R);
  const vN = (i, e) => {
    const a = EN[e], b = EN[e === i ? (i - 1 + n) % n : i];
    if (a[0] * b[0] + a[1] * b[1] < cosS) return a;
    const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1;
    return [x / l, y / l];
  };
  const full = Math.abs(a1 - a0) >= Math.PI * 2 - 1e-6, pos = [], nor = [], idx = [], cs = [];
  for (let j = 0; j <= segs; j++) { const th = a0 + ((a1 - a0) * j) / segs; cs.push([Math.cos(th), Math.sin(th)]); }
  for (let e = 0; e < n; e++) {
    const i1 = (e + 1) % n, [x0, r0] = P[e], [x1, r1] = P[i1];
    if (Math.hypot(x1 - x0, r1 - r0) < 1e-9) continue;
    const n0 = vN(e, e), n1 = vN(i1, e), base = pos.length / 3;
    for (const [c, s] of cs) { pos.push(x0, r0 * c, r0 * s, x1, r1 * c, r1 * s); nor.push(n0[0], n0[1] * c, n0[1] * s, n1[0], n1[1] * c, n1[1] * s); }
    for (let j = 0; j < segs; j++) { const a = base + j * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  }
  if (!full) {
    const tri = THREE.ShapeUtils.triangulateShape(P.map(([x, r]) => new THREE.Vector2(x, r)), []);
    for (const [th, flip] of [[a0, true], [a1, false]]) {
      const c = Math.cos(th), s = Math.sin(th), base = pos.length / 3;
      for (const [x, r] of P) { pos.push(x, r * c, r * s); nor.push(0, flip ? s : -s, flip ? -c : c); }
      for (const t of tri) flip ? idx.push(base + t[0], base + t[2], base + t[1]) : idx.push(base + t[0], base + t[1], base + t[2]);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}
export function ringProfile(x0, x1, r0, r1, round = 0.01, steps = 3) {
  const rr = Math.min(round, (x1 - x0) / 2.01, (r1 - r0) / 2.01), pts = [];
  const corner = (cx, cr, a0) => { for (let k = 0; k <= steps; k++) { const a = a0 + (k / steps) * (Math.PI / 2); pts.push([cx + Math.cos(a) * rr, cr + Math.sin(a) * rr]); } };
  corner(x1 - rr, r0 + rr, -Math.PI / 2); corner(x1 - rr, r1 - rr, 0); corner(x0 + rr, r1 - rr, Math.PI / 2); corner(x0 + rr, r0 + rr, Math.PI);
  return pts;
}
/** A ring round the z axis from z0 to z1, inner radius r0, outer r1. */
export const ringZ = (z0, z1, r0, r1, round = 0.02, opts) => sweepX(ringProfile(z0, z1, r0, r1, round), {segs: 96, ...opts}).rotateY(-Math.PI / 2);
/** The same ring round the y axis. */
export const ringY = (y0, y1, r0, r1, round = 0.01, opts) => sweepX(ringProfile(y0, y1, r0, r1, round), {segs: 48, ...opts}).rotateZ(Math.PI / 2);

export function gearGeo(teeth, rOut, rRoot, width, holeR = 0) {
  const sh = new THREE.Shape(), da = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * da;
    [[rRoot, a0], [rRoot, a0 + da * 0.18], [rOut, a0 + da * 0.32], [rOut, a0 + da * 0.6], [rRoot, a0 + da * 0.74]]
      .forEach(([r, a], k) => (i === 0 && k === 0 ? sh.moveTo(r * Math.cos(a), r * Math.sin(a)) : sh.lineTo(r * Math.cos(a), r * Math.sin(a))));
  }
  sh.closePath();
  if (holeR) { const h = new THREE.Path(); h.absarc(0, 0, holeR, 0, Math.PI * 2, true); sh.holes.push(h); }
  return new THREE.ExtrudeGeometry(sh, {depth: width, bevelEnabled: false, curveSegments: 10}).translate(0, 0, -width / 2);
}
export const rbox = (w, h, d, r = 0.02) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const cylY = (r, len, seg = 32) => new THREE.CylinderGeometry(r, r, len, seg);
export const cylZ = (r, len, seg = 32) => new THREE.CylinderGeometry(r, r, len, seg).rotateX(Math.PI / 2);
export const cylX = (r, len, seg = 32) => new THREE.CylinderGeometry(r, r, len, seg).rotateZ(Math.PI / 2);
export function tube(points, r, tubular = 80, radial = 14) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.5), tubular, r, radial, false);
}
/** Put a mesh of geo/mat at (x, y, z) into parent; every mesh casts and takes shadows. */
export function put(parent, geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = !mat.transparent;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// ---- ours: flat plates with rounded corners and holes
export function rrect(w, h, r, x = 0, y = 0, P = THREE.Shape) {
  const s = new P(), a = x - w / 2, b = y - h / 2, c = a + w, d = b + h;
  s.moveTo(a + r, b); s.lineTo(c - r, b); s.absarc(c - r, b + r, r, -Math.PI / 2, 0); s.lineTo(c, d - r); s.absarc(c - r, d - r, r, 0, Math.PI / 2);
  s.lineTo(a + r, d); s.absarc(a + r, d - r, r, Math.PI / 2, Math.PI); s.lineTo(a, b + r); s.absarc(a + r, b + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
export const hole = (w, h, r, x = 0, y = 0) => rrect(w, h, r, x, y, THREE.Path);
export const disc = (r, x = 0, y = 0) => { const p = new THREE.Path(); p.absarc(x, y, r, 0, Math.PI * 2, true); return p; };
/** A plate cut from shape, `depth` thick, its back face at z = 0, edges bevelled by `bev`. */
export function plate(shape, holes, depth, bev = 0.02) {
  shape.holes.push(...holes);
  return new THREE.ExtrudeGeometry(shape, {depth: depth - bev * 2, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 3, curveSegments: 40}).translate(0, 0, bev);
}
/** A picture drawn on a 2D canvas, as a glowing screen. draw(ctx, w, h). */
export function screenMat(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.MeshBasicMaterial({map: t, toneMapped: false});
}
