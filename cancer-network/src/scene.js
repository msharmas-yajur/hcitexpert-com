// The 3D view: instanced parts, the drawing underneath, light, camera, and the way of the visitor. Shows either the map of
// the network or one of its centres. Carried over from hcitexpert.com/blueprint-clinic/ and made to take any plan.
// The opening move (straight down on the drawing with a long lens that shortens as the camera comes round) and the
// smooth keys follow Nyxera0x/blueprint (houses/courtyard/film.py), MIT licence. See LICENSE-blueprint.txt.
import { WebGLRenderer, Scene, PerspectiveCamera, Color, InstancedMesh, Mesh, BoxGeometry, CylinderGeometry, SphereGeometry, CapsuleGeometry, CircleGeometry, PlaneGeometry, MeshStandardMaterial, MeshBasicMaterial, CanvasTexture, SRGBColorSpace, DirectionalLight, HemisphereLight, Matrix4, Quaternion, Euler, Vector3, CatmullRomCurve3, PCFShadowMap, NeutralToneMapping, DynamicDrawUsage, Group } from 'three';
import { F } from './kit.js';
import { PLANS } from './plans.js';
import { pose, tintAt, smoother, clamp, schedule, TIME, framePoints, fitView } from './motion.js';
import { drawPlan, board } from './drawing.js';

const RAD = Math.PI / 180, BG = '#E9E6F5';

/** Monotone cubic through the keys: no overshoot, flat at both ends. */
function pchip(keys, t) {
  const n = keys.length; if (t <= keys[0][0]) return keys[0][1]; if (t >= keys[n - 1][0]) return keys[n - 1][1];
  const d = [], m = new Array(n).fill(0); for (let j = 0; j < n - 1; j++) d.push((keys[j + 1][1] - keys[j][1]) / (keys[j + 1][0] - keys[j][0]));
  for (let j = 1; j < n - 1; j++) if (d[j - 1] * d[j] > 0) { const a = keys[j + 1][0] - keys[j][0], b = keys[j][0] - keys[j - 1][0], w1 = 2 * a + b, w2 = a + 2 * b; m[j] = (w1 + w2) / (w1 / d[j - 1] + w2 / d[j]); }
  let i = 0; while (keys[i + 1][0] <= t) i++;
  const h = keys[i + 1][0] - keys[i][0], s = (t - keys[i][0]) / h, s2 = s * s, s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * keys[i][1] + (s3 - 2 * s2 + s) * h * m[i] + (3 * s2 - 2 * s3) * keys[i + 1][1] + (s3 - s2) * h * m[i + 1];
}
const AZ = [[1.0, 0], [4.8, -34], [11, -64], [16.5, -8], [21, 28], [24.4, 26], [27, 10]];
const EL = [[1.0, 89.9], [4.8, 50], [11, 41], [16.5, 44], [21, 25], [24.4, 25], [27, 42]];
const AZM = [[1.0, 0], [5, -22], [12, -30], [18, 10], [24, 14], [27, 0]], ELM = [[1.0, 89.9], [5, 50], [12, 42], [18, 36], [27, 46]];
const FOV = [[1.0, 9], [4.8, 33], [27, 33]];

export function createScene(canvas, { onFrame, small }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  const scene = new Scene(); scene.background = new Color(BG);
  const camera = new PerspectiveCamera(33, 1, 0.1, 900);
  const sun = new DirectionalLight('#FFF4E4', 2.5); sun.castShadow = true; sun.shadow.mapSize.set(small ? 1536 : 2560, small ? 1536 : 2560); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  scene.add(sun, sun.target, new HemisphereLight('#FFFFFF', '#B9B2DC', 1.75));

  const geo = { box: new BoxGeometry(1, 1, 1), cyl: new CylinderGeometry(0.5, 0.5, 1, small ? 16 : 24), ball: new SphereGeometry(0.5, small ? 16 : 24, small ? 12 : 16) };
  const mats = { std: new MeshStandardMaterial({ roughness: 0.82 }), glass: new MeshStandardMaterial({ roughness: 0.15, transparent: true, opacity: 0.34, depthWrite: false }), glow: new MeshBasicMaterial({ toneMapped: false }) };
  const ground = new Mesh(new PlaneGeometry(400, 400), new MeshBasicMaterial({ color: BG, toneMapped: false })); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; scene.add(ground);
  const sheetMat = new MeshStandardMaterial({ roughness: 0.95 }), sheet = new Mesh(new PlaneGeometry(1, 1), sheetMat); sheet.rotation.x = -Math.PI / 2; sheet.receiveShadow = true; scene.add(sheet);

  let vw = 1, vh = 1, dotAt = [], dotLeg = [], dotShown = -1, shift = 0; let plan, frame = { low: [], top: [] }, framed = [], batches = [], boards = [], people = new Group(), patient, dots, curve, legs, clay = new Color('#D9D7E2');
  const S = { t: 0, playing: false, roof: 0, cut: 0, roofTo: null, cutTo: null, mode: 'build', shiftTo: 0, walk: 0, walkTo: 0, eye: 1.6, dAz: 0, dEl: 0, zoom: 1, yaw: 0, pitch: 0, dirty: true, moved: true };
  const M = new Matrix4(), Q = new Quaternion(), E = new Euler(0, 0, 0, 'YXZ'), P = new Vector3(), K = new Vector3(), col = new Color(), c2 = new Color();

  const groundAt = (x, z) => plan.ground(x, z), kept = {};

  function build(id) {
    for (const b of batches) { scene.remove(b.mesh); b.mesh.dispose(); } for (const b of boards) { scene.remove(b.mesh); b.mesh.material.map.dispose(); b.mesh.material.dispose(); b.mesh.geometry.dispose(); }
    batches = []; boards = []; scene.remove(people); people = new Group(); scene.add(people);
    plan = kept[id] ??= schedule(PLANS[id]());
    const groups = {};
    for (const p of plan.parts) { p.set = 0; p.real = new Color(p.c).multiplyScalar(p.m ? 1 : p.sh); if (p.board) { const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: tex(board(p.board, Math.max(p.sx, p.sz) / p.sy)), toneMapped: false })); scene.add(m); boards.push({ p, mesh: m }); } const k = p.k + ':' + (p.m === 'glass' ? 'glass' : p.m ? 'glow' : 'std'); (groups[k] ??= []).push(p); }
    for (const k in groups) { const [g, m] = k.split(':'), list = groups[k], mesh = new InstancedMesh(geo[g], mats[m], list.length); mesh.instanceMatrix.setUsage(DynamicDrawUsage); mesh.castShadow = m === 'std'; mesh.receiveShadow = m === 'std'; mesh.frustumCulled = false; if (m === 'glass') mesh.renderOrder = 2; for (let i = 0; i < list.length; i++) mesh.setColorAt(i, clay); scene.add(mesh); batches.push({ mesh, list }); }
    frame = framePoints(plan); const r = plan.sheet; sheet.scale.set(r.x1 - r.x0, r.z1 - r.z0, 1); sheet.position.set((r.x0 + r.x1) / 2, 0, (r.z0 + r.z1) / 2); sheetMat.map?.dispose(); sheetMat.map = tex(drawPlan(plan, small ? 2048 : 3072)); sheetMat.needsUpdate = true;
    const cx = plan.W / 2, cz = plan.D / 2; const e = Math.hypot(plan.W, plan.D) / 2 + 5; sun.position.set(cx + e * 0.95, e * 2, cz + e * 1.07); sun.target.position.set(cx, 0, cz); const c = sun.shadow.camera; c.left = -e; c.right = e; c.top = e; c.bottom = -e; c.near = 1; c.far = e * 5; c.updateProjectionMatrix();
    const skin = new MeshStandardMaterial({ color: '#D9B08C', roughness: 0.8 });
    const person = (color, how) => { const g = new Group(), sit = how === 'sit', h = sit ? 0.66 : 1.4, b = new Mesh(new CapsuleGeometry(0.17, h - 0.34, 6, 18), new MeshStandardMaterial({ color, roughness: 0.8 })), d = new Mesh(new SphereGeometry(0.135, 20, 16), skin); if (how === 'lie') { b.rotation.x = Math.PI / 2; b.position.set(0, 0, 0.12); d.position.set(0, 0.04, -0.74); } else { b.position.y = (sit ? 0.47 : 0.02) + h / 2; d.position.y = (sit ? 0.47 : 0.02) + h + 0.16; } b.castShadow = d.castShadow = b.receiveShadow = true; g.add(b, d); return g; };
    for (const s of plan.staff) { const g = person(s.c, s.pose); g.position.set(s.x, F + (s.pose === 'lie' ? (s.lift ? s.lift + 0.12 : 0.8) : 0), s.z); if (s.pose === 'lie') g.rotation.y = { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 }[s.dir]; people.add(g); }
    patient = person('#EADF4A', 'stand'); if (plan.map) patient.scale.setScalar(0.85); people.add(patient);
    // the patient's way through the building, one leg between each pair of stops
    legs = plan.stops.map((s) => { const pts = s.way.map(([x, z]) => new Vector3(x, 0, z)); return new CatmullRomCurve3(pts, false, 'centripetal'); });
    const all = []; dotLeg = []; legs.forEach((l, i) => { const L = l.getLength(), k = Math.floor(L / 0.38); for (let j = 0; j < k; j++) { all.push(l.getPointAt(j / k)); dotLeg.push(i); } }); dotAt = all; dotShown = -1;
    dots?.dispose(); dots = new InstancedMesh(new CircleGeometry(plan.map ? 0.1 : Math.min(0.09, 0.04 + plan.W * 0.001), 14).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: '#4500C8', toneMapped: false }), all.length); dots.frustumCulled = false; people.add(dots);
    S.moved = S.dirty = true;
    return plan;
  }
  function tex(cv) { const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); return t; }

  function setParts() {
    const t = S.t; let landed = 0; const per = {};
    for (const p of plan.parts) if (t >= p.t1) { landed++; per[p.st] = (per[p.st] || 0) + 1; }
    const still = S.roof === 0 && S.cut === 0; // parts that wait or have come to rest need no new sums
    for (const { mesh, list } of batches) {
      let any = false;
      for (let i = 0; i < list.length; i++) {
        const p = list[i]; if (still) { const n = t < p.t0 ? 1 : t >= p.t1 + 2 && t < TIME.wave ? 2 : 0; if (n && p.set === n) continue; p.set = n; } else p.set = 0; any = true; const s = pose(p, t, S.roof, S.cut);
        if (!s) { M.makeScale(0, 0, 0); mesh.setMatrixAt(i, M); continue; }
        P.set(s.x, s.y, s.z); E.set(s.rx, s.ry, s.rz); Q.setFromEuler(E); K.set(p.sx * s.k, s.sy * s.k, p.sz * s.k); mesh.setMatrixAt(i, M.compose(P, Q, K));
        const [m, f, tint] = tintAt(p, t, plan); col.copy(clay).lerp(p.real, m); if (f > 0) col.lerp(c2.set(tint), f); mesh.setColorAt(i, col);
      }
      if (any) { mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; }
    }
    for (const { p, mesh } of boards) { const s = pose(p, t, S.roof, S.cut), on = s && tintAt(p, t, plan)[0] > 0.5; mesh.visible = !!on; if (!on) continue; const f = p.face || 's', o = (p.sx < p.sz ? p.sx : p.sz) / 2 + 0.003; mesh.position.set(s.x + (f === 'e' ? o : f === 'w' ? -o : 0), s.y, s.z + (f === 's' ? o : f === 'n' ? -o : 0)); mesh.rotation.set(0, { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 }[f], 0); mesh.scale.set(p.sx < p.sz ? p.sz : p.sx, s.sy, 1); }
    const pop = smoother((t - TIME.wave - 1.2) / 1.2); people.children.forEach((g) => { if (g !== dots && g !== patient) g.scale.setScalar(Math.max(0.001, pop)); g.visible = pop > 0; });
    renderer.shadowMap.needsUpdate = true;
    return { landed, per };
  }

  // dots on the floor: the way to this stop, and on to the next one
  function showDots(i) { if (i === dotShown) return; dotShown = i; dotAt.forEach((p, j) => { const on = dotLeg[j] === i || dotLeg[j] === i + 1; dots.setMatrixAt(j, on ? M.makeTranslation(p.x, groundAt(p.x, p.z) + 0.02, p.z) : M.makeScale(0, 0, 0)); }); dots.instanceMatrix.needsUpdate = true; }

  // ------------------------------------------------------------------ cameras: each returns a position, a direction and a field of view
  const out = { pos: new Vector3(), q: new Quaternion(), fov: 33 }, a = new Vector3(), b = new Vector3(), up = new Vector3();
  const aim = (from, to, u) => { M.lookAt(from, to, u); out.q.setFromRotationMatrix(M); };
  function orbit(az, el, r, tx, ty, tz, fov) {
    el = clamp(el + S.dEl, 8, 89.9); az = (az + S.dAz) * RAD; const e = el * RAD; r *= S.zoom;
    b.set(tx, ty, tz); out.pos.set(tx + r * Math.cos(e) * Math.sin(az), ty + r * Math.sin(e), tz + r * Math.cos(e) * Math.cos(az)); out.fov = fov;
    const k = smoother((90 - el) / 25); up.set(0, 0, -1).applyAxisAngle(a.set(0, 1, 0), az).lerp(a.set(0, 1, 0), k).normalize(); aim(out.pos, b, up);
  }
  const wide = () => { const asp = camera.aspect; return asp >= 1.7 ? 1 : (1.7 / asp) ** 0.86; };
  // the building seen from outside: the direction is scripted, the distance is whatever keeps the whole sheet, building and trees in the picture
  const X = new Vector3(), Y = new Vector3(), Z = new Vector3();
  // the upper floors count only while they are there, so the picture is closer before they land and after they lift away
  function reach(t) { const h = (plan.rise || 0) * smoother((t - 17) / 2.2) * (1 - smoother(S.roof)); framed = frame.low.concat(frame.top.map(([x, y, z]) => [x, y > 4.5 ? y - 1 + h : 1, z])); return framed; }
  function buildCam(t) {
    const fov = Math.exp(pchip(FOV.map(([k, v]) => [k, Math.log(v)]), t)), th = Math.tan(fov * RAD / 2), pad = vw < 760 ? 10 : 26;
    orbit(pchip(plan.map ? AZM : AZ, t), pchip(plan.map ? ELM : EL, t), 10, 0, 0, 0, fov);
    X.set(1, 0, 0).applyQuaternion(out.q); Y.set(0, 1, 0).applyQuaternion(out.q); Z.set(0, 0, -1).applyQuaternion(out.q);
    const [x, y, z] = fitView(reach(t), X, Y, Z, th * camera.aspect * (1 - 2 * (Math.abs(shift) + pad) / vw), th * (1 - 2 * pad / vh));
    const mid = plan.W / 2 * Z.x + F * Z.y + plan.D / 2 * Z.z; // moving closer goes towards the middle of the building
    out.pos.set(0, 0, 0).addScaledVector(X, x).addScaledVector(Y, y).addScaledVector(Z, mid - (mid - z) * S.zoom);
  }
  function legAt(w) { const i = clamp(Math.ceil(w - 1e-6), 0, legs.length - 1), u = i === 0 ? 1 : clamp(w - (i - 1)); return [i, u]; }
  function walker(w, target) { const [i, u] = legAt(w), p = legs[i].getPointAt(clamp(u, 0, 1)); target.set(p.x, groundAt(p.x, p.z), p.z); return [i, u]; }
  const yawOf = (x, z) => Math.atan2(-x, -z), turn = (from, to, k) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * k;
  const lookFrom = (i) => { const s = plan.stops[i], g = groundAt(...s.at); const dx = s.look[0] - s.at[0], dz = s.look[2] - s.at[1]; return [yawOf(dx, dz), Math.atan2(F + s.look[1] - g - S.eye, Math.hypot(dx, dz))]; };
  function eyeCam() {
    const [i, u] = walker(S.walk, out.pos); out.pos.y += S.eye;
    let yaw, pitch;
    if (u >= 1 || i === 0) [yaw, pitch] = lookFrom(i);
    else { const d = legs[i].getTangentAt(clamp(u, 0.001, 0.999)), ahead = yawOf(d.x, d.z), A = lookFrom(i - 1), B = lookFrom(i), k0 = smoother(u / 0.22), k1 = smoother((u - 0.7) / 0.3); yaw = turn(turn(A[0], ahead, k0), B[0], k1); pitch = (A[1] * (1 - k0) - 0.06 * k0) * (1 - k1) + B[1] * k1; }
    E.set(clamp(pitch + S.pitch, -1.2, 1.2), yaw + S.yaw, 0); out.q.setFromEuler(E); out.fov = camera.aspect < 1 ? 78 : 62;
  }
  const lerpStop = (i) => plan.stops[clamp(i, 0, plan.stops.length - 1)].up;
  function stopCam() {
    const i = Math.floor(S.walk), u = smoother(S.walk - i), A = lerpStop(i), B = lerpStop(i + 1), m = (x, y) => x + (y - x) * u, k = wide() ** 0.7 * (1.1 + 0.14 * clamp(1 - S.walk)), hop = Math.sin(Math.PI * u) * 3;
    orbit(m(A.az, B.az), m(A.el, B.el), (m(A.r, B.r) + hop) * k, m(A.t[0], B.t[0]), (plan.map ? 0 : F) + m(A.t[1], B.t[1]), m(A.t[2], B.t[2]), 38);
  }
  const cur = { pos: new Vector3(), q: new Quaternion(), fov: 33 }, from = { pos: new Vector3(), q: new Quaternion(), fov: 33 }; let blend = 1;
  function cutTo(sec = 1.3) { from.pos.copy(cur.pos); from.q.copy(cur.q); from.fov = cur.fov; blend = 0; blendSec = sec; S.dirty = true; } let blendSec = 1.3;

  function placeCamera(dt) {
    if (S.mode === 'eye') eyeCam(); else if (S.mode === 'stops') stopCam(); else if (S.mode === 'plan') buildCam(0); else buildCam(S.t);
    if (blend < 1) { blend = Math.min(1, blend + dt / blendSec); const k = smoother(blend); cur.pos.lerpVectors(from.pos, out.pos, k); cur.q.slerpQuaternions(from.q, out.q, k); cur.fov = from.fov + (out.fov - from.fov) * k; S.dirty = true; } else { cur.pos.copy(out.pos); cur.q.copy(out.q); cur.fov = out.fov; }
    camera.position.copy(cur.pos); camera.quaternion.copy(cur.q); if (Math.abs(camera.fov - cur.fov) > 1e-4) { camera.fov = cur.fov; } camera.near = S.mode === 'eye' ? 0.08 : Math.max(0.3, cur.pos.y * 0.02);
    // the picture moves aside for the panel that lies over it
    if (Math.abs(S.shiftTo - shift) > 0.3) { shift += (S.shiftTo - shift) * Math.min(1, dt * 5); S.dirty = true; } else shift = S.shiftTo;
    if (shift) camera.setViewOffset(vw, vh, -shift, 0, vw, vh); else if (camera.view) camera.clearViewOffset(); camera.updateProjectionMatrix();
  }

  const ease = (key, to, rate, dt) => { if (to === null || Math.abs(S[key] - to) < 1e-4) return; const d = Math.sign(to - S[key]) * dt * rate; S[key] = Math.abs(to - S[key]) <= Math.abs(d) ? to : S[key] + d; S.moved = true; };
  let info = { landed: 0, per: {} };
  function step(dt) {
    if (S.playing) { S.t = Math.min(TIME.end, S.t + dt); S.moved = true; if (S.mode === 'build') { S.roof = smooth01((S.t - TIME.lift) / 1.3); S.cut = smooth01((S.t - TIME.lift - 0.8) / 1.3); S.roofTo = S.cutTo = null; } if (S.t >= TIME.end) S.playing = false; }
    ease('roof', S.roofTo, 0.8, dt); ease('cut', S.cutTo, 0.9, dt);
    if (S.walk !== S.walkTo) { const i = legAt(S.walkTo > S.walk ? S.walk + 1e-4 : S.walk - 1e-4)[0], L = legs[Math.max(1, i)].getLength(), sp = (S.mode === 'eye' ? 2.2 : plan.map ? 5.5 : 5.5) / Math.max(1.5, L) * (Math.abs(S.walkTo - S.walk) > 1.01 ? 3 : 1), d = Math.min(dt * sp, Math.abs(S.walkTo - S.walk)) * Math.sign(S.walkTo - S.walk); S.walk = Math.abs(S.walkTo - S.walk) < 1e-3 ? S.walkTo : S.walk + d; S.dirty = true; renderer.shadowMap.needsUpdate = true; }
    if (S.moved) { info = setParts(); S.dirty = true; S.moved = false; }
    if (!S.dirty) return false;
    S.dirty = false;
    const visit = S.mode === 'stops' || S.mode === 'eye'; patient.visible = S.mode === 'stops'; dots.visible = visit; if (visit) showDots(Math.max(0, Math.ceil(S.walkTo))); if (patient.visible) { const [i, u] = walker(S.walk, P); patient.position.copy(P); }
    placeCamera(dt); renderer.render(scene, camera); onFrame(info); if (S.shiftTo !== shift) S.dirty = true; return true;
  }
  const smooth01 = (x) => clamp(x);
  function resize(w, h, dpr) { vw = w; vh = h; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); camera.aspect = w / h; S.dirty = true; }
  const v = new Vector3();
  function project(x, y, z, w, h) { v.set(x, y, z).project(camera); return v.z > 1 ? null : [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h]; }
  const warm = () => renderer.compile(scene, camera);
  const settle = () => { blend = 1; shift = S.shiftTo; }; // no glide when another plan opens
  return { S, build, settle, step, resize, project, cutTo, warm, get plan() { return plan; }, get legs() { return legs; }, groundAt, renderer, camera };
}
