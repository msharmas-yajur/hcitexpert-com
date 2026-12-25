import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import gsap from 'gsap';
import { organMaterial, vesselMaterial, skinMaterial, backdrop, shared, ADD } from './materials.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
const LOOK = { // colour, pattern, options
  heart: ['#98221f', 'muscle', { relief: 1.1, coat: .32 }], liver: ['#68201a', 'liver', { relief: .5, coat: 1 }], pancreas: ['#e0a878', 'lobule', { relief: 2.2, coat: .3 }],
  kidney_l: ['#741f1e', 'kidney', { coat: .7 }], kidney_r: ['#741f1e', 'kidney', { coat: .7 }], spleen: ['#6d2436', 'spleen', { coat: .6 }],
  lung_l: ['#d58f8e', 'lung', {}], lung_r: ['#d58f8e', 'lung', {}], stomach: ['#cf8069', 'gut', { coat: .5 }], small_intestine: ['#d98f7c', 'gut', { coat: .5 }], colon: ['#c2776a', 'gut', { coat: .5 }],
  gallbladder: ['#5f8a3c', 'gut', { coat: .8 }], bladder: ['#d9a08c', 'gut', { coat: .7 }], ureter_l: ['#d9a874', 'plain', {}], ureter_r: ['#d9a874', 'plain', {}],
  adrenal_l: ['#d8a24a', 'lobule', {}], adrenal_r: ['#d8a24a', 'lobule', {}], brain: ['#d8a39b', 'brain', {}], cerebellum: ['#c98f88', 'brain', {}], brainstem: ['#d9b3a0', 'brain', {}],
  thymus: ['#d99a86', 'lobule', {}], trachea: ['#d9c6b8', 'plain', {}], bronchi: ['#d9c6b8', 'plain', {}], esophagus: ['#b9705f', 'gut', {}], larynx: ['#dfcdbd', 'plain', {}],
  coronary_arteries: ['#d3363b', 'plain', { coat: .6 }], thyroid: ['#93302f', 'thyroid', { relief: 1.4, coat: .5 }],
  // female model only
  uterus: ['#b9605f', 'gut', { coat: .6 }], ovary_l: ['#e3b9a0', 'lobule', { coat: .4 }], ovary_r: ['#e3b9a0', 'lobule', { coat: .4 }], fallopian_tubes: ['#cf8a80', 'plain', { coat: .4 }],
};
const FRAME_Z = -.06; // the circle and square stand just behind the body
const PIVOT = { coronary_arteries: 'heart' };
const MARROW = ['pelvis', 'sternum', 'spine_lumbar', 'spine_thoracic'];
const LEGS = ['femur_l', 'femur_r', 'patella_l', 'patella_r', 'lower_leg_l', 'lower_leg_r', 'pelvis'];
// What each stop shows. dir = where the camera sits around the organ, fit = how tightly to frame it.
const STOPS = {
  heart: { on: ['heart', 'coronary_arteries', 'great_arteries', 'great_veins'], frame: ['heart'], dir: V(.35, .12, 1), fit: 1.5, near: [] },
  blood: { on: ['marrow'], frame: ['pelvis', 'spine_lumbar'], dir: V(.55, .2, 1), fit: 1.12, near: [] },
  immune: { on: ['spleen'], dir: V(1, .12, .35), fit: 1.9, near: [] },
  pancreas: { on: ['pancreas'], dir: V(-.12, .22, 1), fit: 1.35, near: [] },
  liver: { on: ['liver', 'gallbladder'], dir: V(-.4, .02, 1), fit: 1.35, near: [] },
  kidneys: { on: ['kidney_l', 'kidney_r', 'ureter_l', 'ureter_r', 'adrenal_l', 'adrenal_r'], frame: ['kidney_l', 'kidney_r'], dir: V(.18, .12, 1), fit: 1.2, near: [] },
  urine: { on: ['bladder', 'ureter_l', 'ureter_r'], frame: ['bladder'], dir: V(.3, .35, 1), fit: 2.1, near: ['uterus', 'ovary_l', 'ovary_r', 'fallopian_tubes'] },
  bones: { on: ['bones'], frame: ['pelvis', 'femur_l', 'femur_r', 'patella_l', 'patella_r'], dir: V(.6, .1, 1), fit: 1.12, near: [] },
  thyroid: { on: ['thyroid'], dir: V(.28, .06, 1), fit: 2.5, near: ['trachea', 'larynx'] },
};

const WARN = { heart: ['heart', 'coronary_arteries'], blood: ['marrow'], immune: ['spleen'], pancreas: ['pancreas'], liver: ['liver'], kidneys: ['kidney_l', 'kidney_r'], bones: ['bones'], thyroid: ['thyroid'] };

export async function createScene(host, { buffer, reduced }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; // shadows refresh every second frame, which pays for the sharper picture
  const sharp = Math.min(window.devicePixelRatio || 1, 2); let ratio = sharp; renderer.setPixelRatio(ratio);
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene(), back = backdrop(); scene.add(back);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .42; pm.dispose();
  const camera = new THREE.PerspectiveCamera(30, 1, .02, 30);
  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, { enableDamping: true, dampingFactor: .08, minDistance: .12, maxDistance: 9, rotateSpeed: .75 }); // right drag or two fingers moves the body freely

  const key = new THREE.DirectionalLight('#fff1e2', 2.5); key.castShadow = true; key.shadow.mapSize.set(1536, 1536); key.shadow.radius = 5; key.shadow.bias = -.0004; key.shadow.normalBias = .003;
  const rim = new THREE.DirectionalLight('#5fd6ff', 2.2); const fill = new THREE.HemisphereLight('#9fc4ff', '#1a1030', .55);
  scene.add(key, key.target, rim, rim.target, fill);

  // ---- anatomy
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(buffer, '');
  gltf.scene.updateMatrixWorld(true);
  const geo = {};
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const src = o.geometry, g = new THREE.BufferGeometry();
    for (const [n, k] of [['position', 'position'], ['normal', 'normal']]) {
      const a = src.attributes[k], f = new Float32Array(a.count * 3);
      for (let i = 0; i < a.count; i++) { f[i * 3] = a.getX(i); f[i * 3 + 1] = a.getY(i); f[i * 3 + 2] = a.getZ(i); }
      g.setAttribute(n, new THREE.BufferAttribute(f, 3));
    }
    if (src.attributes._fade) { const a = src.attributes._fade; g.setAttribute('fade', new THREE.BufferAttribute(Float32Array.from({ length: a.count }, (_, i) => a.getX(i)), 1)); }
    g.setIndex(new THREE.BufferAttribute(new Uint32Array(src.index.array), 1)); g.applyMatrix4(o.matrixWorld);
    geo[o.name || o.parent.name] = g;
  });
  const body = new THREE.Group(); scene.add(body);
  const parts = {}; // name -> { mesh, mat, group, base }
  const box = (n) => { geo[n].computeBoundingBox(); return geo[n].boundingBox; };
  const add = (name, g, mat, layer, pivot) => {
    const c = pivot || g.boundingBox?.getCenter(V()) || (g.computeBoundingBox(), g.boundingBox.getCenter(V()));
    g.translate(-c.x, -c.y, -c.z); const mesh = new THREE.Mesh(g, mat); mesh.position.copy(c); mesh.name = name; body.add(mesh);
    parts[name] = { mesh, mat, layer, o: 1, home: c.clone() }; return mesh;
  };
  const boxes = {}; Object.keys(geo).forEach((n) => { boxes[n] = box(n).clone(); });
  const heartC = boxes.heart.getCenter(V()); shared.uHeart.value.copy(heartC);
  for (const n of Object.keys(LOOK)) {
    if (!geo[n]) continue;
    const m = add(n, geo[n], organMaterial(...LOOK[n]), 'organs', PIVOT[n] ? boxes[PIVOT[n]].getCenter(V()) : null);
    m.castShadow = m.receiveShadow = true;
  }
  const boneNames = Object.keys(geo).filter((n) => /^(skull|mandible|teeth|spine|sternum|pelvis|ribs|clavicle|scapula|humerus|forearm|hand|femur|patella|lower_leg|foot)/.test(n));
  const bonesG = mergeGeometries(boneNames.map((n) => geo[n].clone()));
  const bonesMesh = add('bones', bonesG, organMaterial('#e6dcc8', 'bone', { relief: .8, coat: 0 }), 'skeleton'); bonesMesh.receiveShadow = true;
  add('marrow', mergeGeometries(MARROW.map((n) => geo[n].clone())), organMaterial('#d9a58c', 'marrow', { relief: 1.1, coat: .2 }), 'extra').receiveShadow = true;
  add('great_arteries', mergeGeometries([geo.aorta, geo.pulmonary_vessels]), vesselMaterial('#a8242b', '#7a1512', 1), 'vessels');
  add('great_veins', mergeGeometries([geo.vena_cava_inferior, geo.vena_cava_superior]), vesselMaterial('#263c80', '#122a66', -1), 'vessels');
  const art = ['carotid_l', 'carotid_r', ...Object.keys(geo).filter((n) => n.startsWith('arteries'))];
  const ven = [...Object.keys(geo).filter((n) => n.startsWith('veins'))];
  add('arteries', mergeGeometries(art.map((n) => geo[n])), vesselMaterial('#c22a33', '#ff4a42', 1), 'vessels');
  add('veins', mergeGeometries(ven.map((n) => geo[n])), vesselMaterial('#28428f', '#3f7dff', -1), 'vessels');
  const skinMat = skinMaterial(); add('skin', geo.skin, skinMat, 'skin'); parts.skin.mesh.renderOrder = 10;
  add('ghost', geo.ghost, skinMaterial(true), 'skin'); parts.ghost.mesh.renderOrder = 10; // second set of arms and legs, whole body only

  // ---- lab: platform, scanner rings, particles
  const lab = new THREE.Group(); scene.add(lab);
  const floorY = boxes.skin.min.y - .012;
  const glow = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, ...ADD, depthWrite: false, side: THREE.DoubleSide });
  const flat = (g, m) => { const x = new THREE.Mesh(g, m); x.rotation.x = -Math.PI / 2; x.position.y = floorY; lab.add(x); return x; };
  [[.42, .424, .8], [.50, .502, .35], [.62, .626, .5], [.86, .862, .22]].forEach(([a, b, o]) => flat(new THREE.RingGeometry(a, b, 128), glow('#4fe0f5', o)));
  const ticks = new THREE.Group(); lab.add(ticks);
  for (let i = 0; i < 72; i++) { const l = i % 6 ? .02 : .05; const t = new THREE.Mesh(new THREE.PlaneGeometry(.0025, l), glow('#4fe0f5', i % 6 ? .35 : .8)); const a = i / 72 * Math.PI * 2; t.position.set(Math.cos(a) * .56, floorY, Math.sin(a) * .56); t.rotation.set(-Math.PI / 2, 0, -a + Math.PI / 2); ticks.add(t); }
  const pool = flat(new THREE.CircleGeometry(.95, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, ...ADD, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;void main(){float r=length(u);gl_FragColor=vec4(vec3(.05,.34,.52)*pow(max(0.,1.-r),1.6)*.8,1.);}' })); pool.position.y -= .002;
  const rings = [0, 1].map((i) => { const g = new THREE.Group(); const r = .40 + i * .05; g.add(new THREE.Mesh(new THREE.TorusGeometry(r, .0022, 8, 160), glow('#7df0ff', .95)), new THREE.Mesh(new THREE.TorusGeometry(r, .009, 8, 160), glow('#2fbfe6', .18))); g.children.forEach((c) => { c.rotation.x = Math.PI / 2; }); lab.add(g); return g; });
  // Leonardo's circle and square: the square holds the standing body, the circle runs through the ground and the raised fingertips
  const ground = boxes.skin.min.y, tall = boxes.skin.max.y - ground, reach = boxes.ghost.max, circleR = (() => { const y = boxes.ghost.max.y - ground - .01, x = reach.x; return (x * x + y * y) / (2 * y); })();
  const strip = (pts, c, o) => { const m = new THREE.Mesh(new THREE.TubeGeometry(pts, 256, .0028, 6, true), glow(c, o)); m.position.set(0, ground, FRAME_Z); lab.add(m); };
  const h = tall / 2, sq = new THREE.CurvePath(); [[-h, 0], [h, 0], [h, tall], [-h, tall]].forEach(([x, y], i, a) => { const q = a[(i + 1) % 4]; sq.add(new THREE.LineCurve3(V(x, y, 0), V(q[0], q[1], 0))); });
  strip(sq, '#ffb95e', .34); strip(new THREE.CatmullRomCurve3(Array.from({ length: 96 }, (_, i) => V(Math.sin(i / 48 * Math.PI) * circleR, circleR + Math.cos(i / 48 * Math.PI) * circleR, 0)), true), '#ffb95e', .5);
  const N = 260, pp = new Float32Array(N * 3); let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) { const a = rnd() * 6.283, r = .55 + rnd() * 1.6; pp[i * 3] = Math.cos(a) * r; pp[i * 3 + 1] = rnd() * 2.1 - .1; pp[i * 3 + 2] = Math.sin(a) * r; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#7fdcf5', size: .007, transparent: true, opacity: .5, ...ADD, depthWrite: false })); lab.add(dust);

  // ---- state
  const layers = { skin: true, skeleton: true, vessels: true, organs: true };
  const st = { stop: null, roam: false, twin: false, bpm: 63, isolate: false, paused: false, reduced, inset: { l: 0, r: 0, t: 0, b: 0 }, w: 1, h: 1, scanOn: 1 };
  // Rotation runs by itself on the whole body. spinOff remembers that the visitor stopped it; organs only turn when asked.
  let tween = null, autoSpin = false, spinOff = false, dirty = true;
  const spin = (v) => { if (v !== autoSpin) { autoSpin = v; api.onSpin?.(v); } dirty = true; }, spinHere = () => !st.stop && !spinOff && !st.paused && !st.reduced;
  // Close up, dragging up or down slides along the body at the same zoom. With the whole body in view it tilts.
  let slide = 0, zoomTo = 0, spinV = 0; const close = () => camera.position.distanceTo(controls.target) < viewFor(null).d * .72;
  const tiltLock = (on) => { const a = controls.getPolarAngle(); controls.minPolarAngle = on ? a : 0; controls.maxPolarAngle = on ? a : Math.PI; };
  const settle = () => { slide = zoomTo = 0; tiltLock(false); controls._sphericalDelta?.set(0, 0, 0); controls._panOffset?.set(0, 0, 0); };
  controls.addEventListener('start', () => { tween?.kill(); tween = null; controls.enabled = true; zoomTo = 0; tiltLock(close()); spin(false); });
  const perPixel = () => 2 * camera.position.distanceTo(controls.target) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / st.h;
  const shift = (x, y, z) => { // moves the camera and what it looks at together, and keeps both beside the body
    const t = controls.target, b = boxes.skin, c = (v, a, z) => Math.max(a, Math.min(z, v)); tmp.set(c(t.x + x, b.min.x, b.max.x), c(t.y + y, b.min.y + .03, b.max.y - .03), c(t.z + z, -.15, .15)).sub(t); t.add(tmp); camera.position.add(tmp); };

  const target = (name) => {
    const p = parts[name]; const s = st.stop && STOPS[st.stop];
    if (!layers[p.layer] && p.layer !== 'extra' && !(s && s.on.includes(name))) return 0;
    if (!s || (st.roam && !st.isolate)) { // whole body
      return { skin: 1, ghost: .62, bones: .30, marrow: st.twin ? .9 : 0, arteries: .95, veins: .75, great_veins: .75, lung_l: .5, lung_r: .5, small_intestine: .8, colon: .8, stomach: .9 }[name] ?? 1;
    }
    if (s.on.includes(name)) return 1;
    if (st.isolate) return 0;
    if (name === 'ghost') return 0;
    if (name === 'skin') return .32;
    if (name === 'bones') return st.stop === 'blood' ? .16 : st.stop === 'heart' ? .05 : .08;
    if (name === 'marrow') return 0;
    if (parts[name].layer === 'vessels') return st.stop === 'bones' ? .06 : .13;
    return s.near.includes(name) ? .3 : 0;
  };
  const setO = (p, v) => {
    p.o = v; p.mesh.visible = v > .012;
    if (p.mat.uniforms?.uOpacity) p.mat.uniforms.uOpacity.value = v;
    else { p.mat.opacity = v; p.mat.depthWrite = v > .25; p.mesh.renderOrder = v > .985 ? 0 : 5; } // solid parts draw first; always transparent, because switching would recompile the shader mid-move
    p.mesh.castShadow = p.layer === 'organs' && v > .6; dirty = true;
  };
  const refresh = (dur = 1) => {
    const d = st.reduced ? 0 : dur;
    for (const n in parts) {
      const p = parts[n], v = target(n), on = !!(st.stop && STOPS[st.stop].on.includes(n));
      p.tw?.kill(); const q = { v: p.o };
      if (d) p.tw = gsap.to(q, { v, duration: d, ease: 'power2.inOut', onUpdate: () => setO(p, q.v) }); else setO(p, v);
      if (p.mat.userData.glow) gsap.to(p.mat.userData.glow, { value: on ? 1 : 0, duration: d });
    }
    const labO = st.stop && !(st.roam && !st.isolate) ? 0 : 1; // rings scan whenever the whole body is shown
    gsap.to(st, { scanOn: labO, duration: d, overwrite: true, onUpdate: () => { dirty = true; } });
  };

  const sphereOf = (id) => {
    if (!id) return new THREE.Sphere(V(0, ground + circleR, 0), circleR);
    const s = STOPS[id], b = new THREE.Box3(); (s.frame || s.on).forEach((n) => b.union(boxes[n]));
    const sz = b.getSize(V()); return new THREE.Sphere(b.getCenter(V()), Math.max(sz.x, sz.y) / 2);
  };
  const viewFor = (id) => {
    const sp = sphereOf(id), s = id ? STOPS[id] : { dir: V(0, .03, 1), fit: 1.05 };
    const vh = Math.max(120, st.h - st.inset.t - st.inset.b), vw = Math.max(120, st.w - st.inset.l - st.inset.r);
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const need = id ? sp.radius * s.fit * (st.isolate ? .82 : 1) : sp.radius * s.fit;
    const halfW = id ? need : circleR * 1.06;
    const dist = Math.max(need / tan * (st.h / vh), halfW / tan * (st.h / vw));
    return { d: dist, t: sp.center, p: sp.center.clone().addScaledVector(s.dir.clone().normalize(), dist + (id ? sp.radius * .3 : 0)) };
  };
  const applyInset = () => { back.material.uniforms.uMid.value.set((st.inset.l + (st.w - st.inset.l - st.inset.r) / 2) / st.w, .53); const x = (st.inset.r - st.inset.l) / 2, y = (st.inset.b - st.inset.t) / 2; camera.setViewOffset(st.w, st.h, x, y, st.w, st.h); };
  // the skeleton and marrow are drawn faintly on the whole body, so they need a stronger glow
  const twinGlow = (levels) => { for (const id in STOPS) for (const n of WARN[id] || []) { const u = parts[n].mat.userData.warn, v = (levels[id] || 0) * (id === 'bones' ? 2.6 : id === 'blood' ? 2 : 1); if (st.reduced) u.value = v; else gsap.to(u, { value: v, duration: .6, overwrite: true, onUpdate: () => { dirty = true; } }); } dirty = true; };
  const setRoam = (v) => { if (v === st.roam) return; st.roam = v; refresh(.7); api.onRoam?.(v); };
  const fly = (id, dur = 2.2, done) => {
    const to = viewFor(id); tween?.kill(); settle(); setRoam(false); spin(spinHere());
    const fin = () => { tween = null; controls.enabled = true; done?.(); };
    if (st.reduced || !dur) { camera.position.copy(to.p); controls.target.copy(to.t); controls.update(); camera.updateMatrixWorld(); dirty = true; fin(); return; }
    controls.enabled = false;
    const t0 = controls.target.clone(), a = new THREE.Spherical().setFromVector3(camera.position.clone().sub(t0)), b = new THREE.Spherical().setFromVector3(to.p.clone().sub(to.t));
    let dt = b.theta - a.theta; dt = ((dt + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    const far = Math.min(1.6, t0.distanceTo(to.t) * 1.5), q = { k: 0 }, cur = new THREE.Spherical();
    tween = gsap.to(q, { k: 1, duration: dur, ease: 'sine.inOut', onComplete: fin, onUpdate: () => {
      const k = q.k, r = Math.exp(THREE.MathUtils.lerp(Math.log(a.radius), Math.log(b.radius), k)) + Math.sin(Math.PI * k) * far * .35;
      cur.set(r, THREE.MathUtils.lerp(a.phi, b.phi, k), a.theta + dt * k); controls.target.lerpVectors(t0, to.t, k);
      camera.position.setFromSpherical(cur).add(controls.target); camera.lookAt(controls.target); dirty = true;
    } });
  };

  // ---- frame
  let simT = 0, tick = false, pace = 16, last = performance.now(), slow = 0, frames = 0; let beats = 0; const tmp = V(), beatAt = (t) => { const x = t % 1; const g = (c, w) => Math.exp(-Math.pow((x - c) / w, 2)); return g(.12, .055) + .55 * g(.32, .07); };
  const gone = new AbortController(), pointer = { x: 0, y: 0 }; host.addEventListener('pointermove', (e) => { const r = host.getBoundingClientRect(); pointer.x = (e.clientX - r.left) / r.width * 2 - 1; pointer.y = (e.clientY - r.top) / r.height * 2 - 1; dirty = true; }, { passive: true, signal: gone.signal });
  const held = new Map(), up = (e) => held.delete(e.pointerId);
  host.addEventListener('pointerdown', (e) => { if (e.target === renderer.domElement) held.set(e.pointerId, [e.clientY, e.button === 0 && !e.shiftKey && !e.ctrlKey && !e.metaKey]); }, { capture: true, signal: gone.signal });
  window.addEventListener('pointermove', (e) => { const h = held.get(e.pointerId); if (!h) return; const dy = e.clientY - h[0]; h[0] = e.clientY; if (h[1] && held.size === 1 && controls.minPolarAngle === controls.maxPolarAngle) slide += dy * perPixel(); }, { signal: gone.signal });
  for (const n of ['pointerup', 'pointercancel']) window.addEventListener(n, up, { signal: gone.signal });
  host.addEventListener('wheel', (e) => { e.preventDefault(); e.stopPropagation(); api.zoom(Math.exp(Math.max(-120, Math.min(120, e.deltaY * (e.deltaMode ? 30 : 1))) * (e.ctrlKey ? .008 : .0022))); }, { capture: true, passive: false, signal: gone.signal });
  const step = (dt) => {
    const moving = !st.paused && !st.reduced; if (moving) { simT += dt; beats += dt * st.bpm / 60; }
    shared.uTime.value = simT;
    const beat = moving ? beatAt(beats) : 0, br = .5 - .5 * Math.cos(simT * 1.45);
    for (const n of ['heart', 'coronary_arteries']) parts[n].mesh.scale.set(1 - beat * .045, 1 - beat * .03, 1 - beat * .045);
    for (const n of ['lung_l', 'lung_r']) parts[n].mesh.scale.set(1 + br * .022, 1 + br * .03, 1 + br * .04);
    for (const n of ['liver', 'stomach', 'spleen', 'gallbladder']) parts[n].mesh.position.y = parts[n].home.y - br * .004;
    const sy = .5 - .5 * Math.cos(simT * .42), yy = THREE.MathUtils.lerp(boxes.skin.min.y + .02, boxes.skin.max.y, sy);
    shared.uScan.value = yy; shared.uScanOn.value = st.scanOn; rings[0].position.y = yy; rings[1].position.y = THREE.MathUtils.lerp(boxes.skin.max.y, boxes.skin.min.y + .02, sy);
    lab.visible = st.scanOn > .01; lab.traverse((o) => { const m = o.material; if (m && m.opacity !== undefined && !m.isShaderMaterial) { m.userData.o ??= m.opacity; m.opacity = m.userData.o * st.scanOn; } });
    dust.rotation.y = simT * .02; ticks.rotation.y = simT * .06;
    const ease = (rate) => st.reduced ? 1 : 1 - Math.exp(-dt * rate); // same feel at any frame rate
    spinV += ((autoSpin && !tween ? .11 : 0) - spinV) * ease(3.5); if (!autoSpin && spinV < .0004) spinV = 0;
    if (!tween) {
      if (spinV) camera.position.sub(controls.target).applyAxisAngle(UP, dt * spinV).add(controls.target);
      if (zoomTo) { const l = camera.position.distanceTo(controls.target), k = ease(9), n = l * Math.pow(zoomTo / l, k); camera.position.sub(controls.target).setLength(n).add(controls.target); if (Math.abs(n / zoomTo - 1) < .001) zoomTo = 0; }
      if (slide) { const d = slide * ease(14); slide = Math.abs(slide - d) < 2e-5 ? 0 : slide - d; shift(0, d, 0); }
      controls.update(dt || null); shift(0, 0, 0);
      if (st.stop) { const sp = sphereOf(st.stop), off = Math.abs(controls.target.y - sp.center.y) / sp.radius; if (off > 1.3) setRoam(true); else if (off < .9) setRoam(false); }
    }
    // the key light trails the pointer and drifts, so highlights slide over wet surfaces
    const d = Math.max(.35, camera.position.distanceTo(controls.target));
    tmp.set(-.55 + pointer.x * .7 + Math.sin(simT * .35) * .22, .75 - pointer.y * .4, .85).multiplyScalar(d * .9).applyQuaternion(camera.quaternion);
    key.position.copy(controls.target).add(tmp); key.target.position.copy(controls.target);
    const sr = st.stop && !st.roam ? sphereOf(st.stop).radius * 1.8 : .95; const sc = key.shadow.camera; if (Math.abs(sc.right - sr) > .001) { Object.assign(sc, { left: -sr, right: sr, top: sr, bottom: -sr, near: .01, far: d * 3 }); sc.updateProjectionMatrix(); } else { sc.far = d * 3; sc.updateProjectionMatrix(); }
    tmp.set(.8, .35, -1).multiplyScalar(d).applyQuaternion(camera.quaternion); rim.position.copy(controls.target).add(tmp); rim.target.position.copy(controls.target);
  };
  const api = {
    onFrame: null, onSpin: null, onRoam: null, get roaming() { return st.roam; }, get scan() { return { y: rings[0].position.y, on: st.scanOn }; }, STOPS, renderer, camera, controls, parts,
    render(dt = 0) { step(dt); if (!dt || (tick = !tick)) renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera); api.onFrame?.(); },
    loop(now) {
      const raw = now - last; last = now; pace += (Math.min(50, raw) - pace) * .15; const dt = pace / 1000; // evened out, so one late frame is not a jump
      if (document.hidden) return;
      const moving = !st.paused && !st.reduced; const before = camera.position.x + camera.position.y + camera.position.z;
      if (!moving && !dirty && !tween && !spinV && !autoSpin && !slide && !zoomTo) { controls.update(); if (Math.abs(before - camera.position.x - camera.position.y - camera.position.z) < 1e-6) return; }
      dirty = false; api.render(dt);
      // Only a slow stretch lowers the detail, never one late frame, and never so far that the outline turns soft.
      if (++frames > 90 && raw < 400) {
        slow = slow * .98 + raw * .02; const floor = Math.min(sharp, slow > 45 ? 1.25 : 1.5);
        if (slow > 26 && ratio > floor) { ratio = Math.max(floor, ratio - .25); renderer.setPixelRatio(ratio); renderer.setSize(st.w, st.h, false); slow = 16; frames = 0; }
        else if (slow > 55 && key.shadow.mapSize.x > 512) { key.shadow.mapSize.set(512, 512); key.shadow.map?.dispose(); key.shadow.map = null; renderer.shadowMap.needsUpdate = true; slow = 16; frames = 0; }
      }
    },
    start() { renderer.setAnimationLoop(api.loop); }, stop() { renderer.setAnimationLoop(null); },
    resize(w, h, inset) { const first = st.w === 1; const changed = w !== st.w || h !== st.h; Object.assign(st, { w, h, inset }); camera.aspect = w / h; applyInset(); renderer.setSize(w, h, false); dirty = true; if (first || (changed && !tween)) fly(st.stop, 0); },
    go(id, instant) { const s = id && STOPS[id] ? id : null; st.isolate = s ? st.isolate : false; st.stop = s; refresh(instant ? 0 : 1.2); fly(s, instant ? 0 : 2.2); },
    isolate(v) { st.isolate = v && !!st.stop; refresh(.8); fly(st.stop, 1.1); return st.isolate; },
    // Twin mode: which organs glow amber (0 to 1 each), and how fast the heart beats. null returns to the normal view.
    twin(levels) { const on = !!levels; if (on !== st.twin) { st.twin = on; refresh(.8); } if (!on) st.bpm = 63; twinGlow(levels || {}); }, pulse(bpm) { st.bpm = bpm; }, get bpm() { return st.bpm; }, get beats() { return beats; },
    isolateOff() { st.isolate = false; },
    layer(n, v) { layers[n] = v; refresh(.5); }, pause(v) { st.paused = v; spin(spinHere()); },
    spin(v) { spinOff = !v; spin(v); }, get spinning() { return autoSpin; }, get stopped() { return spinOff; },
    reduce(v) { st.reduced = v; spin(spinHere()); refresh(0); if (tween) fly(st.stop, 0); dirty = true; },
    reset() { fly(st.stop, 1.4); }, zoom(f) { if (tween) return; zoomTo = THREE.MathUtils.clamp((zoomTo || camera.position.distanceTo(controls.target)) * f, controls.minDistance, controls.maxDistance); dirty = true; },
    move(k) { if (tween) return; slide += k * perPixel() * (st.h - st.inset.t - st.inset.b) * .3; spin(false); }, // 1 = towards the head, -1 = towards the feet
    turn(a) { spin(false); const o = camera.position.clone().sub(controls.target).applyAxisAngle(V(0, 1, 0), a); camera.position.copy(controls.target).add(o); dirty = true; },
    dispose() {
      gone.abort(); tween?.kill(); gsap.killTweensOf(st); renderer.setAnimationLoop(null); controls.dispose();
      for (const n in parts) { parts[n].tw?.kill(); for (const k of ['glow', 'warn']) if (parts[n].mat.userData[k]) gsap.killTweensOf(parts[n].mat.userData[k]); }
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); scene.environment.dispose(); key.shadow.map?.dispose(); renderer.dispose(); renderer.domElement.remove(); renderer.forceContextLoss();
    },
    project(v) { tmp.copy(v).project(camera); return { x: (tmp.x + 1) / 2 * st.w, y: (1 - tmp.y) / 2 * st.h }; },
    anchor(id) { return id === 'whole' ? V(0, boxes.skin.max.y - .28, .05) : id === 'blood' ? boxes.pelvis.getCenter(V()).add(V(.09, .03, 0)) : id === 'bones' ? boxes.patella_l.getCenter(V()) : id === 'kidneys' ? boxes.kidney_l.getCenter(V()) : boxes[STOPS[id].on[0]].getCenter(V()); },
    // points on the surface of the organ, one per result tag
    spots(id, n) {
      // spread over the side of the organ that faces the camera, alternating left and right
      const s = STOPS[id], names = (s.frame || s.on).slice(0, id === 'kidneys' || id === 'blood' ? 2 : id === 'bones' ? 3 : 1), out = [];
      const f = s.dir.clone().normalize(), right = V(0, 1, 0).cross(f).normalize(), up = f.clone().cross(right);
      const rows = Math.max(1, Math.ceil(n / 2));
      const pts = names.map((nm) => { const a = geo[nm].attributes.position, q = geo[nm].attributes.normal, off = parts[nm] ? parts[nm].home : V(), l = []; const v = V(), m = V(); for (let k = 0; k < a.count; k += 2) { m.fromBufferAttribute(q, k); if (m.dot(f) < .35) continue; v.fromBufferAttribute(a, k).add(off); l.push([v.dot(right), v.dot(up), v.clone()]); } return l; });
      for (let i = 0; i < n; i++) { const l = names.length > 1 ? pts[id === 'kidneys' ? 1 - i % 2 : i % names.length] : pts[0]; const xs = l.map((p) => p[0]), ys = l.map((p) => p[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        const wx = names.length > 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * (i % 2 ? .74 : .26), wy = y1 - (y1 - y0) * (.15 + .7 * (Math.floor(i / 2) + .5) / rows); let best = 1e9, hit = l[0][2]; for (const p of l) { const d = (p[0] - wx) ** 2 + (p[1] - wy) ** 2; if (d < best) { best = d; hit = p[2]; } } out.push(hit.clone()); }
      return out;
    },
    pick(x, y) {
      const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(x / st.w * 2 - 1, 1 - y / st.h * 2), camera);
      const list = Object.values(parts).filter((p) => p.mesh.visible && p.o > .04 && p.layer !== 'skin').map((p) => p.mesh);
      for (const h of r.intersectObjects(list, false)) for (const id in STOPS) if (id !== 'bones' && STOPS[id].on.includes(h.object.name) && !(st.stop && h.object.name.startsWith('ureter'))) return id;
      return null;
    },
  };
  // Draw everything once now, so no shader or model part is prepared in the middle of a camera move.
  for (const n in parts) { parts[n].mesh.visible = true; parts[n].mesh.castShadow = parts[n].layer === 'organs'; parts[n].mesh.frustumCulled = false; }
  camera.position.set(0, .9, 4); camera.lookAt(0, .9, 0); renderer.setSize(64, 64, false); renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera);
  for (const n in parts) { parts[n].mesh.frustumCulled = true; setO(parts[n], target(n)); }
  return api;
}
