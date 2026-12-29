// SPDX-License-Identifier: CERN-OHL-S-2.0 AND MIT
// The pale studio: its softboxes, key, rim and fill, its green-white paper and its tone curve follow the stage of
// cutaway's robots (tarantula-shared/stage.js and green/look.js), MIT, Copyright (c) 2026 Nyxera0x, Copyright (c) 2026
// whaleyxbt: https://github.com/Nyxera0x/cutaway.
import * as THREE from 'three';
import { PAPER_GREEN } from '../../cutaway-robots/vendor/green/look.js';

export const PAPER = PAPER_GREEN;
// linear up to 0.8, then a soft roll-off that keeps the hue
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
  'vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float p = max( color.r, max( color.g, color.b ) ); if ( p <= 0.8 ) return color; float np = 0.8 + 0.2 * ( 1.0 - exp( -( p - 0.8 ) / 0.2 ) ); return color * ( np / p ); }');

const boxes = (renderer, back, list, blur) => {
  const env = new THREE.Scene(); env.background = new THREE.Color(back);
  for (const [w, h, at, k, tint = [1, 0.985, 0.96]] of list) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...tint).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...at); m.lookAt(0, 0, 0); env.add(m); }
  return { env, bake() { const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(env, blur).texture; pm.dispose(); return t; } };
};
/** the dark studio the camera lenses reflect, so the glass reads deep black with crisp lights */
let dark; export const softbox = (renderer) => (dark ??= boxes(renderer, '#050506', [[10, 6, [-3, 14, 3], 6], [1.6, 12, [-12.5, 4.4, 6.6], 7], [3.2, 2.2, [6.4, 9.4, 10], 9], [1.2, 10, [11.6, 3, -9.2], 3]], 0.01).bake());

export function studio(renderer) {
  renderer.toneMapping = THREE.CustomToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), f = g.createLinearGradient(0, 0, 0, 256); f.addColorStop(0, PAPER.top); f.addColorStop(0.58, PAPER.mid); f.addColorStop(1, '#e3ede7'); g.fillStyle = f; g.fillRect(0, 0, 4, 256);
  const paper = new THREE.CanvasTexture(c); paper.colorSpace = THREE.SRGBColorSpace; scene.background = paper;
  const st = boxes(renderer, '#d8d4ce', [[16, 10, [-4, 16, 6], 3.2], [3, 16, [-15, 4, 8], 2.6], [3, 16, [14, 5, -6], 2.0, [0.96, 0.98, 1]], [20, 3, [2, 2, 16], 1.5], [8, 8, [10, 2, 12], 1.1]], 0.025), low = new THREE.Mesh(new THREE.CircleGeometry(40, 32), new THREE.MeshBasicMaterial({ color: '#e4e9e5', side: THREE.DoubleSide })); low.rotation.x = -Math.PI / 2; low.position.y = -3; st.env.add(low);
  scene.environment = st.bake(); scene.environmentIntensity = 0.62;
  const sun = new THREE.DirectionalLight('#fffaf3', 2.7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.006; sun.shadow.radius = 4; scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight('#f2f6ff', 1.1); rim.position.set(3, 3, -5); const fill = new THREE.DirectionalLight('#fff6ec', 0.3); fill.position.set(4, -1, 5); scene.add(rim, fill, new THREE.HemisphereLight('#ffffff', '#cfd9d2', 0.32));
  const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 64).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ color: '#3f5a4c', opacity: 0.26 })); floor.receiveShadow = true; scene.add(floor);
  return { scene, sun, rim, fill, floor, look(rooms) { sun.intensity = rooms ? 1.9 : 2.7; scene.environmentIntensity = rooms ? 0.5 : 0.62; sun.shadow.normalBias = rooms ? 0.012 : 0.006; } };
}
