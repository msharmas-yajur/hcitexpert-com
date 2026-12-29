// The floor plan, or the map, as a drawing: the first thing you see, and the sheet everything is built on. Drawn from the
// same numbers as the building, so the two always match.
import { F } from './kit.js';

const LINE = '#FFFFFF', SOFT = 'rgba(255,255,255,.55)', FAINT = 'rgba(255,255,255,.12)', PAPER = '#2B1190';
const sans = (px, w = 600) => `${w} ${px}px Inter, "Helvetica Neue", Arial, sans-serif`;
export const TITLES = { network: 'Distributed cancer care network', l1: 'Level 1, apex centre', l2: 'Level 2, cancer hospital', l3: 'Level 3, day care centre', l4: 'Level 4, screening centre' };

export function drawPlan(plan, px = 2048) {
  const S = plan.sheet, k = px / (S.x1 - S.x0), cv = document.createElement('canvas'), q = Math.max(1, (S.x1 - S.x0) / 24); // q: letters grow with the sheet
  cv.width = px; cv.height = Math.round((S.z1 - S.z0) * k);
  const g = cv.getContext('2d'), X = (x) => (x - S.x0) * k, Z = (z) => (z - S.z0) * k;
  g.fillStyle = PAPER; g.fillRect(0, 0, cv.width, cv.height); g.lineCap = 'square';
  const line = (x0, z0, x1, z1, w, c, dash = []) => { g.strokeStyle = c; g.lineWidth = w * k; g.setLineDash(dash.map((d) => d * k)); g.beginPath(); g.moveTo(X(x0), Z(z0)); g.lineTo(X(x1), Z(z1)); g.stroke(); };
  const text = (s, x, z, m, c = LINE, al = 'center', w = 600, rot = 0) => { g.save(); g.translate(X(x), Z(z)); g.rotate(rot); g.font = sans(m * k, w); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore(); };
  for (let x = Math.ceil(S.x0); x < S.x1; x++) line(x, S.z0, x, S.z1, (x % 5 ? 0.012 : 0.022) * q ** 0.5, FAINT);
  for (let z = Math.ceil(S.z0); z < S.z1; z++) line(S.x0, z, S.x1, z, (z % 5 ? 0.012 : 0.022) * q ** 0.5, FAINT);
  if (plan.map) { map(); return cv; }
  // furniture and equipment: the outline of everything that will stand on the floor
  g.setLineDash([]); g.lineWidth = 0.018 * k * q ** 0.5; g.strokeStyle = SOFT;
  for (const p of plan.parts) {
    if (!/furniture|clinical|outside/.test(p.st) || p.m || p.can || p.y - p.sy / 2 > F + 1 || (p.sx < 0.2 && p.sz < 0.2)) continue;
    if (p.k === 'box') g.strokeRect(X(p.x - p.sx / 2), Z(p.z - p.sz / 2), p.sx * k, p.sz * k); else if (p.sx > 0.24) { g.beginPath(); g.arc(X(p.x), Z(p.z), (p.sx / 2) * k, 0, 7); g.stroke(); }
  }
  g.fillStyle = 'rgba(255,255,255,.34)'; for (const p of plan.parts) if (p.solid && p.y < F + 0.5) g.fillRect(X(p.x - p.sx / 2) - 1, Z(p.z - p.sz / 2) - 1, p.sx * k + 2, p.sz * k + 2);
  // walls, cut at every opening
  for (const w of plan.walls) {
    const cuts = w.holes.map((h) => [h.a, h.b]).sort((a, b) => a[0] - b[0]), runs = [], th = w.th * q ** 0.35; let at = w.a;
    for (const [a, b] of cuts) { if (a > at) runs.push([at, a]); at = b; } if (at < w.b) runs.push([at, w.b]);
    g.fillStyle = LINE; for (const [a, b] of runs) w.ax === 'x' ? g.fillRect(X(a), Z(w.line - th / 2), (b - a) * k, th * k) : g.fillRect(X(w.line - th / 2), Z(a), th * k, (b - a) * k);
    const seg = (a, b, o, lw, c, d) => (w.ax === 'x' ? line(a, w.line + o, b, w.line + o, lw, c, d) : line(w.line + o, a, w.line + o, b, lw, c, d));
    for (const h of w.holes) { if (h.win) { seg(h.a, h.b, -th / 2, 0.025 * q ** 0.5, LINE); seg(h.a, h.b, th / 2, 0.025 * q ** 0.5, LINE); } else if (h.leaf) seg(h.leaf[0], h.leaf[1], h.s * (th / 2 + 0.08), 0.05, LINE); else seg(h.a, h.b, 0, 0.03 * q ** 0.5, LINE, h.glass ? [0.2, 0.12] : []); }
  }
  // names and sizes
  for (const r of plan.rooms) {
    if (!r.short) continue; const cx = (r.x0 + r.x1) / 2, hall = r.d < 3 && r.w > 8, cz = (r.z0 + r.z1) / 2, base = Math.min(0.34 * q ** 0.75, r.d * 0.2), size = r.id === 'toilet' ? base * 0.8 : base; g.font = sans(100); const fit = Math.min(size, ((r.w - 0.35) / g.measureText(r.short).width) * 100); const s = Math.max(0.17, fit);
    if (hall) { text(r.short, cx, cz, s); continue; }
    g.font = sans(s * k); const tw = g.measureText(r.short).width, sub = `${r.w.toFixed(1)} x ${r.d.toFixed(1)} m`; g.font = sans(s * 0.78 * k, 500); const pw = Math.max(tw, g.measureText(sub).width) + 0.2 * k; g.fillStyle = PAPER; g.fillRect(X(cx) - pw / 2, Z(cz - s * 0.95), pw, s * 2.5 * k); text(r.short, cx, cz - s * 0.15, s); text(sub, cx, cz + s * 0.98, s * 0.78, 'rgba(255,255,255,.8)', 'center', 500);
  }
  // overall sizes and the title block
  const dim = (x0, z0, x1, z1, s, o) => { line(x0, z0, x1, z1, 0.02 * q, SOFT); const v = x0 === x1; for (const [x, z] of [[x0, z0], [x1, z1]]) v ? line(x - 0.15, z, x + 0.15, z, 0.03 * q, LINE) : line(x, z - 0.15, x, z + 0.15, 0.03 * q, LINE); v ? text(s, x0 + o * q, (z0 + z1) / 2, 0.34 * q, LINE, 'center', 600, -Math.PI / 2) : text(s, (x0 + x1) / 2, z0 + o * q, 0.34 * q); };
  dim(0, -0.9, plan.W, -0.9, `${plan.W.toFixed(1)} m`, -0.36); dim(plan.W + 0.8, 0, plan.W + 0.8, plan.D, `${plan.D.toFixed(1)} m`, 0.4);
  block(TITLES[plan.id], `An invented centre. Not a design to build from.`, `${plan.rooms.filter((r) => r.name && !/orridor|Passage/.test(r.name)).length} rooms, ${Math.round(plan.area).toLocaleString('en-IN')} square metres${plan.storeys > 1 ? ' on this floor' : ''}, one square is 1 m`, Math.min(q, 1.9));
  return cv;

  function block(a, b, c, u) { const w = 7.4 * u, h = 1.9 * u, x = S.x1 - w - 0.5 * u, z = S.z1 - h - 0.45 * u; g.setLineDash([]); g.fillStyle = PAPER; g.fillRect(X(x), Z(z), w * k, h * k); g.strokeStyle = LINE; g.lineWidth = 0.03 * k * u; g.strokeRect(X(x), Z(z), w * k, h * k); const fit = (s, m, wt) => { g.font = sans(100, wt); return Math.min(m, ((w - 0.6 * u) / g.measureText(s).width) * 100); }; text(a, x + 0.3 * u, z + 0.5 * u, fit(a, 0.52 * u, 700), LINE, 'left', 700); text(b, x + 0.3 * u, z + 1.02 * u, fit(b, 0.27 * u, 500), LINE, 'left', 500); text(c, x + 0.3 * u, z + 1.45 * u, fit(c, 0.23 * u, 500), 'rgba(255,255,255,.8)', 'left', 500); }

  // the map: a river, roads, and the name of each place
  function map() {
    const curve = (pts, w, c, dash = []) => { g.strokeStyle = c; g.lineWidth = w * k; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash(dash.map((d) => d * k)); g.beginPath(); g.moveTo(X(pts[0][0]), Z(pts[0][1])); for (let i = 1; i < pts.length - 1; i++) { const m = i === pts.length - 2 ? pts[i + 1] : [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; g.quadraticCurveTo(X(pts[i][0]), Z(pts[i][1]), X(m[0]), Z(m[1])); } if (pts.length === 2) g.lineTo(X(pts[1][0]), Z(pts[1][1])); g.stroke(); };
    curve([[15, S.z0], [17, 3], [16, 7], [18.6, 11.4], [23, 14.2], [24, 18], [23.4, 22], [27.4, 23.4], [32, 26], [33, S.z1]], 1.5, '#3A2BB8'); curve([[15, S.z0], [17, 3], [16, 7], [18.6, 11.4], [23, 14.2], [24, 18], [23.4, 22], [27.4, 23.4], [32, 26], [33, S.z1]], 1.2, '#4338C9');
    for (const [a, b] of plan.links) { const A = [a.x, a.z + a.d / 2 + 0.9], B = [b.x, b.z + b.d / 2 + 0.9], m = [(A[0] + B[0]) / 2 + (A[1] - B[1]) * 0.12, (A[1] + B[1]) / 2 + (B[0] - A[0]) * 0.12], w = a.id === 'l4' ? 0.26 : 0.42; curve([A, m, B], w, 'rgba(255,255,255,.34)'); curve([A, m, B], w * 0.12, PAPER, [0.35, 0.35]); }
    g.setLineDash([]);
    for (const s of plan.sites) { const z = s.z + s.d / 2 + 1.5, m = { l1: 0.72, l2: 0.6, l3: 0.52, l4: 0.42 }[s.id]; text(s.first ? s.place : s.id === 'l4' ? '' : s.place, s.x, z, m, 'rgba(255,255,255,.88)', 'center', 600); }
    text('N', S.x1 - 1.4, S.z0 + 1.1, 0.7); line(S.x1 - 1.4, S.z0 + 1.7, S.x1 - 1.4, S.z0 + 3, 0.06, LINE); line(S.x1 - 1.4, S.z0 + 1.7, S.x1 - 1.65, S.z0 + 2.1, 0.06, LINE); line(S.x1 - 1.4, S.z0 + 1.7, S.x1 - 1.15, S.z0 + 2.1, 0.06, LINE);
    block('Distributed cancer care network', 'An invented region with invented centres.', '1 apex centre, 2 cancer hospitals, 4 day care centres, 12 screening centres', 1.35);
  }
}

const NAMES = { 'name-l1': ['नमूना कैंसर संस्थान', 'Sample Cancer Institute'], 'name-l2': ['नमूना कैंसर अस्पताल', 'Sample Cancer Hospital'], 'name-l3': ['नमूना डे केयर केंद्र', 'Sample Day Care Centre'], 'name-l4': ['नमूना जाँच केंद्र', 'Sample Screening Centre'] };
/** What the signs and screens show. asp: width over height. */
export function board(kind, asp = 1.6) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.height = 288; cv.width = Math.max(64, Math.round(288 * asp)); const W = cv.width, H = 288;
  const fill = (c) => { g.fillStyle = c; g.fillRect(0, 0, W, H); }, t = (s, x, y, px, c, w = 700, al = 'center') => { g.font = `${w} ${px}px Inter, "Noto Sans Devanagari", "Nirmala UI", "Kohinoor Devanagari", Arial, sans-serif`; const m = g.measureText(s).width; if (al === 'center' && m > W * 0.92) g.font = g.font.replace(/[\d.]+px/, (px * W * 0.92) / m + 'px'); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }, r = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, head = (x, y, s, c) => { g.fillStyle = '#D9B08C'; g.beginPath(); g.arc(x, y - s * 0.55, s * 0.38, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(x, y + s * 0.55, s * 0.72, s * 0.62, 0, Math.PI, 0); g.fill(); };
  if (NAMES[kind]) { fill('#4500C8'); r(W / 2 - 10, 24, 20, 60, '#EADF4A'); r(W / 2 - 30, 44, 60, 20, '#EADF4A'); t(NAMES[kind][0], W / 2, 140, 54, '#fff'); t(NAMES[kind][1], W / 2, 218, 50, '#fff', 600); }
  else if (kind === 'token') { fill('#0D2B3A'); t('Now serving', W / 2, 46, 34, '#8FE3FF', 600); t('27', W / 2, 146, 130, '#fff'); t('Room 1', W / 2, 246, 38, '#EADF4A', 600); }
  else if (kind === 'video') { fill('#12324A'); head(W / 2, 150, 110, '#2FA39A'); r(W * 0.72, H * 0.66, W * 0.24, H * 0.28, '#1E4B6B'); head(W * 0.84, H * 0.84, 34, '#E8745A'); r(12, 12, 12, 12, '#7CFFB2'); }
  else if (kind === 'cctv') { fill('#10202B'); for (const x of [8, W / 2 + 4]) { r(x, 8, W / 2 - 12, H - 16, '#1D3A4A'); r(x + 26, H * 0.62, W / 2 - 70, 26, '#2FA39A'); head(x + 60, H * 0.56, 34, '#E9A23B'); r(x + (W / 2 - 12) * 0.62, 30, 46, H * 0.42, '#C9D4DC'); } r(20, 20, 10, 10, '#7CFFB2'); r(W / 2 + 16, 20, 10, 10, '#7CFFB2'); }
  else if (kind === 'scan' || kind === 'board') { fill('#0E1524'); const s = kind === 'board' ? 0.46 : 0.62; for (let i = 0; i < (kind === 'board' ? 2 : 2); i++) { const cx = W * (s / 4 + (i * s) / 2) + 8, R = Math.min(W * s * 0.2, H * 0.36); g.fillStyle = '#3A4658'; g.beginPath(); g.ellipse(cx, H / 2, R, R * 0.8, 0, 0, 7); g.fill(); g.fillStyle = '#7E8CA3'; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(cx + q * R * 0.42, H / 2, R * 0.28, R * 0.48, 0, 0, 7); g.fill(); } g.fillStyle = '#D5DCE8'; g.beginPath(); g.arc(cx, H / 2 + R * 0.5, R * 0.14, 0, 7); g.fill(); g.strokeStyle = '#EADF4A'; g.lineWidth = 5; g.beginPath(); g.arc(cx + R * 0.44, H / 2 - R * 0.1, R * 0.17, 0, 7); g.stroke(); }
    if (kind === 'board') { const n = 4, x0 = W * 0.52, w = (W - x0 - 16) / 2; for (let i = 0; i < n; i++) { const x = x0 + (i % 2) * (w + 8), y = 12 + (i >> 1) * 134; r(x, y, w, 126, '#1E4B6B'); g.save(); g.beginPath(); g.rect(x, y, w, 126); g.clip(); head(x + w / 2, y + 74, 58, ['#5B3BD6', '#2FA39A', '#E8745A', '#6EA732'][i]); g.restore(); } } else for (let i = 0; i < 5; i++) r(W * 0.68, 40 + i * 46, W * (0.26 - (i % 3) * 0.05), 14, i === 1 ? '#EADF4A' : '#5C6C84'); }
  else if (kind === 'map') { fill('#0F2036'); g.strokeStyle = '#EADF4A'; g.lineWidth = 3; const c = [[0.5, 0.36, 15], [0.22, 0.4, 11], [0.8, 0.5, 11], [0.32, 0.72, 8], [0.1, 0.7, 8], [0.62, 0.84, 8], [0.9, 0.2, 8]]; for (const [i, j] of [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]) { g.beginPath(); g.moveTo(c[i][0] * W, c[i][1] * H); g.lineTo(c[j][0] * W, c[j][1] * H); g.stroke(); } for (const [i, [x, y, s]] of c.entries()) { g.fillStyle = i ? (i < 3 ? '#2FA39A' : '#E8745A') : '#A06BFF'; g.beginPath(); g.arc(x * W, y * H, s, 0, 7); g.fill(); } }
  else if (kind === 'queue') { fill('#0F2036'); for (let i = 0; i < 6; i++) { r(18, 20 + i * 44, 22, 22, ['#7CFFB2', '#7CFFB2', '#EADF4A', '#7CFFB2', '#FF8A2B', '#7CFFB2'][i]); r(56, 24 + i * 44, W * (0.62 - (i % 3) * 0.1), 14, '#8FA6C4'); r(W * 0.82, 24 + i * 44, W * 0.12, 14, '#4E6180'); } }
  return cv;
}
