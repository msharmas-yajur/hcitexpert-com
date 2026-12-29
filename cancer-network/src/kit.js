// A kit for drawing care centres as numbers: give it rooms, doors and furniture and it works out walls, windows, floors
// and the way between two places. Nothing here is a real centre. Units are metres: x runs along the front, z from the
// back wall to the front wall, y is up. The finished floor is F above the sheet of paper.
// The approach (numbers first, every part its own object with a build stage) follows Nyxera0x/blueprint, MIT licence.
// The first version of these shapes was drawn for hcitexpert.com/blueprint-clinic/.

export const F = 0.3, H = 3.0;
export const OUT = 0.2, INN = 0.12;

export const C = {
  slab: '#A9A7B8', white: '#F6F4EE', wall: '#EFEBE1', wallIn: '#F8F6F0', plinth: '#8E8AA6', timber: '#C99A66', timberD: '#A8794A',
  teal: '#2FA39A', violet: '#5B3BD6', yellow: '#EADF4A', coral: '#E8745A', sky: '#BFDDEC', grey: '#B9B7C9', greyD: '#6F6C85',
  dark: '#2A2740', steel: '#CDD3DA', leaf: '#6EA732', leafD: '#3F6B1F', clay: '#B8674A', glass: '#BFE3EE', concrete: '#A39FB0',
  screen: '#8FE3FF', green: '#7CFFB2', vinyl: '#DCE7E4', oak: '#D9B88C', tile: '#CBD3DE', paving: '#CFCBDD', solar: '#23366E', pane: '#7FA9C9', linen: '#FFFFFF', blue: '#6FA8DC',
};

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

export function centre({ id, W, D, storeys = 1, fine = true }) {
  const parts = [], rooms = [], doors = [], windows = [], walls = [], staff = [], marks = [], stops = [];
  let stage = 'ground';
  const add = (k, x, y, z, sx, sy, sz, c, o = {}) => { const p = { k, x, y, z, sx, sy, sz, c, st: stage, ...o }; parts.push(p); return p; };
  const box = (x0, x1, y0, y1, z0, z1, c, o) => add('box', (x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0), c, o);
  const cyl = (x, z, r, y0, y1, c, o) => add('cyl', x, F + (y0 + y1) / 2, z, r * 2, y1 - y0, r * 2, c, o);
  const ball = (x, y, z, r, c, o) => add('ball', x, F + y, z, r * 2, r * 2, r * 2, c, o);
  const as = (s, fn) => { const was = stage; stage = s; fn(); stage = was; };

  // ------------------------------------------------------------------ rooms, and the walls that follow from them
  // zone: rooms in the same zone have no wall between them. win: false for no windows, 'tall' for shop-front glass.
  const room = (rid, name, x0, x1, z0, z1, floor = 'vinyl', o = {}) => { const r = { id: rid, name, short: o.short || name, x0, x1, z0, z1, floor, w: x1 - x0, d: z1 - z0, zone: o.zone || rid, win: true, ...o }; rooms.push(r); return r; };
  const door = (x, z, w = 1.1, o = {}) => { doors.push({ x, z, w, ...o }); };
  const COURSES = fine ? Array.from({ length: 11 }, (_, i) => i * 0.3) : [0, 0.3, 0.9, 1.5, 2.1, 2.4, 3.0], BLOCK = fine ? 0.6 : 1.2;

  function lines() { // every stretch of wall: the edges of rooms, joined up, known as outer or inner
    const out = [], EPS = 1e-6;
    for (const ax of ['x', 'z']) {
      const [lo, hi, a0, a1] = ax === 'x' ? ['z0', 'z1', 'x0', 'x1'] : ['x0', 'x1', 'z0', 'z1'], ats = [...new Set(rooms.flatMap((r) => [r[lo], r[hi]]).map((v) => +v.toFixed(3)))];
      for (const at of ats) {
        const near = rooms.filter((r) => Math.abs(r[lo] - at) < EPS || Math.abs(r[hi] - at) < EPS), cuts = [...new Set(near.flatMap((r) => [r[a0], r[a1]]).map((v) => +v.toFixed(3)))].sort((p, q) => p - q); let run = null;
        for (let i = 0; i < cuts.length - 1; i++) {
          const a = cuts[i], b = cuts[i + 1], m = (a + b) / 2, on = near.filter((r) => r[a0] < m && r[a1] > m), zones = new Set(on.map((r) => r.zone)), solid = on.length === 1 || zones.size > 1, outer = on.length === 1, inward = outer ? (Math.abs(on[0][lo] - at) < EPS ? 1 : -1) : 0;
          if (solid && run && run.outer === outer && run.inward === inward && Math.abs(run.b - a) < EPS) run.b = b; else { run = solid ? { ax, at, a, b, outer, inward, holes: [], who: on } : null; if (run) out.push(run); }
        }
      }
    }
    return out;
  }

  function structure() {
    stage = 'ground';
    const pad = 0.35, sx = Math.max(1.9, W / 14), nx = Math.ceil((W + pad * 2) / sx), nz = Math.ceil((D + pad * 2) / sx);
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = (W + pad * 2) / nx, b = (D + pad * 2) / nz; add('box', -pad + a * (i + 0.5), (F - 0.03) / 2, -pad + b * (j + 0.5), a - 0.012, F - 0.03, b - 0.012, C.slab, { o: i + j * 0.6 }); }
    stage = 'floor';
    const big = fine ? 1 : 1.9;
    for (const r of rooms) {
      const [w, d] = r.floor === 'oak' ? [1.5 * big, 0.35 * big * (fine ? 1 : 1.4)] : [0.75 * big, 0.75 * big], cx = Math.max(1, Math.round(r.w / w)), cz = Math.max(1, Math.round(r.d / d)), a = r.w / cx, b = r.d / cz;
      for (let i = 0; i < cx; i++) for (let j = 0; j < cz; j++) add('box', r.x0 + a * (i + 0.5), F - 0.015, r.z0 + b * (j + 0.5), a - 0.008, 0.03, b - 0.008, C[r.floor], { v: 1, o: ((r.x0 + i * a) * 0.8 + j * 0.3) * 19 / W });
    }
    // walls: laid in courses of blocks, cut round every opening
    const L = lines();
    for (const d of doors) {
      const w = L.map((w) => { const [u, v] = w.ax === 'x' ? [d.x, d.z] : [d.z, d.x]; return { w, u, off: Math.abs(v - w.at) + Math.max(0, w.a - u, u - w.b) * 5 }; }).sort((p, q) => p.off - q.off)[0];
      if (w.off > 0.3) throw new Error(`${id}: no wall for the door at ${d.x}, ${d.z}`);
      const h = { a: w.u - d.w / 2, b: w.u + d.w / 2, sill: 0, head: d.glass ? 2.4 : 2.1, door: true, ...d }; h.a = w.u - d.w / 2; h.b = w.u + d.w / 2; w.w.holes.push(h);
    }
    for (const w of L) {
      w.th = w.outer ? OUT : INN; const at = w.outer ? w.at + w.inward * OUT / 2 : w.at; w.line = at;
      if (w.outer) for (const r of w.who.length ? rooms.filter((r) => (w.ax === 'x' ? Math.abs(r.z0 - w.at) < 1e-6 || Math.abs(r.z1 - w.at) < 1e-6 : Math.abs(r.x0 - w.at) < 1e-6 || Math.abs(r.x1 - w.at) < 1e-6)) : []) {
        if (!r.win) continue; const [a, b] = w.ax === 'x' ? [r.x0, r.x1] : [r.z0, r.z1]; if (b <= w.a || a >= w.b) continue;
        const tall = r.win === 'tall', len = b - a, ww = tall ? 1.5 : 1.2, n = Math.floor((len - 0.5) / (tall ? 1.8 : 2.2)); if (n < 1) { if (len > 1.5) w.holes.push({ a: (a + b) / 2 - 0.3, b: (a + b) / 2 + 0.3, sill: 1.5, head: 2.1, win: true }); continue; }
        for (let i = 0; i < n; i++) { const m = a + (len * (i + 0.5)) / n, h = { a: m - ww / 2, b: m + ww / 2, sill: tall ? 0.3 : 0.9, head: tall ? 2.4 : 2.1, win: true }; if (!w.holes.some((q) => q.a < h.b + 0.25 && q.b > h.a - 0.25)) w.holes.push(h); }
      }
      walls.push(w);
      stage = 'walls'; const { ax, a, b, th, outer } = w;
      for (let c = 0; c < COURSES.length - 1; c++) {
        const y0 = COURSES[c], y1 = COURSES[c + 1]; let runs = [[a, b]];
        for (const h of w.holes) if (h.head > y0 + 0.01 && h.sill < y1 - 0.01) runs = runs.flatMap(([p, q]) => h.b <= p || h.a >= q ? [[p, q]] : [[p, h.a], [h.b, q]].filter(([u, v]) => v - u > 0.01));
        for (const [p, q] of runs) {
          const cuts = [p]; for (let g = Math.ceil((p + 0.12) / BLOCK) * BLOCK + (c % 2 ? BLOCK / 2 : 0) - BLOCK; g < q - 0.12; g += BLOCK) if (g > p + 0.12) cuts.push(g); cuts.push(q);
          for (let i = 0; i < cuts.length - 1; i++) { const m = (cuts[i] + cuts[i + 1]) / 2, l = cuts[i + 1] - cuts[i], col = outer ? (c === 0 ? C.plinth : C.wall) : C.wallIn, o = { v: 1, o: y0 * 20 + (m * 0.35 + at * 0.12) * 19 / W }; if (ax === 'x') add('box', m, F + (y0 + y1) / 2, at, l, y1 - y0, th, col, o); else add('box', at, F + (y0 + y1) / 2, m, th, y1 - y0, l, col, o); }
        }
      }
      stage = 'open';
      for (const h of w.holes) {
        const put = (p, q, y0, y1, off, t, c, o) => ax === 'x' ? box(p, q, y0, y1, at + off - t / 2, at + off + t / 2, c, o) : box(at + off - t / 2, at + off + t / 2, y0, y1, p, q, c, o);
        const fr = 0.05, fc = h.door && !h.glass ? C.white : C.dark, dep = th + 0.02;
        put(h.a, h.a + fr, h.sill, h.head, 0, dep, fc); put(h.b - fr, h.b, h.sill, h.head, 0, dep, fc); put(h.a + fr, h.b - fr, h.head - fr, h.head, 0, dep, fc);
        if (h.win) { windows.push(h); put(h.a + fr, h.b - fr, h.sill, h.sill + fr, 0, dep, fc); put(h.a + fr, h.b - fr, h.sill + fr, h.head - fr, 0, 0.02, C.glass, { m: 'glass' }); if (fine) put((h.a + h.b) / 2 - 0.015, (h.a + h.b) / 2 + 0.015, h.sill + fr, h.head - fr, 0, 0.05, fc); continue; }
        const s = h.side || (outer ? w.inward : 1), l = h.b - h.a;
        if (h.arch) continue;
        if (h.shut) { put(h.a + fr, h.b - fr, 0, h.head - fr, 0, 0.045, h.c || C.greyD); put(h.b - 0.2, h.b - 0.12, 1.0, 1.04, 0, 0.14, C.steel); continue; }
        if (h.glass) { for (const [p, q] of [[h.a - l * 0.22, h.a + l * 0.2], [h.b - l * 0.2, h.b + l * 0.22]]) put(p, q, 0, h.head - fr, s * 0.16, 0.03, C.glass, { m: 'glass' }); put(h.a - l * 0.24, h.b + l * 0.24, h.head - fr, h.head + 0.07, s * 0.16, 0.07, C.dark); continue; }
        // a sliding door, parked open beside its opening
        const back = h.park === 'b' ? [h.b - 0.06, h.b + l - 0.1] : [h.a - l + 0.1, h.a + 0.06]; h.leaf = back; h.s = s;
        put(back[0], back[1], 0.01, h.head - 0.02, s * (th / 2 + 0.035), 0.04, h.c || C.teal); put(back[0] - 0.02, (h.park === 'b' ? back[1] : h.b) + 0.02, h.head - 0.02, h.head + 0.05, s * (th / 2 + 0.035), 0.06, C.steel);
      }
    }
  }

  // ------------------------------------------------------------------ furniture and equipment. dir: where it faces, 'n' 's' 'e' 'w'
  // loc gives boxes in the thing's own frame: u to the side, v forward.
  const loc = (x, z, dir) => {
    const map = { s: (u, v) => [x + u, z + v], n: (u, v) => [x - u, z - v], e: (u, v) => [x + v, z - u], w: (u, v) => [x - v, z + u] }[dir], side = dir === 'e' || dir === 'w';
    const b = (u0, u1, y0, y1, v0, v1, c, o) => { const [xa, za] = map(u0, v0), [xb, zb] = map(u1, v1); return box(Math.min(xa, xb), Math.max(xa, xb), y0, y1, Math.min(za, zb), Math.max(za, zb), c, o); };
    b.tilt = (u0, u1, y0, y1, v0, v1, c, th, o) => b(u0, u1, y0, y1, v0, v1, c, { ...o, [side ? 'rz' : 'rx']: (dir === 's' || dir === 'w' ? -1 : 1) * th });
    b.cyl = (u, v, r, y0, y1, c, o) => { const [p, q] = map(u, v); return cyl(p, q, r, y0, y1, c, o); };
    b.disc = (u, y, v, r, t, c, o) => { const [p, q] = map(u, v); return add('cyl', p, F + y, q, r * 2, t, r * 2, c, { ...o, [side ? 'rz' : 'rx']: Math.PI / 2 }); }; // a drum lying on its side, axis forward
    b.at = map; return b;
  };
  const K = {
    chair(x, z, dir, c = C.teal) { const b = loc(x, z, dir); b(-0.23, 0.23, 0.4, 0.47, -0.23, 0.23, c); b.cyl(0, 0, 0.035, 0.02, 0.4, C.steel); b.cyl(0, 0, 0.2, 0, 0.03, C.steel); b(-0.23, 0.23, 0.47, 0.88, -0.26, -0.2, c); },
    seats(x, z, n, dir, step = 0.6, accent = 3) { const e = dir === 'n' || dir === 's'; for (let i = 0; i < n; i++) K.chair(e ? x + i * step : x, e ? z : z + i * step, dir, i % accent === 1 ? C.yellow : C.teal); K.count += n; },
    count: 0,
    stool(x, z, c = C.dark) { cyl(x, z, 0.17, 0.44, 0.52, c); cyl(x, z, 0.03, 0.04, 0.44, C.steel); cyl(x, z, 0.18, 0.01, 0.04, C.steel); },
    table(x0, x1, z0, z1, h = 0.75, c = C.timber) { box(x0, x1, h - 0.04, h, z0, z1, c); for (const x of [x0 + 0.05, x1 - 0.05]) for (const z of [z0 + 0.05, z1 - 0.05]) box(x - 0.02, x + 0.02, 0, h - 0.04, z - 0.02, z + 0.02, C.greyD); },
    bench(x0, x1, z0, z1, c = C.white) { box(x0, x1, 0, 0.86, z0, z1, c); box(x0 - 0.03, x1 + 0.03, 0.86, 0.9, z0 - 0.03, z1 + 0.03, C.steel); },
    shelf(x0, x1, z0, z1, n = 5, long = 'z') { for (let s = 0; s < 4; s++) { box(x0, x1, 0.1 + s * 0.5, 0.13 + s * 0.5, z0, z1, C.steel); const len = long === 'z' ? z1 - z0 : x1 - x0; for (let i = 0; i < n; i++) { const a = (long === 'z' ? z0 : x0) + (len * i) / n + 0.04, e = a + len / n - 0.1, y1 = 0.36 + s * 0.5 + (i % 2) * 0.06, col = [C.timber, C.white, C.sky, C.coral, C.teal, C.violet][(s * 2 + i) % 6]; long === 'z' ? box(x0 + 0.04, x1 - 0.04, 0.13 + s * 0.5, y1, a, e, col) : box(a, e, 0.13 + s * 0.5, y1, z0 + 0.04, z1 - 0.04, col); } } },
    basin(x, z, dir) { const b = loc(x, z, dir); b(-0.22, 0.22, 0.72, 0.86, -0.22, 0.22, C.white); b.cyl(0, 0, 0.14, 0.855, 0.868, C.sky); b.cyl(0, -0.17, 0.015, 0.86, 1.06, C.steel); b(-0.1, 0.1, 1.15, 1.4, -0.22, -0.17, C.teal); },
    bin(x, z, c = C.yellow) { cyl(x, z, 0.12, 0, 0.36, c); cyl(x, z, 0.125, 0.36, 0.39, C.dark); },
    plant(x, z, s = 1) { cyl(x, z, 0.17 * s, 0, 0.34 * s, C.clay); for (const [a, h, r] of [[0, 0.62, 0.2], [2.1, 0.74, 0.17], [4.2, 0.68, 0.18], [1, 0.92, 0.15]]) ball(x + Math.cos(a) * 0.1 * s, h * s, z + Math.sin(a) * 0.1 * s, r * s, a % 2 ? C.leaf : C.leafD); },
    screen(x, z, dir, y = 0.75, w = 0.5) { as('tech', () => { const b = loc(x, z, dir), e = w / 2; b.cyl(0, 0, 0.1, y, y + 0.015, C.dark); b(-0.02, 0.02, y, y + 0.16, -0.02, 0.02, C.dark); b(-e, e, y + 0.12, y + 0.45, -0.018, 0.018, C.dark); b(-e + 0.02, e - 0.02, y + 0.14, y + 0.43, 0.019, 0.025, C.screen, { m: 'glow' }); }); },
    desk(x, z, dir, w = 1.4) { const b = loc(x, z, dir); b(-w / 2, w / 2, 0.71, 0.75, -0.33, 0.33, C.timber); b(-w / 2, -w / 2 + 0.05, 0, 0.71, -0.3, 0.3, C.greyD); b(w / 2 - 0.05, w / 2, 0, 0.71, -0.3, 0.3, C.greyD); const back = { n: 's', s: 'n', e: 'w', w: 'e' }[dir], [sx, sz] = b.at(w * 0.22, 0); K.screen(sx, sz, back, 0.75, 0.46); }, // the person sits behind it, looking along dir
    wallScreen(x, z, dir, w = 1.8, y = 1.05, h = 0.95, bd) { as('tech', () => { const b = loc(x, z, dir); b(-w / 2, w / 2, y, y + h, -0.03, 0.03, C.dark, { keep: 1 }); const p = b(-w / 2 + 0.04, w / 2 - 0.04, y + 0.04, y + h - 0.04, 0.031, 0.037, C.screen, { m: 'glow', keep: 1, board: bd, face: dir }); return p; }); },
    couch(x, z, dir, c = C.teal) { as('clinical', () => { const b = loc(x, z, dir); b(-0.35, 0.35, 0.5, 0.62, -0.9, 0.9, c); b(-0.3, 0.3, 0.62, 0.72, -0.86, -0.45, C.white); b(-0.22, 0.22, 0.1, 0.5, -0.75, 0.75, C.grey); b(-0.28, 0.28, 0, 0.1, -0.85, 0.85, C.greyD); }); }, // head at the back
    curtain(x0, x1, z0, z1) { as('clinical', () => { const alongX = x1 - x0 > z1 - z0, n = Math.round((alongX ? x1 - x0 : z1 - z0) / 0.12); box(x0 - 0.01, x1 + 0.01, 2.25, 2.28, z0 - 0.01, z1 + 0.01, C.steel); for (let i = 0; i < n; i++) alongX ? box(x0 + i * 0.12, x0 + i * 0.12 + 0.1, 0.35, 2.24, z0 + (i % 2) * 0.05, z0 + 0.03 + (i % 2) * 0.05, C.sky) : box(x0 + (i % 2) * 0.05, x0 + 0.03 + (i % 2) * 0.05, 0.35, 2.24, z0 + i * 0.12, z0 + i * 0.12 + 0.1, C.sky); }); },
    drip(x, z, c = C.sky) { cyl(x, z, 0.16, 0, 0.03, C.greyD); cyl(x, z, 0.014, 0.03, 1.78, C.steel, { keep: 1 }); box(x - 0.05, x + 0.05, 1.42, 1.66, z - 0.02, z + 0.02, c, { keep: 1 }); },
    pump(x, z, dir) { K.drip(x, z); const b = loc(x, z, dir); b(-0.09, 0.09, 1.0, 1.24, -0.05, 0.07, C.white); b(-0.07, 0.07, 1.12, 1.21, 0.07, 0.075, C.green, { m: 'glow' }); },
    recliner(x, z, dir, c = C.teal, who) { as('clinical', () => { const b = loc(x, z, dir); b(-0.32, 0.32, 0.36, 0.5, -0.3, 0.32, c); b.tilt(-0.32, 0.32, 0.42, 1.12, -0.52, -0.38, c, 0.5); b.tilt(-0.28, 0.28, 0.22, 0.32, 0.3, 0.88, c, 0.28); for (const s of [-1, 1]) b(s * 0.38 - 0.06, s * 0.38 + 0.06, 0.2, 0.62, -0.3, 0.3, C.white); b(-0.26, 0.26, 0, 0.36, -0.25, 0.25, C.greyD); const [px, pz] = b.at(0.62, -0.35); K.pump(px, pz, dir); if (who) { const [a, q] = b.at(0, -0.04); K.person(a, q, who, 'sit', dir); } }); },
    bed(x, z, dir, who, o = {}) { as('clinical', () => { const b = loc(x, z, dir); b(-0.46, 0.46, 0.38, 0.5, -1.0, 1.0, C.steel); b(-0.44, 0.44, 0.5, 0.64, -0.98, 0.98, C.linen); b(-0.3, 0.3, 0.64, 0.74, -0.92, -0.55, C.sky); b(-0.45, 0.45, 0.6, 0.68, -0.25, 0.98, o.c || C.blue); b(-0.48, 0.48, 0.3, 1.0, -1.06, -1.0, C.timber); b(-0.46, 0.46, 0.3, 0.8, 1.0, 1.05, C.timber); for (const [u, v] of [[-0.4, -0.85], [0.4, -0.85], [-0.4, 0.85], [0.4, 0.85]]) b.cyl(u, v, 0.05, 0, 0.38, C.greyD);
      if (o.drip !== 0) { const [px, pz] = b.at(0.72, -0.8); K.pump(px, pz, dir); } if (o.monitor) { const [mx, mz] = b.at(-0.75, -0.8); cyl(mx, mz, 0.03, 0, 1.25, C.steel); const m = loc(mx, mz, dir); m(-0.2, 0.2, 1.2, 1.5, -0.03, 0.03, C.dark, { keep: 1 }); m(-0.17, 0.17, 1.23, 1.47, 0.031, 0.036, C.green, { m: 'glow', keep: 1 }); }
      if (who) { const [a, q] = b.at(0, -0.1); K.person(a, q, who, 'lie', dir); } }); },
    ultrasound(x, z, dir) { as('clinical', () => { const b = loc(x, z, dir); b(-0.25, 0.25, 0.1, 0.8, -0.25, 0.2, C.white); b(-0.28, 0.28, 0.8, 0.86, -0.25, 0.35, C.greyD); b(-0.03, 0.03, 0.86, 1.15, -0.2, -0.14, C.greyD); b(-0.25, 0.25, 1.1, 1.48, -0.2, -0.16, C.dark); b(-0.23, 0.23, 1.12, 1.46, -0.16, -0.155, C.screen, { m: 'glow' }); }); },
    mammo(x, z, dir) { as('clinical', () => { const b = loc(x, z, dir); b(-0.3, 0.3, 0, 0.12, -0.3, 0.2, C.greyD); b(-0.16, 0.16, 0.12, 1.95, -0.25, -0.02, C.white, { keep: 1 }); b(-0.16, 0.16, 1.55, 1.85, -0.02, 0.42, C.white, { keep: 1 }); b(-0.14, 0.14, 1.0, 1.07, -0.02, 0.42, C.dark); b(-0.13, 0.13, 1.18, 1.2, -0.02, 0.4, C.glass, { m: 'glass' }); }); },
    scanner(x, z, dir, { deep = 0.9, c = C.violet } = {}) { as('clinical', () => { const b = loc(x, z, dir); b(-1.05, 1.05, 0.05, 1.95, -deep / 2, deep / 2, C.white, { keep: 1 }); b(-1.05, 1.05, 0, 0.05, -deep / 2 - 0.03, deep / 2 + 0.03, C.greyD); for (const s of [-1, 1]) { b.disc(0, 1.0, s * (deep / 2 + 0.006), 0.62, 0.02, c, { keep: 1 }); b.disc(0, 1.0, s * (deep / 2 + 0.014), 0.42, 0.02, C.dark, { keep: 1 }); } b(-0.24, 0.24, 0.84, 0.92, -deep / 2 - 0.1, deep / 2 + 2.05, C.white); b(-0.2, 0.2, 0.92, 0.97, deep / 2 + 0.05, deep / 2 + 2.0, C.teal); b(-0.22, 0.22, 0, 0.84, deep / 2 + 0.55, deep / 2 + 1.7, C.grey); b(-0.95, -0.7, 1.5, 1.7, deep / 2, deep / 2 + 0.01, C.screen, { m: 'glow', keep: 1 }); }); }, // the table runs forward
    linac(x, z, dir) { as('clinical', () => { const b = loc(x, z, dir), k = { keep: 1 }; b(-0.85, 0.85, 0, 2.15, -1.75, -1.05, C.white, k); b.disc(0, 1.25, -1.0, 0.72, 0.14, C.grey, k); b(-0.36, 0.36, 1.75, 2.35, -1.0, 0.35, C.white, k); b(-0.34, 0.34, 1.62, 2.4, 0.1, 0.62, C.violet, k); b.cyl(0, 0.36, 0.24, 1.42, 1.62, C.dark, k); b(-0.55, 0.55, 0.5, 0.6, -0.9, -0.1, C.grey, k); b(-0.26, 0.26, 0.86, 0.94, -0.1, 2.0, C.dark); b(-0.24, 0.24, 0.94, 0.99, 0.0, 1.95, C.teal); b(-0.28, 0.28, 0, 0.86, 1.0, 1.7, C.greyD); b(-0.9, 0.9, 0, 0.015, 0.2, 2.1, C.greyD); }); }, // the beam comes down at v = 0.36
    theatre(x, z, dir, who) { as('clinical', () => { const b = loc(x, z, dir), k = { keep: 1 }; b(-0.27, 0.27, 0.86, 0.98, -1.0, 1.0, C.dark); b(-0.29, 0.29, 0.98, 1.04, -0.55, 1.0, C.teal); b(-0.18, 0.18, 0.1, 0.86, -0.25, 0.25, C.steel); b(-0.32, 0.32, 0, 0.1, -0.55, 0.55, C.greyD);
      for (const [u, r] of [[-0.45, 0.33], [0.5, 0.26]]) { b.cyl(u, 0.1, r, 2.05, 2.15, C.white, k); b.cyl(u, 0.1, r * 0.8, 2.035, 2.05, C.yellow, { m: 'glow', keep: 1 }); } b(-0.45, 1.75, 2.15, 2.21, 0.07, 0.13, C.steel, k); b(1.69, 1.77, 0, 2.2, 0.06, 0.14, C.steel, k);
      b(-0.35, 0.35, 0.05, 1.3, -1.95, -1.4, C.white); b(-0.3, 0.3, 1.3, 1.62, -1.8, -1.74, C.dark, k); b(-0.27, 0.27, 1.33, 1.59, -1.74, -1.735, C.green, { m: 'glow', keep: 1 }); b(-1.35, -0.75, 0.82, 0.88, 0.45, 1.35, C.steel); b(-1.33, -0.77, 0.88, 0.9, 0.48, 1.32, C.sky); for (const v of [0.5, 1.3]) for (const u of [-1.3, -0.8]) b.cyl(u, v, 0.02, 0, 0.82, C.steel);
      if (who) { const [a, q] = b.at(0, -0.15); K.person(a, q, who, 'lie', dir, 1.02); } }); },
    robot(x, z, dir) { as('clinical', () => { const b = loc(x, z, dir), k = { keep: 1 }; b(-0.35, 0.35, 0, 0.35, -0.45, 0.35, C.white); b(-0.17, 0.17, 0.35, 1.85, -0.35, -0.05, C.white, k); b(-0.5, 0.5, 1.7, 1.9, -0.2, 0.15, C.grey, k); for (const u of [-0.42, -0.14, 0.14, 0.42]) { b(u - 0.05, u + 0.05, 1.62, 1.72, 0.1, 0.75, C.white, k); b(u - 0.035, u + 0.035, 1.12, 1.66, 0.68, 0.76, C.violet, k); } }); }, // four arms reaching forward over the patient
    console(x, z, dir) { as('clinical', () => { const b = loc(x, z, dir); b(-0.4, 0.4, 0, 0.7, -0.05, 0.3, C.white); b(-0.35, 0.35, 0.7, 1.35, 0.0, 0.35, C.white); b(-0.22, 0.22, 1.1, 1.25, -0.03, 0.0, C.dark); }); K.stool(x - { n: 0, s: 0, e: 0.6, w: -0.6 }[dir], z - { n: -0.6, s: 0.6, e: 0, w: 0 }[dir]); },
    cabinet(x, z, dir) { as('clinical', () => { const b = loc(x, z, dir), k = { keep: 1 }; b(-0.7, 0.7, 0, 0.78, -0.4, 0.35, C.white); b(-0.7, 0.7, 0.78, 0.84, -0.4, 0.4, C.steel); b(-0.7, 0.7, 0.84, 1.75, -0.4, -0.32, C.white, k); for (const s of [-1, 1]) b(s * 0.68 - 0.03, s * 0.68 + 0.03, 0.84, 1.75, -0.32, 0.3, C.white, k); b(-0.71, 0.71, 1.75, 2.1, -0.4, 0.32, C.sky, k); b(-0.65, 0.65, 1.05, 1.75, 0.27, 0.29, C.glass, { m: 'glass', keep: 1 }); for (let i = 0; i < 5; i++) b(-0.45 + i * 0.2, -0.36 + i * 0.2, 0.84, 1.0, -0.15, -0.07, [C.coral, C.yellow, C.violet][i % 3]); }); }, // a biosafety cabinet
    fridge(x, z, dir, c = C.sky) { as('clinical', () => { const b = loc(x, z, dir); b(-0.35, 0.35, 0, 1.45, -0.35, 0.3, C.white); b(-0.31, 0.31, 0.08, 1.39, 0.3, 0.32, c); b(0.18, 0.3, 1.15, 1.25, 0.32, 0.325, C.green, { m: 'glow' }); }); },
    analyser(x, z, dir, w = 0.7) { as('clinical', () => { const b = loc(x, z, dir); b(-w / 2, w / 2, 0.9, 1.38, -0.25, 0.25, C.white); b(-w / 2 + 0.06, 0.02, 1.05, 1.3, 0.25, 0.256, C.screen, { m: 'glow' }); b(0.08, w / 2 - 0.05, 0.98, 1.1, 0.25, 0.27, C.violet); }); },
    microscope(x, z, dir) { as('clinical', () => { const b = loc(x, z, dir); b(-0.1, 0.1, 0.9, 0.93, -0.15, 0.15, C.dark); b(-0.02, 0.02, 0.93, 1.25, -0.13, -0.07, C.dark); b.tilt(-0.035, 0.035, 1.08, 1.32, 0, 0.07, C.white, 0.5); }); },
    tubes(x, z, n = 8) { as('clinical', () => { box(x - 0.22, x + 0.22, 0.9, 0.96, z - 0.1, z + 0.1, C.white); for (let i = 0; i < n; i++) cyl(x - 0.18 + (i * 0.36) / (n - 1), z, 0.015, 0.93, 1.05, [C.coral, C.violet, C.yellow][i % 3]); }); },
    rack(x, z, dir) { as('tech', () => { const b = loc(x, z, dir); b(-0.25, 0.25, 0, 1.6, -0.3, 0.3, C.dark); for (let i = 0; i < 7; i++) b(-0.2, 0.2, 0.25 + i * 0.18, 0.31 + i * 0.18, 0.3, 0.306, i % 2 ? C.green : C.screen, { m: 'glow' }); }); },
    battery(x, z, n = 3) { as('tech', () => { for (let i = 0; i < n; i++) box(x - 0.2, x + 0.2, 0, 0.42, z + i * 0.34, z + 0.3 + i * 0.34, C.leafD); }); },
    toilet(x, z, dir) { as('clinical', () => { const b = loc(x, z, dir); b(-0.2, 0.2, 0, 0.42, -0.3, 0.3, C.white); b(-0.22, 0.22, 0.42, 0.47, -0.3, 0.33, C.sky); b(-0.22, 0.22, 0.45, 0.95, -0.55, -0.35, C.white); for (const s of [-1, 1]) { b(s * 0.42 - 0.02, s * 0.42 + 0.02, 0.74, 0.78, -0.6, 0.35, C.coral); b(s * 0.42 - 0.02, s * 0.42 + 0.02, 0, 0.74, 0.31, 0.35, C.coral); } }); },
    reception(x, z, dir, len = 2.6) { const b = loc(x, z, dir), h = len / 2, m = h * 0.1; b(-h, m, 0, 1.0, -0.3, 0.3, C.violet); b(-h - 0.05, m + 0.05, 1.0, 1.05, -0.36, 0.38, C.timber); b(m, h, 0, 0.74, -0.3, -0.24, C.violet); b(m + 0.05, h + 0.05, 0.74, 0.78, -0.36, 0.38, C.timber); b(h - 0.05, h, 0, 0.74, -0.24, 0.3, C.violet); const back = { n: 's', s: 'n', e: 'w', w: 'e' }[dir], [p, q] = b.at(-h * 0.5, 0); K.screen(p, q, back, 1.05); const [r, s] = b.at(h * 0.6, 0); K.screen(r, s, back, 0.78); for (const u of [-h * 0.5, h * 0.6]) { const [e, f] = b.at(u, -0.75); K.chair(e, f, dir, C.dark); K.person(e, f, u < 0 ? C.violet : C.teal, 'sit', dir); } }, // a desk with two heights: 105 cm to stand at, 78 cm for a wheelchair
    exam(x0, z0, c = C.violet, o = {}) { // a consulting room 3.4 m wide or more, 3.6 m deep or more, door on the z1 side unless o.flip
      const w = o.w || 3.4, d = o.d || 3.6, Z = (v) => (o.flip ? z0 + d - v : z0 + v), n = o.flip ? 'n' : 's', s = o.flip ? 's' : 'n';
      K.couch(x0 + w - 1.25, Z(0.65), 'w'); K.table(x0 + w - 1.6, x0 + w - 0.25, Math.min(Z(2.55), Z(3.2)), Math.max(Z(2.55), Z(3.2))); K.chair(x0 + w - 0.7, Z(2.2), n, C.dark); K.person(x0 + w - 0.7, Z(2.2), c, 'sit', n); K.chair(x0 + w - 1.95, Z(2.9), 'e', C.violet); K.screen(x0 + w - 0.6, Z(2.8), s, 0.75, 0.46); K.basinAt(x0 + 0.45, Z(0.45), n); K.bin(x0 + 0.3, Z(1.0));
    },
    basinAt(x, z, dir) { as('clinical', () => K.basin(x, z, dir)); },
    person(x, z, c, pose = 'stand', dir = 's', lift = 0) { staff.push({ x, z, c, pose, dir, lift }); },
    // thick concrete round a treatment room, with an indirect way in: along the side, then round the end of an inner wall
    bunker(r, t = 1.0, { gate = 1.4, inner = 0.8, side = 'x0' } = {}) {
      as('walls', () => {
        const put = (x0, x1, z0, z1) => { const n = Math.max(1, Math.round((x1 - x0) / 1.5)), m = Math.max(1, Math.round((z1 - z0) / 1.5)); for (let y = 0; y < 5; y++) for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) box(x0 + ((x1 - x0) * i) / n + 0.005, x0 + ((x1 - x0) * (i + 1)) / n - 0.005, y * 0.6, y * 0.6 + 0.595, z0 + ((z1 - z0) * j) / m + 0.005, z0 + ((z1 - z0) * (j + 1)) / m - 0.005, C.concrete, { o: y * 12 + (i + j) * 0.5, solid: 1 }); };
        const x0 = r.x0 + 0.1, x1 = r.x1 - 0.1, z0 = r.z0 + 0.1, z1 = r.z1 - 0.06, L = side === 'x0', g0 = L ? x0 + t : x1 - t - gate, g1 = g0 + gate;
        put(x0, x1, z0, z0 + t); put(x0, x0 + t, z0 + t, z1); put(x1 - t, x1, z0 + t, z1); L ? put(g1, x1 - t, z1 - t, z1) : put(x0 + t, g0, z1 - t, z1); // the way in is left open in the front wall
        L ? put(g1, g1 + inner, z0 + t + gate + 0.2, z1 - t) : put(g0 - inner, g0, z0 + t + gate + 0.2, z1 - t);
        r.gate = (g0 + g1) / 2; r.in = { x0: L ? g1 + inner : x0 + t, x1: L ? x1 - t : g0 - inner, z0: z0 + t, z1: z1 - t };
      });
      return r;
    },
  };

  // ------------------------------------------------------------------ outside: one slope of 1 in 12 for everybody, a sign, planting, vehicles
  const g = (x0, x1, y0, y1, z0, z1, c, o) => add('box', (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c, o);
  const pz = D + 0.36, run = F * 12, land = 1.5;
  function outside({ door: dx, wide = 2.4, sign, canopy = C.violet }) {
    stage = 'outside'; const a = dx - wide / 2, b = dx + wide / 2, ang = Math.atan(F / run), len = Math.hypot(run, F);
    g(a - 0.5, b + 0.5, 0, F - 0.005, pz, pz + land, C.paving);
    for (let i = 0; i < 6; i++) { const f = (i + 0.5) / 6; add('box', dx, F * (1 - f) - 0.045, pz + land + run * f, wide, 0.08, len / 6 - 0.01, C.paving, { rx: ang }); }
    for (const x of [a + 0.05, b - 0.05]) { add('box', x, F / 2 + 0.85, pz + land + run / 2, 0.045, 0.045, len, C.yellow, { rx: ang }); for (let i = 0; i <= 4; i++) { const f = i / 4; g(x - 0.02, x + 0.02, Math.max(0, F * (1 - f) - 0.05), F * (1 - f) + 0.85, pz + land + run * f - 0.02, pz + land + run * f + 0.02, C.steel); } }
    g(a - 0.3, b + 0.3, F + 2.62, F + 2.72, D, D + 1.75, canopy, { can: 1 }); for (const x of [a - 0.2, b + 0.2]) g(x - 0.04, x + 0.04, F, F + 2.62, D + 1.6, D + 1.68, C.dark, { can: 1 });
    const k = Math.max(1, W / 26), sx = sign; g(sx, sx + 0.06 * k, 0, 2.4 * k, pz + 1.9, pz + 1.96, C.greyD); g(sx + 1.9 * k, sx + 1.96 * k, 0, 2.4 * k, pz + 1.9, pz + 1.96, C.greyD); g(sx - 0.15 * k, sx + 2.11 * k, 1.3 * k, 2.5 * k, pz + 1.96, pz + 2.02, C.violet); g(sx - 0.08 * k, sx + 2.04 * k, 1.36 * k, 2.44 * k, pz + 2.02, pz + 2.026, C.violet, { board: 'name-' + id, face: 's' });
  }
  const planters = (x0, x1) => { stage = 'outside'; for (let x = x0; x + 1.2 < x1; x += 1.7) { g(x, x + 1.2, 0, 0.42, pz + 0.1, pz + 0.55, C.clay); for (let i = 0; i < 4; i++) add('ball', x + 0.18 + i * 0.28, 0.55, pz + 0.32, 0.36, 0.42, 0.36, i % 2 ? C.leaf : C.leafD); } };
  const tree = (x, z, s = 1) => { stage = 'outside'; add('cyl', x, 0.8 * s, z, 0.16 * s, 1.6 * s, 0.16 * s, C.timberD); for (const [a, r, h, q] of [[0, 0, 2.5, 1.5], [0.6, 0.55, 2.0, 1.15], [2.7, 0.6, 2.1, 1.2], [4.6, 0.55, 1.9, 1.1], [1.7, 0.3, 3.0, 1.0]]) add('ball', x + Math.cos(a) * r * s, h * s, z + Math.sin(a) * r * s, q * s, q * 0.92 * s, q * s, r > 0.5 ? C.leaf : C.leafD); };
  const van = (x, z, dir, c, stripe) => { stage = 'outside'; const w = loc(x, z, dir), b = (u0, u1, y0, y1, v0, v1, col, o) => { const p = w(u0, u1, y0 - F, y1 - F, v0, v1, col, o); return p; }; b(-0.95, 0.95, 0.4, 2.15, -2.3, 1.1, c); b(-0.95, 0.95, 0.4, 1.25, 1.1, 2.2, c); b(-0.88, 0.88, 1.25, 1.95, 1.1, 1.55, C.dark); b(-0.97, 0.97, 1.05, 1.25, -2.31, 1.12, stripe); b(-0.13, 0.13, 1.45, 2.0, -2.33, -2.3, C.coral); b(-0.35, 0.35, 1.6, 1.85, -2.34, -2.3, C.coral); b(-0.3, 0.3, 2.15, 2.27, 0.3, 0.6, C.blue); for (const [u, v] of [[-0.85, -1.4], [0.85, -1.4], [-0.85, 1.35], [0.85, 1.35]]) { const [p, q] = w.at(u, v), side = dir === 'n' || dir === 's'; add('cyl', p, 0.36, q, 0.72, 0.22, 0.72, C.dark, side ? { rz: Math.PI / 2 } : { rx: Math.PI / 2 }); } };

  // ------------------------------------------------------------------ the floors above (only their outside is drawn) and the roof
  function roof({ upper, solar = true } = {}) {
    stage = 'roof';
    const cap = (x0, x1, z0, z1, y, sun, ord) => {
      const sx = Math.max(1.15, (x1 - x0) / 16), nx = Math.round((x1 - x0) / sx), nz = Math.max(3, Math.round((z1 - z0) / (sx * 2.2))); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = (x1 - x0) / nx, b = (z1 - z0) / nz; add('box', x0 + a * (i + 0.5), F + y + 0.08, z0 + b * (j + 0.5), a - 0.01, 0.16, b - 0.01, C.white, { lift: 1, o: ord + i * 0.1 + j * 0.05 }); }
      for (const [a, b, c, d] of [[x0, x1, z0, z0 + 0.16], [x0, x1, z1 - 0.16, z1], [x0, x0 + 0.16, z0 + 0.16, z1 - 0.16], [x1 - 0.16, x1, z0 + 0.16, z1 - 0.16]]) add('box', (a + b) / 2, F + y + 0.34, (c + d) / 2, b - a, 0.36, d - c, C.wall, { lift: 1, o: ord + 2 });
      if (sun) { const s = Math.max(1, W / 24), pw = 1.06 * s, pd = 1.7 * s, n = Math.floor((x1 - x0 - 1.6) / (pw + 0.06)), m = Math.floor((z1 - z0 - 1.4) / (pd * 1.35)); for (let r = 0; r < m; r++) for (let i = 0; i < n; i++) { const x = x0 + 0.8 + i * (pw + 0.06) + pw / 2, z = z0 + 0.9 + pd / 2 + r * pd * 1.35; add('box', x, F + y + 0.55, z, pw, 0.04, pd, C.solar, { lift: 1, rx: 0.2, o: ord + 3 + i * 0.03 + r * 0.1 }); } }
    };
    if (!upper) { cap(-0.1, W + 0.1, -0.1, D + 0.1, H, solar, 0); return; }
    const u = upper; let ord = 0;
    cap(-0.1, W + 0.1, -0.1, D + 0.1, H, false, 0);
    for (let s = 1; s < storeys; s++) {
      ord = s * 5; const y0 = H * s + 0.16, step = 2.4, side = (ax, at, a, b, q) => { const n = Math.round((b - a) / step), l = (b - a) / n; for (let i = 0; i < n; i++) { const m = a + l * (i + 0.5), pt = (y, h, c, t = 0.2, ll = l) => add('box', ax === 'x' ? m : at, F + y0 + y + h / 2, ax === 'x' ? at : m, ax === 'x' ? ll - 0.01 : t, h, ax === 'x' ? t : ll - 0.01, c, { lift: 1, o: ord + (i + q) * 0.03 }); pt(0, 0.9, i % 5 === 2 ? u.c || C.violet : C.wall); pt(0.9, 1.25, C.pane, 0.1, l - 0.35); pt(2.15, 0.68, C.wall); } };
      side('x', u.z0, u.x0, u.x1, 0); side('x', u.z1, u.x0, u.x1, 3); side('z', u.x0, u.z0, u.z1, 6); side('z', u.x1, u.z0, u.z1, 9);
      if (s === storeys - 1) cap(u.x0 - 0.1, u.x1 + 0.1, u.z0 - 0.1, u.z1 + 0.1, H * storeys + 0.05, solar, ord + 1); else add('box', (u.x0 + u.x1) / 2, F + H * (s + 1) + 0.06, (u.z0 + u.z1) / 2, u.x1 - u.x0, 0.1, u.z1 - u.z0, C.white, { lift: 1, o: ord + 1 });
    }
  }
  // the network: a tray along a corridor, with wireless points under the ceiling
  function network(x0, x1, z, drops = []) {
    stage = 'tech'; const y = 2.72, st = fine ? 1.2 : 2.4; for (let x = x0; x < x1 - 0.1; x += st) box(x, Math.min(x + st - 0.01, x1), y, y + 0.03, z - 0.015, z + 0.015, C.yellow, { m: 'wire' });
    for (const [x, zz, to] of drops) { box(x - 0.012, x + 0.012, y, y + 0.02, Math.min(z, zz), Math.max(z, zz), C.yellow, { m: 'wire' }); box(x - 0.012, x + 0.012, to, y, zz - 0.012, zz + 0.012, C.yellow, { m: 'wire' }); }
    for (let x = x0 + 3; x < x1; x += 8) { cyl(x, z + 0.8, 0.13, 2.82, 2.88, C.white); cyl(x, z + 0.8, 0.03, 2.8, 2.82, C.green, { m: 'glow' }); }
  }
  const stop = (sid, at, look, up, o = {}) => stops.push({ id: sid, at, look, up, ...o });

  function done() {
    route(); const area = rooms.reduce((s, r) => s + r.w * r.d, 0);
    for (const s of stops) if (!s.pin) { const r = rooms.find((r) => s.at[0] > r.x0 && s.at[0] < r.x1 && s.at[1] > r.z0 && s.at[1] < r.z1); s.pin = r ? [(r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2] : s.at; }
    const top = H * storeys + F;
    return { id, W, D, parts, rooms, doors, windows, walls, marks, seats: K.count, staff, stops, area, storeys, stages: storeys > 1 ? STAGES.map((s) => (s.id === 'roof' ? { ...s, name: 'Upper floors and roof' } : s)) : STAGES, sheet: { x0: -3.4, x1: W + 3.4, z0: -2.6, z1: D + 7.2 }, top, wave: [W / 2, D], ground: (x, z) => { const e = pz + land; return z > e + run ? 0 : z > e ? F * (e + run - z) / run : F; } };
  }

  // ------------------------------------------------------------------ the visitor's way: the shortest walk that keeps clear of walls and furniture
  function route() {
    const q = 0.2, x0 = -1, z0 = 0, nx = Math.ceil((W + 2) / q), nz = Math.ceil((D + 8) / q), cost = new Float32Array(nx * nz).fill(1), R = 0.34, near = 0.75;
    for (const p of parts) {
      if (p.st === 'floor' || p.st === 'ground' || p.lift || p.st === 'outside' && p.y - p.sy / 2 < 0.02 && p.y + p.sy / 2 <= F + 0.01) continue;
      const lo = p.y - p.sy / 2 - F, hi = p.y + p.sy / 2 - F; if (hi < 0.1 && p.st !== 'outside' || lo > 1.75) continue; if (p.rx && p.st === 'outside' && p.sx > 1) continue;
      const tilt = p.rx || p.rz ? 0.15 : 0, hx = p.sx / 2 + tilt, hz = p.sz / 2 + tilt, a = Math.max(0, Math.floor((p.x - hx - near - x0) / q)), b = Math.min(nx - 1, Math.ceil((p.x + hx + near - x0) / q)), c = Math.max(0, Math.floor((p.z - hz - near - z0) / q)), d = Math.min(nz - 1, Math.ceil((p.z + hz + near - z0) / q));
      for (let i = a; i <= b; i++) for (let j = c; j <= d; j++) { const dist = Math.hypot(Math.max(0, Math.abs(x0 + i * q - p.x) - hx), Math.max(0, Math.abs(z0 + j * q - p.z) - hz)), k = i + j * nx; if (dist < R) cost[k] = Infinity; else if (dist < near) cost[k] = Math.max(cost[k], 1 + (near - dist) * 5); }
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * q, z = z0 + j * q; if (z < D && (x < 0 || x > W)) cost[i + j * nx] = Infinity; }
    const cell = ([x, z]) => { const i = Math.round((x - x0) / q), j = Math.round((z - z0) / q); let best = -1, bd = 1e9; for (let a = -7; a <= 7; a++) for (let b = -7; b <= 7; b++) { const u = i + a, v = j + b; if (u < 0 || v < 0 || u >= nx || v >= nz) continue; const k = u + v * nx, d = a * a + b * b; if (cost[k] < Infinity && d < bd) { bd = d; best = k; } } return best; };
    const walk = (from, to) => {
      const s = cell(from), t = cell(to), g = new Float64Array(nx * nz).fill(Infinity), prev = new Int32Array(nx * nz).fill(-1), heap = [[0, s]]; g[s] = 0;
      const push = (n) => { heap.push(n); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const r = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let m = i, a = 2 * i + 1; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (a + 1 < heap.length && heap[a + 1][0] < heap[m][0]) m = a + 1; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return r; };
      const ti = t % nx, tj = (t / nx) | 0; while (heap.length) { const [, k] = pop(); if (k === t) break; const i = k % nx, j = (k / nx) | 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const u = i + a, v = j + b; if (u < 0 || v < 0 || u >= nx || v >= nz) continue; const n = u + v * nx; if (cost[n] === Infinity) continue; if (a && b && (cost[i + v * nx] === Infinity || cost[u + j * nx] === Infinity)) continue; const w = g[k] + Math.hypot(a, b) * (cost[n] + cost[k]) / 2; if (w < g[n] - 1e-6) { g[n] = w; prev[n] = k; push([w + Math.hypot(u - ti, v - tj), n]); } } }
      if (prev[t] < 0 && s !== t) return null; const way = []; for (let k = t; k >= 0; k = prev[k]) way.push([x0 + (k % nx) * q, z0 + ((k / nx) | 0) * q]); return way.reverse();
    };
    stops.forEach((s, i) => {
      const from = i ? stops[i - 1].at : [s.at[0], D + 7.2], way = walk(from, s.at); if (!way) { s.way = [from, s.at]; s.lost = true; return; }
      // smooth it, then keep a point about every metre
      let w = way; for (let n = 0; n < 6; n++) w = w.map((p, k) => (k && k < w.length - 1 ? [(w[k - 1][0] + 2 * p[0] + w[k + 1][0]) / 4, (w[k - 1][1] + 2 * p[1] + w[k + 1][1]) / 4] : p));
      s.at = w[w.length - 1]; const out = [w[0]]; let acc = 0; for (let k = 1; k < w.length - 1; k++) { acc += Math.hypot(w[k][0] - w[k - 1][0], w[k][1] - w[k - 1][1]); if (acc > 0.8) { out.push(w[k]); acc = 0; } } out.push(s.at); s.way = out;
    });
  }
  return { add, box, cyl, ball, as, room, door, structure, K, loc, outside, planters, tree, van, roof, network, stop, done, pz, set stage(s) { stage = s; }, get rooms() { return rooms; } };
}
