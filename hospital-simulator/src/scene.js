// The stage: light, camera, everyone in their place at time t, the marks round whoever is selected, and the sparks that carry the record.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { C, person, bedModel, vehicle, trolleyModel, sampleModel, solid } from './models.js';
import { buildPlace } from './building.js';
import { MOVERS, ROOMS, ENTRIES, COPIES, FLIGHT, HUB, INSURER, night, shot, clamp, lerp, smooth } from './data.js';

const AZ = 0.5, EL = 0.72, FOV = 20, BLUE = '#4500c8';
const DAY = { bg: new THREE.Color('#dcd8f5'), sun: new THREE.Color('#fff6ea'), sky: new THREE.Color('#f6f4ff'), low: new THREE.Color('#c9c0ea') };
const DARK = { bg: new THREE.Color('#2a1f63'), sun: new THREE.Color('#8f9dff'), sky: new THREE.Color('#6f68c9'), low: new THREE.Color('#3a2c80') };
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export function createScene(canvas, { low = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 0.9; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 5, 600);
  scene.background = DAY.bg.clone(); scene.fog = new THREE.Fog(DAY.bg.clone(), 150, 330);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  const hemi = new THREE.HemisphereLight(DAY.sky, DAY.low, 1), sun = new THREE.DirectionalLight(DAY.sun, 2.4); scene.add(hemi, sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(low ? 2048 : 4096, low ? 2048 : 4096); Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 40, bottom: -40, near: 5, far: 170 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04; sun.shadow.radius = 3.5; sun.position.set(-34, 62, 30);

  const place = buildPlace(); scene.add(place.group);
  { // soft contact shadows: the footprints of the walls and the furniture, blurred and laid on the floor
    const [x0, z0, w, d] = [-33, -18, 66, 36], S = 10, W = w * S, H = d * S; let a = new Float32Array(W * H), b = new Float32Array(W * H);
    for (const f of place.prints) { const c = Math.cos(f.ry), n = Math.sin(f.ry), r = Math.hypot(f.w, f.d) / 2; for (let i = Math.max(0, Math.floor((f.x - r - x0) * S)); i < Math.min(W, (f.x + r - x0) * S); i++) for (let j = Math.max(0, Math.floor((f.z - r - z0) * S)); j < Math.min(H, (f.z + r - z0) * S); j++) { const u = (i + 0.5) / S + x0 - f.x, v = (j + 0.5) / S + z0 - f.z; if (Math.abs(u * c - v * n) < f.w / 2 && Math.abs(u * n + v * c) < f.d / 2) a[j * W + i] = Math.max(a[j * W + i], f.k); } }
    const blur = (src, dst, step, len, lines, next, R) => { for (let l = 0; l < lines; l++) { let sum = 0; const o = l * next; for (let i = -R; i < len; i++) { if (i + R < len) sum += src[o + (i + R) * step]; if (i - R - 1 >= 0) sum -= src[o + (i - R - 1) * step]; if (i >= 0) dst[o + i * step] = sum / (2 * R + 1); } } };
    const mix = new Float32Array(W * H); for (const [R, k] of [[2, 0.55], [6, 0.75]]) { let u = a.slice(), v = b; for (let n = 0; n < 2; n++) { blur(u, v, 1, W, H, W, R); blur(v, u, W, H, W, 1, R); } for (let i = 0; i < mix.length; i++) mix[i] += u[i] * k; }
    const px = new Uint8Array(W * H * 4); for (let i = 0; i < mix.length; i++) { px[4 * i] = 46; px[4 * i + 1] = 24; px[4 * i + 2] = 120; px[4 * i + 3] = Math.min(170, mix[i] * 165); }
    const tx = new THREE.DataTexture(px, W, H); tx.colorSpace = THREE.SRGBColorSpace; tx.magFilter = tx.minFilter = THREE.LinearFilter; tx.flipY = false; tx.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, fog: false })); m.position.set(x0 + w / 2, 0.066, z0 + d / 2); m.scale.z = -1; m.material.side = THREE.DoubleSide; m.renderOrder = 1; scene.add(m);
  }

  // pools of warm light on the floor at night
  const disc = (stops) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 2, 64, 64, 64); stops.forEach(([a, s]) => r.addColorStop(a, s)); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const lampMat = new THREE.MeshBasicMaterial({ map: disc([[0, 'rgba(255,226,160,1)'], [0.5, 'rgba(255,205,130,.42)'], [1, 'rgba(255,200,120,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false });
  const lamps = new THREE.Group(); const lamp = (x, z, w, d) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), lampMat); m.position.set(x, 0.075, z); lamps.add(m); };
  for (const r of ROOMS) { const w = r.x[1] - r.x[0], d = r.z[1] - r.z[0], n = Math.max(1, Math.round(w / 8)); for (let i = 0; i < n; i++) lamp(r.x[0] + w * (i + 0.5) / n, (r.z[0] + r.z[1]) / 2, w / n, d); } for (let x = -21; x < 26; x += 10.4) lamp(x, -2.25, 10, 4.4); for (let x = -30; x < 40; x += 14) lamp(x, 18.4, 9, 6); lamp(-2.5, 13, 7, 6); scene.add(lamps);

  // movers
  const blobMat = new THREE.MeshBasicMaterial({ map: disc([[0, 'rgba(40,20,110,.5)'], [0.45, 'rgba(40,20,110,.26)'], [1, 'rgba(40,20,110,0)']]), transparent: true, depthWrite: false }), blobGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const size = { ambulance: [3, 5.6, 2.4], auto: [2, 3.1, 1.9], car: [2.5, 4.4, 1.5], car2: [2.5, 4.4, 1.5], bed: [1.5, 2.8, 1.2], trolley: [1, 0.8, 1] }, objs = {};
  for (const [id, m] of Object.entries(MOVERS)) {
    const g = new THREE.Group(), body = m.kind === 'bed' ? bedModel(id === 'bed' ? { rails: C.gold } : { blanket: C.light, sleeper: 1 }) : m.kind === 'trolley' ? trolleyModel() : size[m.kind] ? vehicle(m.kind) : person(m.kind); g.add(body);
    const s = size[m.kind] || [1.15, 1.15, 1.65], blob = new THREE.Mesh(blobGeo, blobMat); blob.scale.set(s[0], 1, s[1]); blob.position.y = 0.022; g.add(blob); g.userData = { id, h: s[2], w: s[0] * 0.72, d: s[1] * 0.8, body, blob }; scene.add(g); objs[id] = g;
  }
  { const b = bedModel({ blanket: C.yellow, rails: C.gold }); b.visible = false; objs.bed.add(b); objs.bed.userData.made = b; }
  const sample = sampleModel(); sample.position.set(0, 0.62, 0.36); objs.runner.add(sample);
  const beacon = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 0.3), new THREE.MeshBasicMaterial({ color: '#5f8bff', toneMapped: false })); beacon.position.set(0, 2.4, 0.5); objs.ambulance.add(beacon);
  // the CT ring's light, the theatre lamp's beam
  const ct = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 8, 48), new THREE.MeshBasicMaterial({ color: '#7fd6ff', transparent: true, toneMapped: false })); ct.position.set(-20, 1.24, -11.06); scene.add(ct);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.7, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#fff3b8', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false })); beam.position.set(7.4, 1.48, -9.75); scene.add(beam);

  // selection: a box round the chosen one, a ring under them, their route on the floor
  const markMat = new THREE.MeshBasicMaterial({ color: BLUE, toneMapped: false, transparent: true }), box = new THREE.Group(), bar = new THREE.BoxGeometry(1, 1, 1), bars = Array.from({ length: 12 }, () => { const b = new THREE.Mesh(bar, markMat); box.add(b); return b; }); scene.add(box);
  const fit = (w, h, d) => { const r = 0.028; let n = 0; for (const a of [-1, 1]) for (const b of [-1, 1]) { bars[n].scale.set(w, r, r); bars[n++].position.set(0, h / 2 + a * h / 2, b * d / 2); bars[n].scale.set(r, h, r); bars[n++].position.set(a * w / 2, h / 2, b * d / 2); bars[n].scale.set(r, r, d); bars[n++].position.set(a * w / 2, h / 2 + b * h / 2, 0); } };
  const ringMat = new THREE.MeshBasicMaterial({ map: disc([[0, 'rgba(69,0,200,.0)'], [0.42, 'rgba(69,0,200,.10)'], [0.8, 'rgba(69,0,200,.5)'], [0.86, 'rgba(69,0,200,.0)'], [1, 'rgba(69,0,200,0)']]), transparent: true, depthWrite: false }), ring = new THREE.Mesh(blobGeo, ringMat); scene.add(ring);
  const N = 90, routeGeo = new THREE.BufferGeometry(); routeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3)); { const ix = []; for (let i = 1; i < N; i++) ix.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i); routeGeo.setIndex(ix); }
  const routeMat = new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }), route = new THREE.Mesh(routeGeo, routeMat), pin = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.03, 24), routeMat); route.frustumCulled = false; scene.add(route, pin);
  const drawRoute = (leg, s) => { route.visible = pin.visible = !!leg && leg.path.len - s > 0.6; if (!route.visible) return; const a = routeGeo.attributes.position, w = 0.11; for (let i = 0; i < N; i++) { const u = lerp(s, leg.path.len, i / (N - 1)), p = leg.path.at(u), n = leg.path.at(u + 0.1), o = leg.path.at(u - 0.1), l = Math.hypot(n.x - o.x, n.z - o.z) || 1, nx = -(n.z - o.z) / l * w, nz = (n.x - o.x) / l * w; a.setXYZ(2 * i, p.x + nx, 0.085, p.z + nz); a.setXYZ(2 * i + 1, p.x - nx, 0.085, p.z - nz); } a.needsUpdate = true; const e = leg.path.at(leg.path.len); pin.position.set(e.x, 0.085, e.z); };

  // the record's sparks
  const spark = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 12, 10), new THREE.MeshBasicMaterial({ toneMapped: false }), 40); spark.frustumCulled = false; scene.add(spark);
  const m4 = new THREE.Matrix4(), hot = new THREE.Color('#5b14ff'), warm = new THREE.Color('#f1d92e'), tmp = new THREE.Color();
  const spot = (w, t) => (w === 'insurer' ? V(...INSURER) : w === 'hub' ? V(...HUB) : w === 'meera' ? (() => { const p = MOVERS.meera.get(t); return V(p.x, 1.1, p.z); })() : V(w[0], 1.2, w[1]));
  const flights = [...ENTRIES.flatMap((e) => (e.to === 'insurer' ? [{ ...e, to: 'hub' }, { ...e, gold: 1 }] : [{ ...e, to: 'hub' }])), ...COPIES.map((e) => ({ ...e, gold: 1 }))];

  const pose = {}, ray = V();
  function place_(t) {
    for (const [id, g] of Object.entries(objs)) {
      const p = pose[id] = MOVERS[id].get(t), u = g.userData; g.visible = !p.hidden; if (p.hidden) continue;
      g.position.set(p.x, 0.05, p.z); g.rotation.y = p.a; const isPerson = !size[MOVERS[id].kind];
      if (isPerson) {
        const seat = MOVERS[id].seated || (MOVERS[id].sits && t >= MOVERS[id].sits[0] && t < MOVERS[id].sits[1]) ? 1 : p.sit || 0, step = p.v ? Math.abs(Math.sin(p.s * 2.6)) : 0;
        u.body.position.set(0, step * 0.07 + seat * 0.1, 0); u.body.rotation.set(p.v ? 0.07 : 0, 0, p.v ? Math.sin(p.s * 2.6) * 0.045 : Math.sin(t * 1.3 + p.x) * 0.012); u.body.scale.y = 1 - seat * 0.12;
        if (p.lying) { const k = p.lying; g.position.y = 0.05 + k * 0.93 + Math.sin(k * Math.PI) * 0.35; u.body.rotation.set(-k * Math.PI / 2, 0, 0); u.body.position.set(0, 0, k * 0.62); u.body.scale.set(1, 1, lerp(1, 0.7, k)); u.blob.visible = k < 0.5; } else { u.body.scale.x = u.body.scale.z = 1; u.blob.visible = true; }
      }
    }
    const m = pose.meera, inBed = m.lying === 1; objs.bed.userData.body.visible = !inBed; objs.bed.userData.made.visible = inBed;
    const c = MOVERS.runner.carries; sample.visible = t >= c[0] && t < c[1];
    place.bay2.visible = t < 71.4; place.bay2empty.visible = !place.bay2.visible;
    beacon.material.color.set(Math.sin(t * 16) > 0 ? '#5f8bff' : '#e8efff');
    const scan = t > 51 && t < 56.4; ct.visible = scan; ct.scale.setScalar(1 + 0.02 * Math.sin(t * 20)); ct.material.opacity = 0.65 + 0.35 * Math.sin(t * 14);
    beam.material.opacity = 0.2 * smooth((t - 80) / 1.2) * (1 - smooth((t - 90) / 1));
    let n = 0; for (const f of flights) { const k = (t - f.t) / FLIGHT; if (k <= 0 || k >= 1) continue; const a = spot(f.from, t), b = spot(f.to, t), hgt = 2.6 + a.distanceTo(b) * 0.14; for (let i = 0; i < 6; i++) { const j = smooth(clamp(k - i * 0.022)); ray.lerpVectors(a, b, j); ray.y += Math.sin(j * Math.PI) * hgt; const s = (1 - i * 0.14) * Math.min(1, k * 8, (1 - k) * 8 + 0.3); m4.makeScale(s, s, s).setPosition(ray); spark.setMatrixAt(n, m4); spark.setColorAt(n++, tmp.copy(f.gold ? warm : hot)); } }
    spark.count = n; spark.instanceMatrix.needsUpdate = true; if (spark.instanceColor) spark.instanceColor.needsUpdate = true;
    const k = night(t); scene.background.lerpColors(DAY.bg, DARK.bg, k); scene.fog.color.copy(scene.background); sun.color.lerpColors(DAY.sun, DARK.sun, k); sun.intensity = lerp(2.5, 0.7, k); hemi.color.lerpColors(DAY.sky, DARK.sky, k); hemi.groundColor.lerpColors(DAY.low, DARK.low, k); hemi.intensity = lerp(0.82, 1.2, k); scene.environmentIntensity = lerp(0.36, 0.17, k); lampMat.opacity = 0.5 * k; lamps.visible = k > 0.01;
  }

  // camera: one angle for the whole day. It only pans and zooms.
  const cam = { x: -2.5, z: 14, d: 42, tx: -2.5, tz: 14, td: 42, sx: 0, sy: 0 }, dim = { w: 1, h: 1, near: 40, wide: 110, need: () => 40 };
  const dir = V(Math.cos(EL) * Math.sin(AZ), Math.sin(EL), Math.cos(EL) * Math.cos(AZ));
  const state = { select: 'meera', follow: true, showRoute: true };
  // the whole of a room, walls included, inside the free part of the screen
  const frame = (r) => { const w = r.x[1] - r.x[0], d = r.z[1] - r.z[0]; cam.tx = (r.x[0] + r.x[1]) / 2; cam.tz = (r.z[0] + r.z[1]) / 2; cam.td = Math.max(dim.near * 0.95, dim.need(w * Math.cos(AZ) + d * Math.sin(AZ) + 1.6, (w * Math.sin(AZ) + d * Math.cos(AZ)) * Math.sin(EL) + 3)); };
  function aim(t) { // where the camera would like to be when it follows the story
    if (!state.follow) return; const [, who, k] = state.select === 'meera' ? shot(t) : [0, state.select, 1], r = ROOMS.find((o) => o.id === who);
    if (Array.isArray(who)) { [cam.tx, cam.tz] = who; cam.td = dim.near * k; } else if (who === 'wide') { cam.tx = 3; cam.tz = -3; cam.td = dim.wide; } else if (r) frame(r); else { const p = pose[who]; if (!p.hidden) { const o = ROOMS.find((q) => p.x > q.x[0] && p.x < q.x[1] && p.z > q.z[0] && p.z < q.z[1]); if (o) frame(o); else { cam.tx = p.x; cam.tz = p.z; cam.td = dim.near * k * (p.x > 28 || p.x < -30 ? 1.3 : 1); } } }
  }
  let quality = low ? 1 : 2, pr = 1;
  function setQuality(n) { quality = n; resize(dim.w, dim.h); }
  function resize(w, h, inset) {
    if (inset) { cam.sx = inset.sx; cam.sy = inset.sy; dim.free = inset; } dim.w = Math.max(1, w); dim.h = Math.max(1, h); const fw = Math.max(200, dim.free?.w || w), fh = Math.max(200, dim.free?.h || h);
    pr = Math.min(devicePixelRatio || 1, quality === 2 ? 2 : quality === 1 ? 1.75 : 1); renderer.setPixelRatio(pr); renderer.setSize(dim.w, dim.h, false); camera.aspect = dim.w / dim.h; camera.updateProjectionMatrix();
    // distance at which a given width and height of floor fits in the free part of the screen
    const unit = 2 * Math.tan(FOV * Math.PI / 360) / dim.h, need = (fwid, fhei) => Math.max(fwid / (unit * fw), fhei / (unit * fh)); dim.need = need; dim.near = clamp(need(15, 13), 36, 110); dim.wide = clamp(need(72, 43), 80, 340); dim.max = dim.wide * 1.08;
  }
  const look = () => { camera.position.set(cam.x + dir.x * cam.d, 0.8 + dir.y * cam.d, cam.z + dir.z * cam.d); camera.lookAt(cam.x, 0.8, cam.z); camera.setViewOffset(dim.w, dim.h, -cam.sx, -cam.sy, dim.w, dim.h); camera.updateMatrixWorld(); };
  function render(t, dt, snap) {
    place_(t); aim(t); const k = snap ? 1 : 1 - Math.exp(-dt * (state.follow ? 2.6 : 9)); cam.x += (cam.tx - cam.x) * k; cam.z += (cam.tz - cam.z) * k; cam.d += (cam.td - cam.d) * (snap ? 1 : 1 - Math.exp(-dt * (state.follow ? 1.5 : 9))); scene.fog.near = cam.d + 62; scene.fog.far = cam.d + 190; look();
    const id = state.select, p = pose[id], g = objs[id]; box.visible = ring.visible = !!p && !p.hidden; if (box.visible) { const host = p.lying === 1 ? objs.bed : g, u = host.userData; box.position.copy(host.position); box.position.y = 0.07; box.rotation.y = host.rotation.y; const key = u.id; if (box.userData.key !== key) { box.userData.key = key; fit(u.w, u.h, u.d); } ring.position.set(p.x, 0.08, p.z); const s = Math.max(u.w, u.d) * 1.9 * (1 + 0.04 * Math.sin(t * 4)); ring.scale.set(s, 1, s); }
    drawRoute(box.visible && (p.leg || (p.holding && pose.bed.leg)), p.leg ? p.s : pose.bed.s); routeMat.opacity = night(t) > 0.5 ? 0.9 : 0.5; const mc = night(t) > 0.5 ? '#c9b6ff' : BLUE; markMat.color.set(mc); routeMat.color.set(mc);
    renderer.render(scene, camera);
  }
  const pv = V(); const project = (x, y, z) => { pv.set(x, y, z).project(camera); return [(pv.x * 0.5 + 0.5) * dim.w, (-pv.y * 0.5 + 0.5) * dim.h, pv.z < 1]; };
  // the point of the floor under a place on the screen
  const floor = (sx, sy) => { pv.set((sx / dim.w) * 2 - 1, 1 - (sy / dim.h) * 2, 0.5).unproject(camera).sub(camera.position); const k = -camera.position.y / pv.y; return [camera.position.x + pv.x * k, camera.position.z + pv.z * k]; };
  const pick = (sx, sy) => { let best = null, far = 30; for (const id in pose) { const p = pose[id]; if (p.hidden || !MOVERS[id].says || (id === 'meera' ? false : id === 'bed')) continue; const u = objs[id].userData, [x, y] = project(p.x, u.h * 0.55, p.z), [, y2] = project(p.x, u.h, p.z), r = Math.max(cam.d > dim.near * 1.6 ? 8 : 16, Math.abs(y - y2) * 1.5) * (id === 'meera' ? 1.15 : 1), d = Math.hypot(x - sx, y - sy); if (d < r && d < far + (id === 'meera' ? 8 : 0)) { best = id; far = d; } } if (best) return { mover: best }; const [x, z] = floor(sx, sy), r = ROOMS.find((o) => x > o.x[0] && x < o.x[1] && z > o.z[0] && z < o.z[1]); return r ? { room: r.id } : {}; };
  const pan = (a, b) => { const [x0, z0] = floor(...a), [x1, z1] = floor(...b); state.follow = false; cam.tx = cam.x = clamp(cam.x + x0 - x1, -34, 38); cam.tz = cam.z = clamp(cam.z + z0 - z1, -20, 24); };
  const zoom = (f) => { cam.td = clamp(cam.td * f, 24, dim.max); };
  const goRoom = (id) => { const r = ROOMS.find((o) => o.id === id); state.follow = false; frame(r); };
  const goWide = () => { state.follow = false; cam.tx = 2; cam.tz = -1; cam.td = dim.wide; };
  setQuality(quality);
  return { render, resize, project, pick, pan, zoom, goRoom, goWide, state, pose, cam, dim, renderer, setQuality, get quality() { return quality; }, compile: () => renderer.compileAsync(scene, camera), height: (id) => objs[id].userData.h };
}
