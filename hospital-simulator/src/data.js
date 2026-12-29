// The hospital as plain data: rooms, walls, who moves where and when, and what each step writes to the record.
// No 3D and no page code here, so scripts/check.mjs can test it on its own.
// Units are toy metres. x runs left to right, z runs from the back wall towards the road. Times (t) are film seconds.
// Everything is a pure function of t: any second can be drawn on its own, in any order.

export const DUR = 151;
const { PI } = Math, Q = PI / 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (x) => { const u = clamp(x); return u * u * (3 - 2 * u); };

// ---------------------------------------------------------------- the building
export const ROOMS = [
  { id: 'imaging', name: 'Imaging', x: [-26, -14], z: [-14, -4.5], about: 'CT and ultrasound. Its pictures and its written report are two separate entries in the record.' },
  { id: 'lab', name: 'Laboratory', x: [-14, -5], z: [-14, -4.5], about: 'Blood samples arrive by hand and leave as numbers.' },
  { id: 'records', name: 'Records', x: [-5, 1], z: [-14, -4.5], about: 'The servers that hold the hospital record. Every blue spark on the map ends up here.' },
  { id: 'theatre', name: 'Operating theatre', x: [1, 14], z: [-14, -4.5], about: 'One operating table, a surgeon, an assistant and an anaesthetist.' },
  { id: 'recovery', name: 'Recovery', x: [14, 26], z: [-14, -4.5], about: 'Where people wake up after an operation.' },
  { id: 'emergency', name: 'Emergency', x: [-26, -8], z: [0, 11], about: 'Triage by the entrance and three bays. The ambulance door is at the front.' },
  { id: 'reception', name: 'Reception', x: [-8, 3], z: [0, 11], about: 'The front desk, the insurance desk and the waiting area.' },
  { id: 'pharmacy', name: 'Pharmacy', x: [3, 10], z: [0, 11], about: 'Medicines for the ward, and for people going home.' },
  { id: 'ward', name: 'Ward', x: [10, 26], z: [0, 11], about: 'Four beds and a nurses\u2019 station.' },
];
// dir: the axis the wall runs along; at: its place on the other axis; gaps: doorways; counter: an opening nobody walks through
export const WALLS = [
  { dir: 'x', at: -14, from: -26, to: 26, h: 2.3 },
  { dir: 'z', at: -26, from: -14, to: 11, h: 2.3 },
  { dir: 'x', at: -4.5, from: -26, to: 26, h: 1.35, gaps: [[-21.7, -18.3], [-10.6, -8.4], [-3, -1], [5.8, 9.2], [18.3, 21.7]] },
  { dir: 'x', at: 0, from: -26, to: 26, h: 1.35, gaps: [[-13.7, -10.3], [-4.7, -0.3], [6.4, 8.6], [16.3, 19.7]] },
  { dir: 'x', at: 11, from: -26, to: 26, h: 0.62, gaps: [[-23.9, -20.1], [-4.7, -0.3]] },
  { dir: 'z', at: 26, from: -14, to: 11, h: 0.62 },
  { dir: 'z', at: -14, from: -14, to: -4.5, h: 1.35 }, { dir: 'z', at: -5, from: -14, to: -4.5, h: 1.35 },
  { dir: 'z', at: 1, from: -14, to: -4.5, h: 1.35 }, { dir: 'z', at: 14, from: -14, to: -4.5, h: 1.35 },
  { dir: 'z', at: -8, from: 0, to: 11, h: 1.35, gaps: [[5.6, 9.2]] },
  { dir: 'z', at: 3, from: 0, to: 11, h: 1.35, counter: [2.2, 5.4] },
  { dir: 'z', at: 10, from: 0, to: 11, h: 1.35 },
];

// ---------------------------------------------------------------- paths
// A path goes through points [x, z] or [x, z, yaw], with its corners rounded. at(s) gives the place after s metres.
function makePath(pts, r = 0.9) {
  const out = [], push = (x, z, a) => out.push({ x, z, a });
  pts.forEach((p, i) => {
    if (i === 0 || i === pts.length - 1) return push(...p);
    const cut = (q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); const k = Math.min(r / d, 0.48); return [lerp(p[0], q[0], k), lerp(p[1], q[1], k), p[2] === undefined ? undefined : lerp(p[2], q[2], k)]; };
    const a = cut(pts[i - 1]), b = cut(pts[i + 1]);
    for (let n = 0; n <= 8; n++) { const k = n / 8, w = [(1 - k) ** 2, 2 * k * (1 - k), k * k]; push(...[0, 1, 2].map((j) => (p[j] === undefined ? undefined : w[0] * a[j] + w[1] * p[j] + w[2] * b[j]))); }
  });
  const L = [0];
  for (let i = 1; i < out.length; i++) L.push(L[i - 1] + Math.hypot(out[i].x - out[i - 1].x, out[i].z - out[i - 1].z));
  const len = L[L.length - 1];
  const at = (s) => {
    s = clamp(s, 0, len);
    let i = 1; while (i < L.length - 1 && L[i] < s) i++;
    const k = (s - L[i - 1]) / (L[i] - L[i - 1] || 1), a = out[i - 1], b = out[i];
    return { x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k), a: a.a === undefined ? undefined : lerp(a.a, b.a, k) };
  };
  return { len, at, pts: out, L };
}
const glide = (k) => { const e = 0.16; k = clamp(k); const v = 1 / (1 - e); return k < e ? (v * k * k) / (2 * e) : k > 1 - e ? 1 - (v * (1 - k) ** 2) / (2 * e) : v * (k - e / 2); };
const turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };

// at: [x, z, facing] at the start. legs: [from, to, [points...], facing at the end, place to start from if it isn't where the last leg ended]
function track({ at, legs = [], hide = [] }) {
  let end = at;
  const L = legs.map(([t0, t1, pts, face, from]) => {
    if (from) end = from;
    const all = [end.slice(0, pts[0].length === 3 ? 3 : 2), ...pts], path = makePath(all), last = pts[pts.length - 1];
    const yawed = last.length === 3, tan = path.at(path.len), pre = path.at(path.len - 0.3);
    const f1 = yawed ? last[2] : face ?? Math.atan2(tan.x - pre.x, tan.z - pre.z);
    const leg = { t0, t1, path, f0: end[2], f1, yawed };
    end = [last[0], last[1], f1];
    return leg;
  });
  return (t) => {
    const hidden = hide.some(([a, b]) => t >= a && t < b);
    let leg = null; for (const l of L) if (l.t0 <= t) leg = l;
    if (!leg) return { x: at[0], z: at[1], a: at[2], v: 0, s: 0, hidden, leg: null };
    const s = leg.path.len * glide((t - leg.t0) / (leg.t1 - leg.t0)), p = leg.path.at(s), moving = t < leg.t1;
    let a = p.a;
    if (!leg.yawed) {
      const q = leg.path.at(s + 0.35), o = leg.path.at(s - 0.35), dir = Math.atan2(q.x - o.x, q.z - o.z);
      a = turn(leg.f0, dir, smooth((t - leg.t0) / 0.35)); a = turn(a, leg.f1, smooth((t - leg.t1) / 0.4));
    }
    return { x: p.x, z: p.z, a, v: moving ? 1 : 0, s, hidden, leg: moving ? leg : null };
  };
}

// ---------------------------------------------------------------- everything that moves
const BAY3 = [-17, 1.75, 0], WARDBED = [21.6, 1.75, 0];
const bed = track({
  at: BAY3,
  legs: [
    [44, 51, [[-17, 4.6, 0], [-12, 4.6, 0], [-12, -2.25, 0.5], [-14.4, -2.25, Q], [-18, -2.25, Q], [-20, -2.4, 0.3], [-20, -5, 0], [-20, -8, 0]]],
    [51.4, 53, [[-20, -10.3, 0]]],
    [54.6, 56.2, [[-20, -8, 0]]],
    [57, 64, [[-20, -5, 0], [-20, -2.3, 0.4], [-17.6, -2.25, Q], [-14.2, -2.25, Q], [-12, -2.2, 0.4], [-12, 0.6, 0], [-12, 4.6, 0], [-17, 4.6, 0], BAY3]],
    [70.5, 80.5, [[-17, 4.6, 0], [-12, 4.6, 0], [-12, -2.25, -0.5], [-9.6, -2.25, -Q], [5, -2.25, -Q], [7.5, -2.4, -0.3], [7.5, -5, 0], [7.5, -9.6, 0]]],
    [90.5, 97.5, [[7.5, -5, 0], [7.5, -2.3, 0.4], [9.9, -2.25, Q], [17.6, -2.25, Q], [20, -2.4, 0.3], [20, -5, 0], [20, -12, 0]]],
    [104.5, 110.5, [[20, -5, 0], [19.2, -2.25, 0], [18, 0, 0], [18, 4.7, 0], [21.6, 4.7, 0], WARDBED]],
  ],
});
const FOOT = 1.72; // the porter's hands on the foot rail
const behind = (get, d, flip = true) => (t) => { const b = get(t); return { ...b, x: b.x + Math.sin(b.a) * d, z: b.z + Math.cos(b.a) * d, a: flip ? b.a + PI : b.a }; };
// a mover that walks on its own track, and holds on to something during the given spells
const holding = (own, spells) => (t) => { const s = spells.find(([a, b]) => t >= a && t < b); return s ? { ...s[2](t), holding: true } : own(t); };

const stretcher = track({ at: [-22, 13.3, 0], legs: [[30, 34.6, [[-22, 5.4, 0], [-24, 4.7, 0], [-24, 1.75, 0]]]], hide: [[0, 29.8]] });
const wardNurse = track({
  at: [13.4, 7.6, 0],
  legs: [
    [98.4, 104, [[13.4, 4.7], [18, 4.4], [18, -2.25], [7.5, -2.25], [7.5, 1.7]], 0],
    [113.4, 119.4, [[7.5, -2.25], [18, -2.25], [18, 4.4], [19.4, 4.1], [20.1, 3.4]], PI],
    [121.2, 123.2, [[19.6, 5.4], [13.4, 7.6]], 0],
  ],
});

// Meera's own walk; she is on a bed from 20.3 until 128.4
const meeraWalk = track({
  at: [-2.5, 17.2, PI],
  legs: [
    [3.6, 8.8, [[-2.5, 11], [-3.4, 8.2], [-8, 7.2], [-10.5, 9]], -Q],
    [17.2, 19.8, [[-11, 6.4], [-15.5, 4.2], [-15.7, 2.2]], -Q],
    [130.2, 139, [[19.2, 4.2], [18, 3], [18, -2.25], [-1.6, -2.25], [-1.6, 1.4], [1.7, 3.4]], Q, [20.2, 2.4, -Q]],
    [141.6, 146, [[-1.6, 6], [-2.5, 9.5], [-2.5, 17.2]], 0],
  ],
  hide: [[0, 3.3], [146.4, 999]],
});
export const LIE = [19.9, 20.6], RISE = [127.8, 128.5], SEAT = [8.9, 17.1];

export const MOVERS = {
  meera: {
    name: 'Meera', kind: 'patient', get(t) {
      if (t >= LIE[1] && t < RISE[0]) { const b = bed(t); return { ...b, lying: 1, hidden: false }; }
      const w = t >= RISE[0] && t < 130.2 ? { x: 20.2, z: 2.4, a: -Q, v: 0, s: 0, hidden: false } : meeraWalk(t);
      const k = t < 60 ? smooth((t - LIE[0]) / (LIE[1] - LIE[0])) : 1 - smooth((t - RISE[0]) / (RISE[1] - RISE[0]));
      if (k > 0 && k < 1) { const b = bed(t); return { ...w, x: lerp(w.x, b.x, k), z: lerp(w.z, b.z, k), a: turn(w.a, b.a, k), lying: k }; }
      return { ...w, lying: 0, sit: t >= SEAT[0] && t < SEAT[1] ? smooth((t - SEAT[0]) / 0.4) * (1 - smooth((t - SEAT[1] + 0.4) / 0.4)) : 0 };
    },
    says: [[0, 'On her way in'], [8.8, 'With the triage nurse'], [17.1, 'Going to bay 3'], [20, 'In bay 3'], [44, 'On the way to imaging'], [51, 'Having a CT scan'], [57, 'Back to bay 3'], [64, 'Talking to the surgeon'], [70.5, 'On the way to theatre'], [80.5, 'In surgery'], [90.5, 'On the way to recovery'], [97.5, 'Waking up'], [104.5, 'On the way to the ward'], [110.5, 'Resting on the ward'], [126, 'Seeing the ward doctor'], [130.2, 'Going home'], [139, 'Collecting her medicines'], [141.6, 'Going home']],
  },
  bed: { name: 'Meera\u2019s bed', kind: 'bed', get: bed },
  porter: {
    name: 'Porter', kind: 'porter',
    get: holding(track({
      at: [-7, -3.6, 0],
      legs: [
        [40.6, 43.8, [[-10.6, -2.6], [-12, -1], [-12, 4.4], [-15.4, 5], [-17, 1.75 + FOOT]], PI],
        [64.2, 65.4, [[-17.4, 5.6]], PI], [69, 70.3, [[-17, 1.75 + FOOT]], PI],
        [81, 83.2, [[7.9, -5], [8, -3.4], [10.6, -3.4]], 0, [7.5, -9.6 + FOOT, PI]], [88.4, 90.3, [[8, -3.4], [7.7, -5], [7.5, -9.6 + FOOT]], PI],
        [98, 100, [[20.4, -5], [20.6, -3.4], [22.8, -3.4]], 0, [20, -12 + FOOT, PI]], [102.4, 104.3, [[20.6, -3.4], [20.2, -5], [20, -12 + FOOT]], PI],
        [111, 118.5, [[21, 5.2], [18, 4.6], [17.4, -1.6], [15, -3.3], [-7, -3.6]], 0, [21.6, 1.75 + FOOT, PI]],
      ],
    }), [[44, 51.2, behind(bed, FOOT)], [51.2, 56.2, () => ({ x: -20, z: -8 + FOOT, a: PI, v: 0, s: 0 })], [56.2, 64.2, behind(bed, FOOT)], [70.5, 81, behind(bed, FOOT)], [90.5, 98, behind(bed, FOOT)], [104.5, 111, behind(bed, FOOT)]]),
    says: [[0, 'Waiting for a call'], [40.6, 'Fetching Meera for her scan'], [57, 'Taking Meera back to bay 3'], [64.2, 'Waiting by bay 3'], [70.5, 'Taking Meera to theatre'], [81, 'Waiting for the call'], [90.5, 'Taking Meera to recovery'], [98, 'Waiting for the call'], [104.5, 'Taking Meera to the ward'], [111, 'Back to the porters\u2019 station']],
  },
  triageNurse: {
    name: 'Triage nurse', kind: 'nurse',
    get: track({ at: [-12.9, 9, Q], legs: [[17.4, 20, [[-13, 6.4], [-17.2, 4.8], [-18.25, 2.4]], Q], [38, 40.6, [[-17.6, 4.8], [-13.6, 6.6], [-12.9, 9]], Q]] }),
    says: [[0, 'Ready for the next patient'], [8.8, 'Checking Meera\u2019s pulse, blood pressure and temperature'], [17.4, 'Showing Meera to bay 3'], [31.5, 'Taking a blood sample'], [38, 'Back to triage']],
  },
  doctor: {
    name: 'Emergency doctor', kind: 'doctor',
    get: track({ at: [-19.6, 8.2, 0], legs: [[25.6, 28, [[-18.8, 6], [-15.8, 4.9], [-15.6, 2.2]], -Q], [35.4, 37.6, [[-15.8, 4.9], [-18.6, 6], [-19.6, 8.2]], 0]] }),
    says: [[0, 'Writing notes'], [25.6, 'Going to see Meera'], [28, 'Examining Meera'], [35.4, 'Writing notes']],
  },
  clerk: {
    name: 'Registration clerk', kind: 'clerk',
    get: track({ at: [1.7, 6.6, -Q], legs: [[17, 22.4, [[1.7, 4.6], [-0.8, 4.8], [-4, 6.4], [-8, 6.6], [-13, 5.6], [-16.7, 3.9]], PI], [25, 30.6, [[-13, 5.6], [-8, 6.6], [-4, 6.4], [-0.8, 4.8], [1.7, 4.6], [1.7, 6.6]], -Q]] }),
    says: [[0, 'At the front desk'], [17, 'Taking a tablet to bay 3'], [22.4, 'Registering Meera at her bed'], [25, 'Back to the front desk']],
  },
  runner: {
    name: 'Sample runner', kind: 'porter', carries: [34.6, 39.8],
    get: track({ at: [-9.4, -3.3, 0], legs: [[30.8, 34, [[-11.4, -2.4], [-12, -1], [-12, 3.6], [-15.4, 3.9]], -Q], [34.8, 39, [[-12, 3.6], [-12, -1], [-11, -2.4], [-9.5, -3], [-9.5, -6.7]], PI], [40.4, 42, [[-9.5, -4.4], [-8, -3.3]], 0]] }),
    says: [[0, 'Waiting for a sample'], [30.8, 'Coming for Meera\u2019s blood sample'], [34.6, 'Taking the sample to the laboratory'], [40.4, 'Waiting for a sample']],
  },
  labTech: { name: 'Laboratory scientist', kind: 'doctor', get: track({ at: [-9.5, -9.7, 0], legs: [[40, 41, [[-11.6, -11]], PI], [46, 47, [[-9.5, -9.7]], 0]] }), says: [[0, 'Running today\u2019s samples'], [40, 'Loading Meera\u2019s sample'], [46, 'Running today\u2019s samples']] },
  labTech2: { name: 'Laboratory scientist', kind: 'nurse', get: track({ at: [-6.8, -11, PI] }), says: [[0, 'Checking results']] },
  radiographer: { name: 'Radiographer', kind: 'nurse', get: track({ at: [-15.4, -8, -Q] }), says: [[0, 'Preparing the scanner'], [51, 'Running Meera\u2019s scan'], [56.2, 'Preparing the scanner']] },
  itLead: { name: 'Records team', kind: 'clerk', get: track({ at: [-0.3, -8.2, Q] }), says: [[0, 'Keeping the servers running']] },
  surgeon: {
    name: 'Surgeon', kind: 'surgeon',
    get: track({ at: [3, -7, 0], legs: [[54.6, 64, [[5.2, -6.2], [7.5, -5.2], [7.3, -1.7], [-10, -1.7], [-12, -1], [-12, 3.6], [-15.6, 2.4]], -Q], [66.6, 77, [[-12, 3.6], [-12, -1.4], [-10, -2.6], [5, -2.6], [7.5, -4.4], [5.6, -8], [6, -9.6]], Q], [90, 92, [[3.4, -8.4]], 0]] }),
    says: [[0, 'Getting ready'], [54.6, 'Going to see Meera'], [64, 'Explaining the operation to Meera'], [66.6, 'Going to theatre'], [81, 'Operating'], [90, 'Writing the operation note']],
  },
  assistant: { name: 'Theatre assistant', kind: 'surgeon', get: track({ at: [12, -7.2, PI], legs: [[74.5, 76, [[10.4, -7.8], [9, -9.6]], -Q], [91, 92.6, [[12, -7.2]], PI]] }), says: [[0, 'Laying out instruments'], [76, 'Assisting the surgeon'], [91, 'Tidying up']] },
  anaesthetist: { name: 'Anaesthetist', kind: 'surgeon', get: track({ at: [7.5, -12, 0] }), says: [[0, 'Checking the equipment'], [80.5, 'Keeping Meera asleep and safe'], [90, 'Checking the equipment']] },
  recoveryNurse: { name: 'Recovery nurse', kind: 'nurse', get: track({ at: [18.1, -11.6, -Q], legs: [[97, 98.2, [[18.4, -11.4]], Q], [105, 106, [[18.1, -11.6]], -Q]] }), says: [[0, 'Looking after the first bay'], [97, 'Watching over Meera as she wakes'], [105, 'Looking after the first bay']] },
  wardNurse: { name: 'Ward nurse', kind: 'nurse', get: wardNurse, says: [[0, 'At the nurses\u2019 station'], [98.4, 'Going to the pharmacy'], [104, 'Waiting for tonight\u2019s medicines'], [113.4, 'Bringing Meera\u2019s medicines'], [121.2, 'At the nurses\u2019 station']] },
  trolley: { name: 'Medicine trolley', kind: 'trolley', get: behind(wardNurse, 0.95, false) },
  wardDoctor: { name: 'Ward doctor', kind: 'doctor', get: track({ at: [11.6, 7.6, 0], legs: [[122.4, 126, [[13, 5.2], [19, 5.6], [22.6, 5], [23, 2.4]], -Q], [129, 131, [[22.8, 4.9], [19, 6], [13, 5.8], [11.6, 7.6]], 0]] }), says: [[0, 'Writing notes'], [122.4, 'Starting the morning round'], [126, 'Checking Meera is fit to go home'], [129, 'Writing notes']] },
  pharmacist: { name: 'Pharmacist', kind: 'doctor', get: track({ at: [4.5, 3.6, -Q], legs: [[110.6, 112, [[5, 2.4], [6.1, 2.4]], Q], [115, 116.6, [[5, 2.4], [4.5, 3.6]], -Q]] }), says: [[0, 'Serving at the counter'], [110.6, 'Handing over the ward\u2019s medicines'], [115, 'Serving at the counter']] },
  insuranceDesk: { name: 'Insurance desk', kind: 'clerk', get: track({ at: [1.7, 8.2, -Q] }), says: [[0, 'Checking cover for today\u2019s patients'], [64.5, 'Asking Meera\u2019s insurer to approve the operation'], [69.4, 'Checking cover for today\u2019s patients'], [140, 'Sending Meera\u2019s final claim']] },

  stretcher: { name: 'Stretcher', kind: 'bed', get: stretcher },
  paramedic: { name: 'Paramedic', kind: 'porter', get: holding(track({ at: [-24, 1.75 + FOOT, PI], legs: [[35.4, 39.4, [[-23.4, 5.4], [-22, 7], [-22, 12.9]], 0]], hide: [[0, 29.8], [39.6, 999]] }), [[29.8, 35.2, behind(stretcher, FOOT)]]), says: [[0, 'Bringing in a patient'], [35.2, 'Back to the ambulance']] },
  nurse2: { name: 'Emergency nurse', kind: 'nurse', get: track({ at: [-25.1, 7.6, Q], legs: [[34.4, 36, [[-25.25, 2.4]], Q]] }), says: [[0, 'Checking supplies'], [34, 'Caring for the ambulance patient']] },
  ambulance: { name: 'Ambulance', kind: 'ambulance', get: track({ at: [-60, 19, Q], legs: [[20.5, 26.4, [[-17.4, 19, Q]]], [26.8, 29.4, [[-20.8, 18.4, 0.75], [-22, 16.4, 0], [-22, 14.9, 0]]], [41, 47, [[-22, 16.6, 0], [-20.4, 18.8, 1.1], [-16, 19, Q], [60, 19, Q]]]], hide: [[0, 20.5], [47, 999]] }), says: [[0, 'Bringing in a patient'], [41, 'Back on the road']] },
  auto: { name: 'Auto-rickshaw', kind: 'auto', get: track({ at: [-19, 18.7, Q], legs: [[0, 2.9, [[-2.5, 18.7, Q]]], [6.6, 12, [[60, 18.7, Q]]], [136, 142, [[-2.5, 18.7, Q]], undefined, [-60, 18.7, Q]], [147, 151, [[34, 18.7, Q]]]], hide: [[12, 136]] }), says: [[0, 'Dropping Meera off'], [6.6, 'Off to the next fare'], [130, 'Here to take Meera home']] },
  car1: { name: 'Car', kind: 'car', get: track({ at: [60, 22.3, -Q], legs: [[8, 20, [[-60, 22.3, -Q]]], ...[[60, 72], [112, 124]].map(([a, b]) => [a, b, [[-60, 22.3, -Q]], undefined, [60, 22.3, -Q]])], hide: [[0, 8], [20, 60], [72, 112], [124, 999]] }) },
  car2: { name: 'Car', kind: 'car2', get: track({ at: [-60, 19, Q], legs: [[52, 63, [[60, 19, Q]]], [92, 103, [[60, 19, Q]], undefined, [-60, 19, Q]]], hide: [[0, 52], [63, 92], [103, 999]] }) },

  visitor1: { name: 'Visitor', kind: 'person1', seated: true, get: track({ at: [-6.95, 1.5, Q] }), says: [[0, 'Waiting for news']] },
  visitor2: { name: 'Outpatient', kind: 'person2', get: track({ at: [-6.95, 2.8, Q], legs: [[29.6, 33, [[-5, 3.6], [1.7, 4.4]], Q], [41, 54, [[-1, 6.4], [-2, 9.5], [-2, 14.4], [2, 15.2], [36, 15.2]]]], hide: [[54, 999]] }), sits: [0, 29.4], says: [[0, 'Waiting for a prescription'], [33, 'Collecting medicines'], [41, 'Going home']] },
  visitor3: { name: 'Outpatient', kind: 'person3', get: track({ at: [36, 15.2, -Q], legs: [[56, 71, [[1, 15.2], [-3.3, 14], [-3.3, 9.5], [-5.2, 4.2], [-6.95, 4.1]], Q]], hide: [[0, 56]] }), sits: [71.4, 999], says: [[0, 'Arriving'], [71, 'Waiting to be seen']] },
  bay2: { name: 'Emergency patient', kind: 'person4', get: track({ at: [-19.4, 3.4, 0], legs: [[72, 88, [[-19, 5.8], [-13, 6.6], [-8, 7.6], [-3.6, 8.6], [-2.8, 11], [-2.8, 14], [-6, 15.2], [-40, 15.2]]]], hide: [[0, 71.4], [88, 999]] }), says: [[0, 'Going home']] },
};
/** what a mover is doing at time t, in a few words */
export const doing = (id, t) => { const s = MOVERS[id].says; if (!s) return ''; let out = s[0][1]; for (const [a, w] of s) if (a <= t) out = w; return out; };
/** beds that are taken at time t */
export const BEDS = {
  emergency: [(t) => t >= 34.6, (t) => t < 71.4, (t) => (t >= 20.3 && t < 44) || (t >= 64 && t < 70.5)],
  ward: [() => true, () => false, (t) => t >= 110.5 && t < 128, () => true],
};

// ---------------------------------------------------------------- the clock on the wall: [film second, minutes since midnight on day 1]
const CLOCK = [[0, 546], [3, 550], [9, 555], [17, 562], [23, 570], [31, 590], [39, 605], [43, 660], [51, 680], [57, 710], [64, 735], [70, 820], [80, 840], [90, 910], [97, 920], [104, 1020], [110, 1040], [112, 1170], [121, 1320], [124, 1830], [125.5, 1950], [130, 2100], [151, 2130]];
export const minutes = (t) => { t = clamp(t, 0, DUR); let i = 1; while (i < CLOCK.length - 1 && CLOCK[i][0] < t) i++; const [a, b] = [CLOCK[i - 1], CLOCK[i]]; return lerp(a[1], b[1], (t - a[0]) / (b[0] - a[0])); };
export const clock = (t) => { const m = Math.floor(minutes(t)), h = Math.floor(m / 60) % 24; return { day: m >= 1440 ? 2 : 1, time: `${String(h).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}` }; };
/** 0 in daylight, 1 at night */
export const night = (t) => { const m = minutes(t); return smooth((m - 1060) / 90) * (1 - smooth((m - 1770) / 90)); };

// ---------------------------------------------------------------- places the sparks fly between
export const HUB = [-2.6, 2.5, -11.6], INSURER = [34, 5.4, -8];
// what gets written, when, and from where. type is the name of the FHIR profile or resource
export const ENTRIES = [
  { t: 13, from: [-11.8, 9.8], type: 'ObservationVitalSigns', text: 'Pulse 104, blood pressure 118/76, temperature 38.1 \u00b0C' },
  { t: 22.9, from: [-16.7, 3.9], type: 'Patient', text: 'Who she is, with her ABHA number' },
  { t: 23.8, from: [-16.7, 3.9], type: 'Encounter', text: 'This visit to the hospital' },
  { t: 31.2, from: [-15.6, 2.2], type: 'ServiceRequest', text: 'Blood tests ordered' },
  { t: 34.4, from: [-18.2, 2.4], type: 'Specimen', text: 'Blood sample taken' },
  { t: 41.4, from: [-12, -12.4], type: 'DiagnosticReportLab', text: 'Blood test results' },
  { t: 43.4, from: [-19.6, 9], type: 'ServiceRequest', text: 'CT scan ordered' },
  { t: 53.6, from: [-20, -11.6], type: 'ImagingStudy', text: 'The CT pictures' },
  { t: 55.4, from: [-15.8, -8], type: 'DiagnosticReportImaging', text: 'The written scan report' },
  { t: 64.6, from: [-15.6, 2.4], type: 'Condition', text: 'Diagnosis: appendicitis' },
  { t: 65.4, from: [1.2, 8.2], to: 'insurer', type: 'Claim', text: 'Request to approve the operation (use: preauthorization)' },
  { t: 68, from: 'insurer', type: 'ClaimResponse', text: 'The insurer\u2019s answer' },
  { t: 88, from: [6, -9.6], type: 'Procedure', text: 'Appendix removed by keyhole surgery' },
  { t: 100.5, from: [20, -12], type: 'ObservationVitalSigns', text: 'Checks while she wakes up' },
  { t: 109.8, from: [12.4, 9], type: 'MedicationRequest', text: 'Pain relief prescribed' },
  { t: 120.2, from: [20, 2.4], type: 'MedicationStatement', text: 'Pain relief taken' },
  { t: 126.6, from: [23, 2.4], type: 'DischargeSummaryRecord', text: 'The story of her stay on a few pages' },
  { t: 127.6, from: [23, 2.4], type: 'PrescriptionRecord', text: 'Medicines to take at home' },
  { t: 139.8, from: [4.5, 3.6], type: 'InvoiceRecord', text: 'The bill' },
  { t: 141, from: [1.2, 8.2], to: 'insurer', type: 'Claim', text: 'Request to pay for her care (use: claim)' },
];
export const FLIGHT = 1.5;
/** sparks that aren't new entries: a copy to Meera's phone when she agrees */
export const COPIES = [{ t: 142.6, from: 'hub', to: 'meera', text: 'A copy for her health app' }];
export const landed = (t) => ENTRIES.filter((e) => e.t + FLIGHT <= t);

// ---------------------------------------------------------------- the ten steps
export const SOURCES = {
  nhs: { name: 'NHS: Appendicitis', url: 'https://www.nhs.uk/conditions/appendicitis/' },
  triage: { name: 'WHO: Interagency Integrated Triage Tool', url: 'https://www.who.int/tools/triage' },
  checklist: { name: 'WHO: checklist to make surgery safer', url: 'https://www.who.int/news/item/24-06-2008-new-checklist-to-help-make-surgery-safer' },
  recovery: { name: 'Guy\u2019s and St Thomas\u2019 NHS: Having an appendicectomy', url: 'https://guysandstthomas.nhs.uk/health-information/appendicectomy/having-surgery' },
  share: { name: 'Press Information Bureau: ABHA Scan and Share', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2009483' },
  fhir: { name: 'India\u2019s FHIR guide for ABDM: profiles', url: 'https://www.nrces.in/ndhm/fhir/r4/profiles.html' },
  abdm: { name: 'HCITExpert: ABDM explained', url: 'https://hcitexpert.com/abdm/' },
  claims: { name: 'India\u2019s FHIR guide for ABDM: claims exchange', url: 'https://nrces.in/ndhm/fhir/r4/hcx-profile.html' },
  claim: { name: 'HL7 FHIR: Claim', url: 'https://hl7.org/fhir/R4/claim.html' },
};
export const STEPS = [
  { t: 0, name: 'Arrive', title: 'Meera arrives', src: ['nhs'], text: 'The pain began around her belly button last night. Now it is on the lower right and getting worse, so she takes an auto-rickshaw to the hospital. That move is a common pattern in appendicitis.', record: 'Nothing yet. The hospital doesn\u2019t know she is here.' },
  { t: 8.8, name: 'Triage', title: 'A nurse decides how soon', src: ['triage'], text: 'Triage sorts people by how soon they need care, not by who came first. The World Health Organization\u2019s tool uses red, yellow and green. The nurse marks Meera yellow: she needs to be seen soon.' },
  { t: 17.1, name: 'Register', title: 'The desk comes to her', src: ['share', 'fhir'], text: 'A clerk registers Meera at her bed. At many hospitals in India, a patient can scan a QR code to share the details in their ABHA health account, instead of spelling them out. The hospital then opens a record of this visit.' },
  { t: 25.4, name: 'Examine', title: 'An examination and a blood test', src: ['nhs', 'fhir'], text: 'The doctor presses on Meera\u2019s tummy to check for pain and swelling. A blood sample goes to the laboratory by hand, and comes back as numbers. No single test can always show appendicitis, so the team collects clues.' },
  { t: 43, name: 'Scan', title: 'A look inside', src: ['nhs', 'fhir'], text: 'Doctors may use an ultrasound or a CT scan. Meera has a CT. The pictures and the written report are made at different times by different people, so they are two entries in the record.' },
  { t: 57, name: 'Decide', title: 'A diagnosis, and a request to the insurer', src: ['claims', 'claim'], text: 'The clues point to appendicitis. The surgeon explains the operation and Meera agrees to it. The insurance desk asks her insurer to approve the cost. On India\u2019s claims exchange, NHCX, this request can travel as data instead of a form.' },
  { t: 70.4, name: 'Operate', title: 'Keyhole surgery', src: ['checklist', 'nhs'], text: 'Meera is asleep under a general anaesthetic. The surgeon removes her appendix through small cuts, using a thin tube with a camera. The team runs the WHO checklist three times: before the anaesthetic, before the first cut, and before she leaves the room.' },
  { t: 90.4, name: 'Wake up', title: 'Waking up', src: ['recovery'], text: 'Meera wakes up in the recovery area, where the staff monitor her. When she is ready, she moves to a ward.' },
  { t: 104.4, name: 'Ward', title: 'A night on the ward', src: ['recovery', 'fhir'], text: 'Some pain is common for a few days, and ordinary painkillers can ease it. The order for a medicine and the dose she takes are separate entries, so the record shows what was planned and what happened.' },
  { t: 122.4, name: 'Go home', title: 'Home the next day', src: ['nhs', 'fhir', 'abdm'], text: 'After keyhole surgery, people may be able to go home the day after the operation. Meera leaves with a discharge summary and her medicines. If she agrees, a copy of her record goes to the health app on her phone.' },
];
export const stepAt = (t) => { let i = 0; STEPS.forEach((s, n) => { if (s.t <= t) i = n; }); return i; };

// who the camera follows, and how close: [from, mover or room, distance]
export const CAMERA = [[0, [-6.5, 10.5], 1.5], [3.4, 'meera', 1.1], [9, 'meera', 1], [35.4, 'runner', 0.95], [40.6, 'lab', 0.95], [43, 'meera', 1], [65.4, 'wide', 2.1], [69.6, 'meera', 1], [112.4, 'wardNurse', 1], [119.4, 'meera', 0.95], [142.4, 'meera', 1.15], [147.2, 'wide', 2.1]];
export const shot = (t) => { let c = CAMERA[0]; for (const k of CAMERA) if (k[0] <= t) c = k; return c; };
