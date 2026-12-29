// The clinic as numbers. One function turns "how many doctors" into rooms, walls, openings, furniture and a list of
// parts. Nothing here is a real clinic. Units are metres: x runs along the front, z from the back wall to the front
// wall, y is up. The finished floor is F above the sheet of paper.
// The approach (numbers first, every part its own object with a build stage) follows Nyxera0x/blueprint, MIT licence.

export const F = 0.3, H = 3.0, D = 10.0;
const OUT = 0.2, INN = 0.12, COURSE = 0.3, BLOCK = 0.6;

export const STAGES = [
  { id: 'ground', name: 'Groundwork', tint: '#7D8BB5' },
  { id: 'floor', name: 'Floors', tint: '#F2C230' },
  { id: 'walls', name: 'Walls', tint: '#35C481' },
  { id: 'open', name: 'Doors and windows', tint: '#FF6F9C' },
  { id: 'furniture', name: 'Furniture', tint: '#A06BFF' },
  { id: 'clinical', name: 'Clinical equipment', tint: '#FF8A2B' },
  { id: 'tech', name: 'Power and network', tint: '#EADF4A' },
  { id: 'outside', name: 'Ramp and garden', tint: '#6EC72E' },
  { id: 'roof', name: 'Roof and solar', tint: '#3F8CFF' },
];

const C = {
  slab: '#A9A7B8', white: '#F6F4EE', wall: '#EFEBE1', wallIn: '#F8F6F0', plinth: '#8E8AA6', timber: '#C99A66', timberD: '#A8794A',
  teal: '#2FA39A', violet: '#5B3BD6', yellow: '#EADF4A', coral: '#E8745A', sky: '#BFDDEC', grey: '#B9B7C9', greyD: '#6F6C85',
  dark: '#2A2740', steel: '#CDD3DA', leaf: '#6EA732', leafD: '#3F6B1F', clay: '#B8674A', skin: '#D9B08C', glass: '#BFE3EE',
  screen: '#8FE3FF', vinyl: '#DCE7E4', oak: '#D9B88C', tile: '#CBD3DE', paving: '#CFCBDD', solar: '#23366E',
};

export function makePlan(doctors = 2) {
  const n = Math.max(1, Math.min(3, doctors | 0));
  const parts = [], rooms = [], doors = [], windows = [], wallsDrawn = [], marks = [];
  let stage = 'ground';
  const add = (k, x, y, z, sx, sy, sz, c, o = {}) => { const p = { k, x, y, z, sx, sy, sz, c, st: stage, ...o }; parts.push(p); return p; };
  // boxes by their edges; y is measured from the finished floor
  const box = (x0, x1, y0, y1, z0, z1, c, o) => add('box', (x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0), c, o);
  const cyl = (x, z, r, y0, y1, c, o) => add('cyl', x, F + (y0 + y1) / 2, z, r * 2, y1 - y0, r * 2, c, o);
  const ball = (x, y, z, r, c, o) => add('ball', x, F + y, z, r * 2, r * 2, r * 2, c, o);

  // ------------------------------------------------------------------ rooms
  const zA = 3.8, zB = 5.9; // the corridor runs between these two lines
  const wV = 3.0, wC = 3.3, wL = 3.4, wS = 2.3, wP = 2.9, wT = 2.3;
  const W = wV + wC * n + wL + wS, xC = wV, xL = wV + wC * n, xS = xL + wL, xP = W - wT - wP, xT = W - wT;
  const room = (id, name, short, x0, x1, z0, z1, floor) => { const r = { id, name, short, x0, x1, z0, z1, floor, w: x1 - x0, d: z1 - z0 }; rooms.push(r); return r; };
  room('vitals', 'Vitals', 'Vitals', 0, wV, 0, zA, 'vinyl');
  for (let i = 0; i < n; i++) room('consult' + (i + 1), n > 1 ? `Consulting room ${i + 1}` : 'Consulting room', n > 1 ? `Consulting ${i + 1}` : 'Consulting', xC + i * wC, xC + (i + 1) * wC, 0, zA, 'vinyl');
  room('lab', 'Sample room and lab', 'Lab', xL, xS, 0, zA, 'vinyl');
  room('store', 'Store and power', 'Store, power', xS, W, 0, zA, 'tile');
  room('corridor', 'Corridor', 'Corridor', 0, W, zA, zB, 'oak');
  room('waiting', 'Registration and waiting', 'Registration and waiting', 0, xP, zB, D, 'oak');
  room('pharmacy', 'Pharmacy', 'Pharmacy', xP, xT, zB, D, 'vinyl');
  room('toilet', 'Accessible toilet', 'Toilet', xT, W, zB, D, 'tile');

  // ------------------------------------------------------------------ groundwork
  stage = 'ground';
  const pad = 0.35, nx = Math.ceil((W + pad * 2) / 1.9), nz = 5;
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const sx = (W + pad * 2) / nx, sz = (D + pad * 2) / nz;
    add('box', -pad + sx * (i + 0.5), (F - 0.03) / 2, -pad + sz * (j + 0.5), sx - 0.012, F - 0.03, sz - 0.012, C.slab, { o: i + j * 0.6 });
  }

  // ------------------------------------------------------------------ floors
  stage = 'floor';
  const tiles = (r, w, d) => {
    const c = C[r.floor], a = r.x0 + INN / 2, b = r.x1 - INN / 2, e = r.z0 + (r.id === 'waiting' ? 0 : INN / 2), g = r.z1 - INN / 2;
    const cx = Math.max(1, Math.round((b - a) / w)), cz = Math.max(1, Math.round((g - e) / d));
    for (let i = 0; i < cx; i++) for (let j = 0; j < cz; j++) {
      const sx = (b - a) / cx, sz = (g - e) / cz;
      add('box', a + sx * (i + 0.5), F - 0.015, e + sz * (j + 0.5), sx - 0.008, 0.03, sz - 0.008, c, { v: 1, o: (r.x0 + i * w) * 0.8 + j * 0.3 });
    }
  };
  for (const r of rooms) r.floor === 'oak' ? tiles(r, 1.5, 0.35) : tiles(r, 0.75, 0.75);

  // ------------------------------------------------------------------ walls: laid in courses of blocks, cut round every opening
  const wall = (ax, at, a, b, th, holes = [], outer = false) => {
    stage = 'walls';
    wallsDrawn.push({ ax, at, a, b, th, holes, outer });
    for (let c = 0; c < H / COURSE - 1e-6; c++) {
      const y0 = c * COURSE, y1 = y0 + COURSE;
      let runs = [[a, b]];
      for (const h of holes) if (h.head > y0 + 0.01 && h.sill < y1 - 0.01) runs = runs.flatMap(([p, q]) => h.b <= p || h.a >= q ? [[p, q]] : [[p, h.a], [h.b, q]].filter(([u, v]) => v - u > 0.01));
      for (const [p, q] of runs) {
        const cuts = [p];
        for (let g = Math.ceil((p + 0.12) / BLOCK) * BLOCK + (c % 2 ? BLOCK / 2 : 0) - BLOCK; g < q - 0.12; g += BLOCK) if (g > p + 0.12) cuts.push(g);
        cuts.push(q);
        for (let i = 0; i < cuts.length - 1; i++) {
          const m = (cuts[i] + cuts[i + 1]) / 2, l = cuts[i + 1] - cuts[i], col = outer ? (c === 0 ? C.plinth : C.wall) : C.wallIn;
          const o = { v: 1, o: c * 6 + m * 0.35 + at * 0.12 };
          if (ax === 'x') add('box', m, F + (y0 + y1) / 2, at, l, COURSE, th, col, o); else add('box', at, F + (y0 + y1) / 2, m, th, COURSE, l, col, o);
        }
      }
    }
  };
  const door = (a, b, o = {}) => ({ a, b, sill: 0, head: 2.1, door: true, ...o });
  const win = (a, b, o = {}) => ({ a, b, sill: 0.9, head: 2.1, win: true, ...o });
  const o2 = OUT / 2;
  // outer walls
  const backWins = [win(1.0, 2.2, { sill: 1.2 })];
  for (let i = 0; i < n; i++) backWins.push(win(xC + i * wC + 1.2, xC + i * wC + 2.4, { sill: 1.2 }));
  backWins.push(win(xL + 1.1, xL + 2.3, { sill: 1.2 }));
  wall('x', o2, 0, W, OUT, backWins, true);
  const entry = door(2.0, 3.8, { glass: true, head: 2.4 }), frontWins = [entry, win(0.5, 1.6, { sill: 0.6, head: 2.4 })];
  for (let x = 4.3; x + 1.5 < xP - 0.2; x += 1.8) frontWins.push(win(x, x + 1.5, { sill: 0.6, head: 2.4 }));
  frontWins.push(win(xP + 0.9, xP + 2.1, { sill: 1.2 }), win(xT + 0.9, xT + 1.5, { sill: 1.5 }));
  wall('x', D - o2, 0, W, OUT, frontWins, true);
  wall('z', o2, OUT, D - OUT, OUT, [win(4.2, 5.4)], true);
  wall('z', W - o2, OUT, D - OUT, OUT, [win(4.3, 5.4, { sill: 0, head: 2.1, win: false, door: true, exit: true })], true);
  // inner walls
  const corr = [door(1.5, 2.5, { c: C.teal, hinge: 'b' })];
  for (let i = 0; i < n; i++) corr.push(door(xC + i * wC + 0.35, xC + i * wC + 1.4, { c: C.violet, hinge: 'a' }));
  corr.push(door(xL + 0.35, xL + 1.35, { c: C.coral, hinge: 'a' }), door(xS + 0.7, xS + 1.7, { c: C.greyD, hinge: 'b', shut: true }));
  wall('x', zA, OUT, W - OUT, INN, corr);
  for (const x of [xC, ...Array.from({ length: n }, (_, i) => xC + (i + 1) * wC), xS]) wall('z', x, OUT, zA - INN / 2, INN);
  wall('x', zB, xP, W - OUT, INN, [door(xP + 1.6, xP + 2.5, { c: C.leaf, hinge: 'b', shut: true }), door(xT + 0.6, xT + 1.6, { c: C.sky, hinge: 'b', out: true, shut: true })]);
  const hatch = { a: 6.7, b: 8.6, sill: 0.9, head: 2.1, hatch: true };
  wall('z', xP, zB + INN / 2, D - OUT, INN, [hatch]);
  wall('z', xT, zB + INN / 2, D - OUT, INN);

  // ------------------------------------------------------------------ doors and windows
  stage = 'open';
  for (const w of wallsDrawn) for (const h of w.holes) {
    const put = (a, b, y0, y1, off, th, c, o) => w.ax === 'x' ? box(a, b, y0, y1, w.at + off - th / 2, w.at + off + th / 2, c, o) : box(w.at + off - th / 2, w.at + off + th / 2, y0, y1, a, b, c, o);
    const fr = 0.05, fc = h.door && !h.glass ? C.white : C.dark, dep = w.th + 0.02;
    put(h.a, h.a + fr, h.sill, h.head, 0, dep, fc); put(h.b - fr, h.b, h.sill, h.head, 0, dep, fc); put(h.a + fr, h.b - fr, h.head - fr, h.head, 0, dep, fc);
    if (!h.door) put(h.a + fr, h.b - fr, h.sill, h.sill + fr, 0, dep, fc);
    if (h.win) { windows.push({ ...h, ax: w.ax, at: w.at }); const m = (h.a + h.b) / 2; put(h.a + fr, m - 0.015, h.sill + fr, h.head - fr, 0, 0.02, C.glass, { m: 'glass' }); put(m + 0.015, h.b - fr, h.sill + fr, h.head - fr, 0, 0.02, C.glass, { m: 'glass' }); put(m - 0.015, m + 0.015, h.sill + fr, h.head - fr, 0, 0.05, fc); }
    if (h.exit) { put(h.a + fr, h.b - fr, 0, h.head - fr, 0, 0.05, C.leafD); put(h.a + 0.2, h.b - 0.2, 1.0, 1.06, -0.05, 0.05, C.steel); doors.push({ ...h, ax: w.ax, at: w.at }); continue; }
    if (h.door) {
      doors.push({ ...h, ax: w.ax, at: w.at });
      if (h.glass) { // two sliding leaves, parked open
        for (const [p, q] of [[h.a - 0.42, h.a + 0.42], [h.b - 0.42, h.b + 0.42]]) put(p, q, 0, h.head - fr, -0.16, 0.03, C.glass, { m: 'glass' });
        put(h.a - 0.45, h.b + 0.45, h.head - fr, h.head + 0.07, -0.16, 0.07, C.dark);
      } else if (h.shut) { put(h.a + fr, h.b - fr, 0, h.head - fr, 0, 0.045, h.c); put(h.hinge === 'a' ? h.b - 0.2 : h.a + 0.12, h.hinge === 'a' ? h.b - 0.12 : h.a + 0.2, 1.0, 1.04, h.out ? 0 : 0.0, 0.14, C.steel); }
      else { // a leaf standing open into the room, square to the wall
        const hx = h.hinge === 'a' ? h.a + fr + 0.02 : h.b - fr - 0.02, L = h.b - h.a - fr * 2;
        box(hx - 0.022, hx + 0.022, 0, h.head - fr, w.at - w.th / 2 - L, w.at - w.th / 2, h.c); box(hx - 0.07, hx + 0.07, 1.0, 1.04, w.at - w.th / 2 - L + 0.08, w.at - w.th / 2 - L + 0.16, C.steel);
      }
    }
  }

  // ------------------------------------------------------------------ furniture helpers
  const chair = (x, z, dir, c, o = {}) => { // dir: where the sitter looks, 'n' 's' 'e' 'w'
    const s = 0.23, v = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] }[dir];
    box(x - s, x + s, 0.4, 0.47, z - s, z + s, c); cyl(x, z, 0.035, 0.05, 0.4, C.steel); cyl(x, z, 0.2, 0.02, 0.05, C.steel);
    const bx = x - v[0] * s, bz = z - v[1] * s;
    v[0] ? box(bx - 0.03, bx + 0.03, 0.47, 0.88, z - s, z + s, c) : box(x - s, x + s, 0.47, 0.88, bz - 0.03, bz + 0.03, c);
  };
  const stool = (x, z, c) => { cyl(x, z, 0.17, 0.44, 0.52, c); cyl(x, z, 0.03, 0.04, 0.44, C.steel); cyl(x, z, 0.18, 0.02, 0.04, C.steel); };
  const table = (x0, x1, z0, z1, h, c) => { box(x0, x1, h - 0.04, h, z0, z1, c); for (const x of [x0 + 0.05, x1 - 0.05]) for (const z of [z0 + 0.05, z1 - 0.05]) box(x - 0.02, x + 0.02, 0, h - 0.04, z - 0.02, z + 0.02, C.greyD); };
  const basin = (x, z, dir) => { const v = { s: [0, 1], e: [1, 0], w: [-1, 0] }[dir]; box(x - 0.22, x + 0.22, 0.72, 0.86, z - 0.22, z + 0.22, C.white); cyl(x, z, 0.14, 0.855, 0.868, C.sky); cyl(x - v[0] * 0.17, z - v[1] * 0.17, 0.015, 0.86, 1.06, C.steel); box(x - (v[0] ? 0.03 : 0.1) - v[0] * 0.2, x + (v[0] ? 0.03 : 0.1) - v[0] * 0.2, 1.15, 1.4, z - (v[1] ? 0.03 : 0.1) - v[1] * 0.2, z + (v[1] ? 0.03 : 0.1) - v[1] * 0.2, C.teal); };
  const screen = (x, z, dir, y = 0.75, w = 0.5) => { // a monitor on a desk; dir: where the picture faces
    const v = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] }[dir], e = w / 2, t = 0.018;
    cyl(x, z, 0.1, y, y + 0.015, C.dark); box(x - 0.02, x + 0.02, y, y + 0.16, z - 0.02, z + 0.02, C.dark);
    v[0] ? box(x - t, x + t, y + 0.12, y + 0.45, z - e, z + e, C.dark) : box(x - e, x + e, y + 0.12, y + 0.45, z - t, z + t, C.dark);
    const px = x + v[0] * (t + 0.004), pz = z + v[1] * (t + 0.004);
    v[0] ? box(px - 0.003, px + 0.003, y + 0.14, y + 0.43, z - e + 0.02, z + e - 0.02, C.screen, { m: 'glow' }) : box(x - e + 0.02, x + e - 0.02, y + 0.14, y + 0.43, pz - 0.003, pz + 0.003, C.screen, { m: 'glow' });
  };
  const bin = (x, z, c) => { cyl(x, z, 0.12, 0, 0.36, c); cyl(x, z, 0.125, 0.36, 0.39, C.dark); };
  const plant = (x, z, s = 1) => { cyl(x, z, 0.17 * s, 0, 0.34 * s, C.clay); for (const [a, h, r] of [[0, 0.62, 0.2], [2.1, 0.74, 0.17], [4.2, 0.68, 0.18], [1, 0.92, 0.15]]) ball(x + Math.cos(a) * 0.1 * s, h * s, z + Math.sin(a) * 0.1 * s, r * s, a % 2 ? C.leaf : C.leafD); };
  const inS = 'furniture', cl = 'clinical', te = 'tech';

  // registration: a desk with two heights, for standing and for a wheelchair
  stage = inS;
  box(1.15, 1.75, 0, 1.0, 6.5, 7.75, C.violet); box(1.08, 1.82, 1.0, 1.05, 6.45, 7.8, C.timber);
  box(1.15, 1.21, 0, 0.74, 7.75, 9.1, C.violet); box(1.08, 1.82, 0.74, 0.78, 7.8, 9.15, C.timber); box(1.7, 1.75, 0, 0.74, 9.05, 9.1, C.violet);
  chair(0.75, 7.1, 'e', C.dark); chair(0.75, 8.4, 'e', C.dark);
  box(0.25, 0.5, 0, 1.9, 6.3, 7.4, C.timberD); for (let i = 0; i < 6; i++) box(0.5, 0.52, 0.12 + i * 0.3, 0.38 + i * 0.3, 6.34, 7.36, i % 2 ? C.white : C.sky);
  // waiting seats: a window row and, facing it, a row by the corridor, with a clear bay for a wheelchair
  const bay = { x0: xP - 1.25, x1: xP - 0.15, z0: 8.75, z1: D - OUT - 0.02 };
  let seats = 0;
  for (let x = 4.55; x + 0.3 < bay.x0; x += 0.6) { chair(x, 9.4, 'n', seats % 3 === 1 ? C.yellow : C.teal); seats++; }
  for (let x = 4.55; x + 0.3 < xP - 1.5; x += 0.6) { chair(x, 6.45, 's', seats % 3 === 1 ? C.yellow : C.teal); seats++; }
  for (let i = 0; i < Math.max(2, (n - 1) * 3); i++) { chair(5.0 + i * 0.6, 7.75, 's', i % 3 === 1 ? C.yellow : C.teal); seats++; }
  box(bay.x0, bay.x1, 0, 0.012, bay.z0, bay.z1, C.sky); marks.push({ t: 'rect', ...bay });
  plant(4.1, 9.45);
  stage = inS; box(0.22, 0.27, 1.2, 1.9, 8.0, 9.2, C.white); for (let i = 0; i < 3; i++) box(0.27, 0.28, 1.3 + i * 0.19, 1.4 + i * 0.19, 8.1, 9.1 - i * 0.2, [C.violet, C.teal, C.coral][i]);

  // vitals
  table(0.3, 0.9, 0.5, 1.8, 0.75, C.timber); stool(1.15, 1.1, C.dark); chair(1.0, 2.55, 'e', C.teal); chair(2.55, 0.6, 's', C.teal);
  // consulting rooms
  const turning = [];
  for (let i = 0; i < n; i++) {
    const x = xC + i * wC; stage = inS;
    table(x + 1.75, x + 3.1, 2.55, 3.2, 0.75, C.timber); chair(x + 2.75, 2.2, 's', C.dark); chair(x + 1.5, 3.4, 'e', C.violet); chair(x + 2.4, 3.48, 'n', C.violet);
    box(x + 3.0, x + 3.2, 1.25, 1.29, 2.2, 3.4, C.timberD); for (let b = 0; b < 7; b++) box(x + 3.03, x + 3.18, 1.29, 1.49 + (b % 3) * 0.04, 2.3 + b * 0.09, 2.37 + b * 0.09, [C.coral, C.teal, C.violet, C.yellow][b % 4]);
    turning.push({ x: x + 0.98, z: 1.95, r: 0.75 }); marks.push({ t: 'circle', x: x + 0.98, z: 1.95, r: 0.75 });
  }
  // lab benches
  box(xL + 0.15, xS - 0.15, 0, 0.86, 0.25, 0.85, C.white); box(xL + 0.1, xS - 0.08, 0.86, 0.9, 0.2, 0.9, C.steel); for (let i = 0; i < 5; i++) box(xL + 0.2 + i * 0.6, xL + 0.76 + i * 0.6, 0.06, 0.82, 0.85, 0.87, C.sky);
  stool(xL + 1.5, 1.15, C.dark);
  // store shelves
  for (const y of [0.1, 0.6, 1.1, 1.6]) box(xS + 0.12, xS + 0.52, y, y + 0.03, 1.0, 3.3, C.steel); for (const z of [1.0, 3.27]) box(xS + 0.12, xS + 0.52, 0, 1.95, z, z + 0.03, C.greyD);
  for (let s = 0; s < 4; s++) for (let b = 0; b < 5; b++) box(xS + 0.16, xS + 0.48, 0.13 + s * 0.5, 0.36 + s * 0.5 + (b % 2) * 0.06, 1.1 + b * 0.43, 1.46 + b * 0.43, [C.timber, C.white, C.sky, C.timberD][(s + b) % 4]);
  // pharmacy: shelves of boxes, a counter with a lower part
  box(xT - 0.42, xT - 0.08, 0, 0.1, 6.2, 9.5, C.greyD); for (let s = 0; s < 6; s++) { box(xT - 0.4, xT - 0.08, 0.1 + s * 0.34, 0.12 + s * 0.34, 6.2, 9.5, C.white); for (let b = 0; b < 13; b++) if ((s * 5 + b * 3) % 11) box(xT - 0.36, xT - 0.12, 0.12 + s * 0.34, 0.3 + s * 0.34 + ((b + s) % 3) * 0.035, 6.26 + b * 0.248, 6.46 + b * 0.248, [C.coral, C.white, C.teal, C.yellow, C.sky, C.violet][(b * 2 + s) % 6]); }
  box(xP - 0.28, xP + 0.34, 0.9, 0.94, 7.55, 8.6, C.timber); box(xP - 0.28, xP + 0.34, 0.74, 0.78, 6.7, 7.55, C.timber); box(xP - 0.03, xP + 0.03, 0.78, 0.9, 7.52, 7.55, C.timberD);
  stool(xP + 0.85, 7.7, C.dark); box(xP + 0.3, xP + 1.4, 0, 0.9, 9.2, 9.75, C.white);

  // ------------------------------------------------------------------ clinical equipment
  stage = cl;
  // vitals: weighing scale, height rule, blood pressure monitor, basin
  box(2.2, 2.6, 0, 0.06, 1.35, 1.75, C.dark); box(2.78, 2.86, 0.0, 1.95, 1.5, 1.6, C.steel); box(2.45, 2.86, 1.6, 1.63, 1.45, 1.65, C.coral);
  cyl(0.55, 2.75, 0.18, 0, 0.04, C.steel); cyl(0.55, 2.75, 0.02, 0.04, 1.15, C.steel); box(0.4, 0.7, 1.05, 1.3, 2.7, 2.8, C.white); box(0.44, 0.66, 1.09, 1.26, 2.8, 2.806, C.screen, { m: 'glow' }); basin(1.75, 0.45, 's'); bin(2.6, 3.4, C.yellow);
  for (let i = 0; i < n; i++) {
    const x = xC + i * wC;
    box(x + 1.15, x + 2.95, 0.5, 0.62, 0.35, 1.05, C.teal); box(x + 1.15, x + 1.6, 0.62, 0.72, 0.4, 1.0, C.white); box(x + 1.3, x + 2.8, 0.12, 0.5, 0.5, 0.9, C.grey); box(x + 1.2, x + 2.9, 0, 0.12, 0.45, 0.95, C.greyD);
    box(x + 1.05, x + 3.2, 2.25, 2.28, 1.27, 1.3, C.steel); for (let c = 0; c < 7; c++) box(x + 2.5 + c * 0.095, x + 2.57 + c * 0.095, 0.35, 2.24, 1.25 + (c % 2) * 0.05, 1.28 + (c % 2) * 0.05, C.sky);
    basin(x + 0.45, 0.45, 's'); bin(x + 0.3, 1.0, C.yellow); bin(x + 0.3, 1.32, C.coral);
    box(x + 1.95, x + 2.15, 0.75, 0.83, 2.7, 2.9, C.white); cyl(x + 2.05, 3.02, 0.05, 0.75, 0.8, C.coral);
  }
  // lab: sample chair, analyser, centrifuge, microscope, tube rack, sample fridge
  const lx = xL + 2.45, lz = 2.55; box(lx - 0.28, lx + 0.28, 0.42, 0.54, lz - 0.28, lz + 0.28, C.coral); box(lx + 0.24, lx + 0.32, 0.54, 1.15, lz - 0.28, lz + 0.28, C.coral); box(lx - 0.25, lx + 0.25, 0, 0.42, lz - 0.22, lz + 0.22, C.greyD); for (const s of [-1, 1]) box(lx - 0.35, lx + 0.2, 0.72, 0.78, lz + s * 0.34 - 0.07, lz + s * 0.34 + 0.07, C.white);
  box(xL + 0.3, xL + 1.05, 0.9, 1.38, 0.3, 0.8, C.white); box(xL + 0.36, xL + 0.7, 1.05, 1.3, 0.8, 0.806, C.screen, { m: 'glow' }); box(xL + 0.76, xL + 1.0, 0.98, 1.1, 0.8, 0.82, C.violet);
  cyl(xL + 1.38, 0.55, 0.19, 0.9, 1.12, C.steel); cyl(xL + 1.38, 0.55, 0.2, 1.12, 1.17, C.greyD);
  box(xL + 1.78, xL + 1.98, 0.9, 0.93, 0.4, 0.7, C.dark); box(xL + 1.86, xL + 1.9, 0.93, 1.25, 0.42, 0.48, C.dark); add('cyl', xL + 1.88, F + 1.18, 0.55, 0.07, 0.24, 0.07, C.white, { rx: 0.5 });
  box(xL + 2.2, xL + 2.6, 0.9, 0.96, 0.4, 0.62, C.white); for (let i = 0; i < 8; i++) cyl(xL + 2.24 + i * 0.046, 0.51, 0.015, 0.93, 1.05, [C.coral, C.violet, C.yellow][i % 3]);
  box(xL + 0.2, xL + 0.8, 0, 1.5, 1.35, 1.95, C.white); box(xL + 0.8, xL + 0.82, 0.08, 1.44, 1.38, 1.92, C.sky); bin(xS - 0.4, 1.3, C.yellow); basin(xS - 0.4, 0.55, 's');
  // store: vaccine fridge with a temperature display
  box(xS + 0.55, xS + 1.5, 0, 0.88, 0.28, 0.92, C.white); box(xS + 0.55, xS + 1.5, 0.88, 0.94, 0.26, 0.94, C.sky); box(xS + 1.12, xS + 1.42, 0.6, 0.77, 0.92, 0.926, '#7CFFB2', { m: 'glow', board: 'temp' });
  // toilet: seat, rails, basin
  box(xT + 1.3, xT + 1.7, 0, 0.42, 8.75, 9.3, C.white); box(xT + 1.27, xT + 1.73, 0.42, 0.47, 8.7, 9.3, C.sky); box(xT + 1.28, xT + 1.72, 0.45, 0.95, 9.42, 9.62, C.white); for (const x of [xT + 1.08, xT + 1.92]) { box(x - 0.02, x + 0.02, 0.74, 0.78, 8.7, 9.75, C.coral); box(x - 0.02, x + 0.02, 0, 0.74, 8.7, 8.74, C.coral); } basin(xT + 0.35, 8.3, 'e');

  // ------------------------------------------------------------------ power and network
  stage = te;
  screen(1.42, 6.78, 'w', 1.05); screen(1.42, 8.75, 'w', 0.78);
  box(1.36, 1.6, 0.78, 0.8, 8.02, 8.3, C.dark); box(1.45, 1.48, 0.8, 1.12, 8.04, 8.28, C.white); { const q = 0.028; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if ((i * 7 + j * 5 + i * j) % 3) box(1.481, 1.484, 0.87 + j * q, 0.87 + (j + 1) * q - 0.004, 8.075 + i * q, 8.075 + (i + 1) * q - 0.004, C.dark, { q: 1 }); }
  screen(0.55, 1.1, 'e'); for (let i = 0; i < n; i++) screen(xC + i * wC + 2.85, 2.85, 'n', 0.75, 0.46);
  screen(xL + 2.8, 0.6, 's', 0.9, 0.42); screen(xP + 0.12, 8.3, 'e', 0.94, 0.4);
  // token screen on a post beside the pharmacy hatch, seen from the seats
  cyl(xP - 0.3, 6.3, 0.2, 0, 0.03, C.dark); box(xP - 0.32, xP - 0.28, 0.03, 1.3, 6.28, 6.32, C.dark); box(xP - 0.34, xP - 0.28, 1.2, 1.8, 5.95, 6.65, C.dark, { keep: 1 }); box(xP - 0.348, xP - 0.341, 1.24, 1.76, 5.99, 6.61, C.screen, { m: 'glow', board: 'token', keep: 1 });
  // server cabinet, batteries, inverter
  box(xS + 1.6, xS + 2.06, 0, 1.6, 0.28, 0.8, C.dark); for (let i = 0; i < 7; i++) box(xS + 1.65, xS + 2.01, 0.25 + i * 0.18, 0.31 + i * 0.18, 0.8, 0.806, i % 2 ? '#7CFFB2' : C.screen, { m: 'glow' });
  for (let i = 0; i < 3; i++) box(xS + 1.62, xS + 2.04, 0, 0.42, 1.3 + i * 0.34, 1.6 + i * 0.34, C.leafD); box(xS + 1.9, xS + 2.08, 0.9, 1.4, 1.45, 2.05, C.yellow);
  // the cable tray along the corridor, a drop to every screen, wireless points
  const tray = 2.72; for (let x = 0.4; x < W - 0.4; x += 1.2) box(x, Math.min(x + 1.19, W - 0.3), tray, tray + 0.03, zA + 0.145, zA + 0.175, C.yellow, { m: 'wire' });
  const drop = (x, z, y, z0 = zA + 0.16) => { box(x - 0.012, x + 0.012, tray, tray + 0.02, Math.min(z, z0), Math.max(z, z0), C.yellow, { m: 'wire' }); box(x - 0.012, x + 0.012, y, tray, z - 0.012, z + 0.012, C.yellow, { m: 'wire' }); };
  drop(0.42, 1.1, 0.8); for (let i = 0; i < n; i++) drop(xC + i * wC + 3.12, 2.98, 0.8); drop(xL + 3.05, 0.45, 0.95); drop(xS + 1.83, 0.55, 1.6); drop(1.42, 6.6, 1.05); drop(1.3, 8.95, 0.78); drop(xP - 0.31, 6.3, 1.8); drop(xP + 0.12, 8.6, 1.0);
  for (const x of [W * 0.25, W * 0.75]) { cyl(x, 4.85, 0.13, 2.82, 2.88, C.white); cyl(x, 4.85, 0.03, 2.8, 2.82, '#7CFFB2', { m: 'glow' }); }

  // ------------------------------------------------------------------ outside: steps, a ramp of 1 in 12, planting
  stage = 'outside';
  const g = (x0, x1, y0, y1, z0, z1, c, o) => add('box', (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c, o);
  const pz = D + 0.36; // front edge of the slab
  g(1.6, 5.0, 0, F - 0.005, pz, pz + 1.5, C.paving); g(1.7, 3.3, 0, 0.2, pz + 1.5, pz + 1.8, C.paving); g(1.7, 3.3, 0, 0.1, pz + 1.8, pz + 2.1, C.paving);
  const run = 3.6, ang = Math.atan(F / run), len = Math.hypot(run, F);
  for (let i = 0; i < 6; i++) { const f0 = (i + 0.5) / 6; add('box', 5.0 + run * f0, F * (1 - f0) - 0.045, pz + 0.8, len / 6 - 0.01, 0.08, 1.2, C.paving, { rz: -ang }); }
  for (const z of [pz + 0.18, pz + 1.42]) { add('box', 5.0 + run / 2, F / 2 + 0.85, z, len, 0.045, 0.045, C.yellow, { rz: -ang }); for (let i = 0; i <= 4; i++) { const f0 = i / 4; g(5.0 + run * f0 - 0.02, 5.0 + run * f0 + 0.02, Math.max(0, F * (1 - f0) - 0.05), F * (1 - f0) + 0.85, z - 0.02, z + 0.02, C.steel); } }
  for (let i = 0; i < 4; i++) g(1.9 + (i % 2) * 0.05, 3.1 + (i % 2) * 0.05, 0.005, 0.035, pz + 2.25 + i * 0.5, pz + 2.65 + i * 0.5, C.paving);
  // name board on posts
  g(-0.05, 0.0, 0, 2.3, pz + 1.0, pz + 1.05, C.greyD); g(1.3, 1.35, 0, 2.3, pz + 1.0, pz + 1.05, C.greyD); g(-0.2, 1.5, 1.35, 2.35, pz + 1.05, pz + 1.1, C.violet); g(-0.14, 1.44, 1.41, 2.29, pz + 1.1, pz + 1.104, C.violet, { board: 'name' });
  // canopy over the entrance
  g(1.5, 4.3, F + 2.62, F + 2.7, D + 0.0, D + 1.7, C.violet, { can: 1 }); for (const x of [1.62, 4.18]) g(x - 0.03, x + 0.03, F, F + 2.62, D + 1.55, D + 1.61, C.dark, { can: 1 });
  // planters along the front, two trees
  for (let x = 9.2; x + 1.2 < W + 0.2; x += 1.6) { g(x, x + 1.2, 0, 0.42, pz + 0.1, pz + 0.55, C.clay); for (let i = 0; i < 4; i++) add('ball', x + 0.18 + i * 0.28, 0.55, pz + 0.32, 0.36, 0.42, 0.36, i % 2 ? C.leaf : C.leafD); }
  const tree = (x, z, s) => { add('cyl', x, 0.8 * s, z, 0.16 * s, 1.6 * s, 0.16 * s, C.timberD); for (const [a, r, h, q] of [[0, 0, 2.5, 1.5], [0.6, 0.55, 2.0, 1.15], [2.7, 0.6, 2.1, 1.2], [4.6, 0.55, 1.9, 1.1], [1.7, 0.3, 3.0, 1.0]]) add('ball', x + Math.cos(a) * r * s, h * s, z + Math.sin(a) * r * s, q * s, q * 0.92 * s, q * s, r > 0.5 ? C.leaf : C.leafD); };
  tree(-1.7, pz + 0.4, 1.05); tree(W + 1.7, pz - 1.6, 1.2); tree(-1.6, 1.6, 0.9);

  // ------------------------------------------------------------------ roof: panels, a parapet, solar
  stage = 'roof';
  const rx = Math.round((W + 0.2) / 1.15); for (let i = 0; i < rx; i++) for (let j = 0; j < 4; j++) { const sx = (W + 0.2) / rx, sz = (D + 0.2) / 4; add('box', -0.1 + sx * (i + 0.5), F + H + 0.08, -0.1 + sz * (j + 0.5), sx - 0.01, 0.16, sz - 0.01, C.white, { lift: 1, o: i + j * 0.5 }); }
  const par = (x0, x1, z0, z1) => add('box', (x0 + x1) / 2, F + H + 0.34, (z0 + z1) / 2, x1 - x0, 0.36, z1 - z0, C.wall, { lift: 1, o: 20 });
  par(-0.1, W + 0.1, -0.1, 0.06); par(-0.1, W + 0.1, D - 0.06, D + 0.1); par(-0.1, 0.06, 0.06, D - 0.06); par(W - 0.06, W + 0.1, 0.06, D - 0.06);
  const sc = Math.floor((W - 2.6) / 1.12); for (let r = 0; r < 3; r++) for (let i = 0; i < sc; i++) { const x = 0.9 + i * 1.12, z = 2.0 + r * 2.3; add('box', x + 0.52, F + H + 0.55, z, 1.06, 0.04, 1.7, C.solar, { lift: 1, rx: 0.2, o: 24 + i * 0.4 + r }); add('box', x + 0.52, F + H + 0.3, z - 0.6, 0.04, 0.5, 0.04, C.steel, { lift: 1, o: 23 }); }
  add('cyl', W - 1.0, F + H + 0.75, 1.3, 1.1, 1.1, 1.1, C.dark, { lift: 1, o: 32 });

  // ------------------------------------------------------------------ the people who work here, and the patient's route
  const staff = [[0.78, 7.1, C.violet, 1], [1.15, 1.1, C.teal, 1], ...Array.from({ length: n }, (_, i) => [xC + i * wC + 2.75, 2.24, C.violet, 1]), [xL + 2.15, 1.25, C.coral], [xP + 0.85, 7.7, C.leafD]].map(([x, z, c, sit]) => ({ x, z, c, sit: !!sit }));
  const c1 = xC, door1 = c1 + 0.9, ph = xP - 0.75;
  // each stop: where the visitor stands, what they look at (inside view), the view from above, and the way there
  const stops = [
    { id: 'arrive', at: [3.0, D + 4.6], look: [2.9, 1.5, D], way: [[3.0, D + 6.2]], out: 1, up: { r: 9.5, az: 24, el: 22, t: [3.4, 1.1, D + 0.6] } },
    { id: 'register', at: [2.75, 8.05], look: [1.2, 0.85, 7.9], way: [[2.5, D + 2.6], [2.8, D + 1.2], [2.9, D - 0.1]], up: { r: 6.6, az: 42, el: 47, t: [1.9, 0.9, 7.9] } },
    { id: 'wait', at: [n > 1 ? 4.6 : 4.2, 8.45], look: [xP, 1.25, 6.9], way: [[3.5, 8.4]], up: { r: 7.4 + n, az: -22, el: 48, t: [(4.4 + xP) / 2, 0.8, 8.0] } },
    { id: 'vitals', at: [1.6, 3.0], look: [1.85, 0.75, 1.0], way: [[3.6, 7.4], [3.2, 5.6], [2.1, 4.8], [2.0, 3.8]], up: { r: 6.4, az: 28, el: 54, t: [1.5, 0.8, 1.8] } },
    { id: 'consult', at: [c1 + 0.95, 2.55], look: [c1 + 2.5, 0.9, 1.75], way: [[2.0, 3.9], [2.4, 4.7], [door1, 4.7], [door1, 3.8]], up: { r: 6.6, az: -24, el: 54, t: [c1 + 1.7, 0.8, 1.9] } },
    { id: 'lab', at: [xL + 1.4, 3.05], look: [xL + 1.75, 0.95, 0.8], way: [[door1, 3.9], [door1 + 0.3, 4.75], [xL + 0.7, 4.75], [xL + 0.85, 3.8]], up: { r: 6.4, az: -18, el: 54, t: [xL + 1.7, 0.8, 1.8] } },
    { id: 'store', at: [xS + 1.15, 3.1], look: [xS + 1.3, 0.75, 0.8], way: [[xL + 0.85, 3.9], [xL + 1.2, 4.8], [xS + 1.0, 4.8], [xS + 1.2, 3.8]], staff: 1, up: { r: 6.2, az: -26, el: 56, t: [xS + 1.2, 0.8, 1.8] } },
    { id: 'pharmacy', at: [ph, 7.7], look: [xP + 1.5, 1.05, 7.7], way: [[xS + 1.2, 3.9], [xS + 0.9, 4.85], [xP - 0.6, 5.0], [xP - 1.1, 6.2]], up: { r: 6.8, az: -40, el: 46, t: [xP + 0.5, 0.9, 7.8] } },
  ];
  const pinAt = { register: [2.2, 7.6], wait: [(4.6 + xP) / 2, 8.3], vitals: [0.7, 1.5] }; for (const s of stops) { const r = rooms.find((r) => r.id === s.id || r.id === s.id + '1'); s.pin = pinAt[s.id] || (r ? [(r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2] : s.at); }
  const area = rooms.reduce((s, r) => s + r.w * r.d, 0);
  return { doctors: n, W, D, parts, rooms, doors, windows, walls: wallsDrawn, marks, seats, staff, stops, area, C, xP, xT, xL, xS };
}

// ------------------------------------------------------------------ the film's clock: when each part leaves and lands
export const TIME = { hold: 1.5, wave: 21.6, lift: 24.6, end: 27.0 };
const WINDOW = { ground: [1.5, 3.0], floor: [2.9, 4.9], walls: [4.6, 11.0], open: [10.4, 12.4], furniture: [12.0, 14.6], clinical: [14.2, 16.2], tech: [15.8, 17.6], outside: [17.2, 18.9], roof: [18.7, 20.6] };
export function schedule(plan, rand) {
  const by = {}; for (const p of plan.parts) (by[p.st] ??= []).push(p);
  for (const id in by) {
    const list = by[id]; list.forEach((p, i) => { p.key = p.o ?? i * 0.05; });
    list.sort((a, b) => a.key - b.key);
    const [a, b] = WINDOW[id];
    list.forEach((p, i) => {
      p.t0 = a + (b - a) * (i / Math.max(1, list.length - 1)) + rand() * 0.12; p.dur = 0.55 + rand() * 0.3; p.t1 = p.t0 + p.dur;
      const ang = rand() * 6.283, far = 0.6 + rand() * 2.2; p.fx = Math.cos(ang) * far; p.fz = Math.sin(ang) * far; p.fy = 3.2 + rand() * 2.6; p.sp = (rand() - 0.5) * 2.4; p.sh = 0.965 + rand() * 0.07;
    });
  }
  return plan;
}
export function seeded(s = 7) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
