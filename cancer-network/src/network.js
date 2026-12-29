// The network as a map that builds itself: an invented region with one apex centre, two cancer hospitals, four day care
// centres and twelve screening centres. Each small building is a model of the real drawing you can open, at 1 to 8.
import { C, F } from './kit.js';

export const LEVELS = {
  l1: { no: 'L1', name: 'Apex centre', place: 'Large city', c: '#5B3BD6', w: 54 / 8, d: 32 / 8, storeys: 6, up: [18.8 / 8, 54 / 8, 0, 21.8 / 8] },
  l2: { no: 'L2', name: 'Cancer hospital', place: 'City', c: '#1F8F86', w: 40 / 8, d: 24.4 / 8, storeys: 3, up: [9.4 / 8, 40 / 8, 0, 24.4 / 8] },
  l3: { no: 'L3', name: 'Day care centre', place: 'District town', c: '#D2583C', w: 27.8 / 8, d: 18 / 8, storeys: 1 },
  l4: { no: 'L4', name: 'Screening centre', place: 'Village or neighbourhood', c: '#4F7F1F', w: 14 / 8, d: 10 / 8, storeys: 1 },
};
// where each centre stands, and which centre it sends people to
const SITES = [
  ['l1', 24, 9.5, null, 1], ['l2', 10.5, 9.5, 0, 1], ['l2', 38, 14.5, 0],
  ['l3', 15.5, 18.5, 1, 1], ['l3', 4, 18, 1], ['l3', 29.5, 22.5, 2], ['l3', 41, 4.5, 2],
  ['l4', 11.5, 25.5, 3, 1], ['l4', 20.8, 24.6, 3], ['l4', 20.5, 15.8, 3], ['l4', 3.2, 25.2, 4], ['l4', 1.6, 11.6, 4], ['l4', 8, 14.6, 4], ['l4', 25.2, 26.6, 5], ['l4', 35.6, 26.4, 5], ['l4', 30.2, 16.6, 5], ['l4', 43.6, 10.4, 6], ['l4', 33.6, 2.4, 6], ['l4', 3.6, 3.4, 1],
];

export function network() {
  const parts = [], W = 45, D = 28; let stage = 'land';
  const add = (k, x, y, z, sx, sy, sz, c, o = {}) => { const p = { k, x, y, z, sx, sy, sz, c, st: stage, whole: 1, ...o }; parts.push(p); return p; };
  const box = (x0, x1, y0, y1, z0, z1, c, o) => add('box', (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c, o);
  const sites = SITES.map(([id, x, z, to, first], i) => ({ i, id, x, z, to, first: !!first, ...LEVELS[id] }));
  const ST = 0.62; // one storey: a little taller than true, so that the buildings read from above
  for (const s of sites) {
    const x0 = s.x - s.w / 2, z0 = s.z - s.d / 2, x1 = x0 + s.w, z1 = z0 + s.d, ord = s.i;
    stage = 'land'; box(x0 - 0.55, x1 + 0.55, 0, 0.08, z0 - 0.5, z1 + 0.95, '#8FBF63', { o: ord }); box(s.x - 0.28, s.x + 0.28, 0.08, 0.1, z1, z1 + 0.95, C.paving, { o: ord + 0.4 });
    for (const [a, b] of [[x0 - 0.3, z0 - 0.2], [x1 + 0.3, z0 + s.d * 0.4], [x0 - 0.3, z1 + 0.6], [x1 + 0.3, z1 + 0.65]].slice(0, s.id === 'l4' ? 2 : 4)) { add('cyl', a, 0.22, b, 0.07, 0.3, 0.07, C.timberD, { o: ord + 0.5 }); add('ball', a, 0.55, b, 0.5, 0.52, 0.5, C.leaf, { o: ord + 0.6 }); add('ball', a + 0.1, 0.42, b + 0.08, 0.36, 0.34, 0.36, C.leafD, { o: ord + 0.6 }); }
    stage = s.id; let k = ord * 10; const o = () => ({ o: k++ });
    box(x0, x1, 0.08, 0.16, z0, z1, C.plinth, o());
    const block = (a, b, c, d, from, to) => { for (let f = from; f < to; f++) { const y = 0.16 + f * ST; box(a, b, y, y + ST * 0.3, c, d, f % 2 ? C.wall : C.wallIn, o()); box(a + 0.04, b - 0.04, y + ST * 0.3, y + ST * 0.76, c + 0.04, d - 0.04, C.pane, o()); const n = Math.max(2, Math.round((b - a) / 0.55)); for (let i = 0; i <= n; i++) { const x = a + 0.05 + ((b - a - 0.1) * i) / n; box(x - 0.04, x + 0.04, y + ST * 0.3, y + ST * 0.76, d - 0.045, d, C.wall, o()); } for (const e of [a, b]) box(e - (e === b ? 0.045 : 0), e + (e === a ? 0.045 : 0), y + ST * 0.3, y + ST * 0.76, (c + d) / 2 - 0.1, (c + d) / 2 + 0.1, C.wall, o()); box(a, b, y + ST * 0.76, y + ST, c, d, C.wallIn, o()); } const y = 0.16 + to * ST; box(a - 0.04, b + 0.04, y, y + 0.06, c - 0.04, d + 0.04, C.white, o()); return y + 0.06; };
    let y = block(x0, x1, z0, z1, 0, 1), rx0 = x0, rx1 = x1, rz0 = z0, rz1 = z1; if (s.up) { rx0 = x0 + s.up[0]; rx1 = x0 + s.up[1]; rz0 = z0 + s.up[2]; rz1 = z0 + s.up[3]; y = block(rx0, rx1, rz0, rz1, 1, s.storeys); }
    const n = Math.floor((rx1 - rx0 - 0.2) / 0.42), m = Math.max(1, Math.floor((rz1 - rz0 - 0.2) / 0.62)); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) add('box', rx0 + 0.32 + i * 0.42, y + 0.09, rz0 + 0.42 + j * 0.62, 0.38, 0.02, 0.5, C.solar, { rx: 0.18, ...o() });
    box(s.x - 0.42, s.x + 0.42, 0.55, 0.6, z1, z1 + 0.4, s.c, o()); box(x0 + 0.02, x0 + 0.1, 0.16, y + 0.34, z1 - 0.12, z1 + 0.02, s.c, o()); // canopy and a coloured mast, the level's own colour
    if (s.id !== 'l4') { stage = 'land'; }
  }
  // links: arcs from each centre to the one it refers to
  stage = 'links'; const tops = { l1: 4.2, l2: 2.4, l3: 1.15, l4: 1.05 };
  const links = [];
  for (const s of sites) if (s.to !== null) {
    const e = sites[s.to], a = [s.x, tops[s.id], s.z], b = [e.x + (e.id === 'l1' ? 1 : 0), tops[e.id], e.z - (e.id === 'l1' ? 0.6 : 0)], L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.max(8, Math.round(L * 1.3)), rise = 0.8 + L * 0.13, at = (u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + Math.sin(Math.PI * u) * rise, a[2] + (b[2] - a[2]) * u]; links.push([s, e]);
    for (let i = 0; i < n; i++) { const p = at(i / n), q = at((i + 1) / n), dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], h = Math.hypot(dx, dz), w = s.id === 'l4' ? 0.05 : 0.08; add('box', (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2, Math.hypot(h, dy) + 0.02, w, w, '#F0B429', { m: 'wire', ry: Math.atan2(-dz, dx), rz: Math.atan2(dy, h), o: s.i * 3 + i / n }); }
    add('cyl', a[0], (a[1] + 0.6) / 2, a[2], 0.05, a[1] - 0.6, 0.05, C.steel, { o: s.i * 3 });
  }
  for (const s of sites) if (s.id !== 'l4') add('ball', s.x + (s.id === 'l1' ? 1 : 0), tops[s.id], s.z - (s.id === 'l1' ? 0.6 : 0), 0.26, 0.26, 0.26, '#F0B429', { m: 'wire', o: s.i * 3 + 1 });

  // one patient's way across the map. The third step moves the record, not the patient.
  const at = (id) => { const s = sites.find((s) => s.id === id && s.first); return [s.x, s.z + s.d / 2 + 0.75]; }, [a4, a3, a2] = [at('l4'), at('l3'), at('l2')], S1 = sites[0];
  const stops = [
    { id: 'check', open: 'l4', at: a4, way: [[a4[0] - 3.4, a4[1] + 1.4], [a4[0] - 1.6, a4[1] + 1], a4], up: { r: 11, az: 14, el: 34, t: [a4[0], 0.4, a4[1] - 1] } },
    { id: 'biopsy', open: 'l3', at: a3, way: [a4, [12.8, 25.2 + 0.9], [14.6, 23.4], [15.4, 21.6], a3], up: { r: 12, az: -10, el: 34, t: [a3[0], 0.6, a3[1] - 1] } },
    { id: 'plan', open: 'l1', at: a4, way: [a3, [15.4, 21.6], [14.6, 23.4], [12.8, 26.1], a4], up: { r: 32, az: -6, el: 42, t: [17.5, 1, 18.4] } },
    { id: 'surgery', open: 'l2', at: a2, way: [a4, [12.8, 26.1], [14.6, 23.4], [14.2, 21.2], [12.4, 19.6], [11.2, 17], [10.8, 13.6], a2], up: { r: 15, az: 16, el: 36, t: [a2[0], 0.9, a2[1] - 1.2] } },
    { id: 'treatment', open: 'l3', at: a3, way: [a2, [10.8, 13.6], [11.2, 17], [12.6, 20.2], a3], up: { r: 13, az: -24, el: 34, t: [a3[0], 0.6, a3[1] - 1] } },
    { id: 'follow', open: 'l4', at: a4, way: [a3, [15.4, 21.6], [14.6, 23.4], [12.8, 26.1], a4], up: { r: 18, az: 12, el: 38, t: [a4[0] + 1.6, 0.4, a4[1] - 3.4] } },
  ];
  const stages = [{ id: 'land', name: 'Places on the map', tint: '#7D8BB5' }, { id: 'l4', name: 'Level 4, screening', tint: '#6EC72E' }, { id: 'l3', name: 'Level 3, day care', tint: '#FF8A2B' }, { id: 'l2', name: 'Level 2, hospitals', tint: '#35C481' }, { id: 'l1', name: 'Level 1, apex', tint: '#A06BFF' }, { id: 'links', name: 'One shared record', tint: '#EADF4A' }];
  return { id: 'network', map: true, W, D, parts, sites, links, rooms: [], stops, staff: [], walls: [], marks: [], stages, windowAt: { land: [1.5, 4.4], l4: [4.2, 8.4], l3: [8.2, 12.2], l2: [12, 15.4], l1: [15.2, 18.2], links: [18.2, 20.6] }, sheet: { x0: -2, x1: W + 2, z0: -1.6, z1: D + 3.4 }, wave: [24, 9.5], ground: () => 0.1, area: 0, top: 5 };
}
