// The floor plan as a drawing: the first thing you see, and the sheet the clinic is built on. Drawn from the same
// numbers as the building, so the two always match.
import { sheetRect } from './motion.js';
import { F } from './plan.js';

const LINE = '#FFFFFF', SOFT = 'rgba(255,255,255,.55)', FAINT = 'rgba(255,255,255,.12)', PAPER = '#2B1190';
const sans = (px, w = 600) => `${w} ${px}px Inter, "Helvetica Neue", Arial, sans-serif`;

export function drawPlan(plan, px = 2048) {
  const S = sheetRect(plan), k = px / (S.x1 - S.x0), cv = document.createElement('canvas');
  cv.width = px; cv.height = Math.round((S.z1 - S.z0) * k);
  const g = cv.getContext('2d'), X = (x) => (x - S.x0) * k, Z = (z) => (z - S.z0) * k;
  g.fillStyle = PAPER; g.fillRect(0, 0, cv.width, cv.height);
  g.lineCap = 'square';
  const line = (x0, z0, x1, z1, w, c, dash = []) => { g.strokeStyle = c; g.lineWidth = w * k; g.setLineDash(dash.map((d) => d * k)); g.beginPath(); g.moveTo(X(x0), Z(z0)); g.lineTo(X(x1), Z(z1)); g.stroke(); };
  const text = (s, x, z, m, c = LINE, al = 'center', w = 600, rot = 0) => { g.save(); g.translate(X(x), Z(z)); g.rotate(rot); g.font = sans(m * k, w); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore(); };
  for (let x = Math.ceil(S.x0); x < S.x1; x++) line(x, S.z0, x, S.z1, x % 5 ? 0.012 : 0.022, FAINT);
  for (let z = Math.ceil(S.z0); z < S.z1; z++) line(S.x0, z, S.x1, z, z % 5 ? 0.012 : 0.022, FAINT);
  // furniture and equipment: the outline of everything that will stand on the floor
  g.setLineDash([]); g.lineWidth = 0.018 * k; g.strokeStyle = SOFT;
  for (const p of plan.parts) {
    if (!/furniture|clinical|outside/.test(p.st) || p.m || p.can || p.y - p.sy / 2 > F + 1 || (p.sx < 0.2 && p.sz < 0.2)) continue;
    if (p.k === 'box') g.strokeRect(X(p.x - p.sx / 2), Z(p.z - p.sz / 2), p.sx * k, p.sz * k);
    else if (p.sx > 0.24) { g.beginPath(); g.arc(X(p.x), Z(p.z), (p.sx / 2) * k, 0, 7); g.stroke(); }
  }
  // walls, cut at every opening
  for (const w of plan.walls) {
    const cuts = w.holes.map((h) => [h.a, h.b]).sort((a, b) => a[0] - b[0]); let at = w.a; const runs = [];
    for (const [a, b] of cuts) { if (a > at) runs.push([at, a]); at = b; } if (at < w.b) runs.push([at, w.b]);
    g.fillStyle = LINE; for (const [a, b] of runs) w.ax === 'x' ? g.fillRect(X(a), Z(w.at - w.th / 2), (b - a) * k, w.th * k) : g.fillRect(X(w.at - w.th / 2), Z(a), w.th * k, (b - a) * k);
    for (const h of w.holes) {
      if (h.win || h.hatch) for (const o of [-w.th / 2, w.th / 2]) w.ax === 'x' ? line(h.a, w.at + o, h.b, w.at + o, 0.025, LINE) : line(w.at + o, h.a, w.at + o, h.b, 0.025, LINE);
      else if (w.ax === 'x') {
        const L = h.b - h.a, s = h.at > 9 || h.glass ? 0 : -1;
        if (h.glass) { line(h.a, w.at, h.b, w.at, 0.03, LINE, [0.2, 0.12]); continue; }
        const hx = h.hinge === 'a' ? h.a : h.b, dir = h.hinge === 'a' ? 1 : -1, side = w.at > 5 ? (h.out ? -1 : 1) : s;
        line(hx, w.at, hx, w.at + side * L, 0.04, LINE); g.strokeStyle = SOFT; g.lineWidth = 0.02 * k; g.setLineDash([]); g.beginPath();
        const a0 = side < 0 ? -Math.PI / 2 : Math.PI / 2, a1 = dir > 0 ? 0 : Math.PI; g.arc(X(hx), Z(w.at), L * k, a0, a1, (side < 0) !== (dir > 0)); g.stroke();
      }
    }
  }
  for (const m of plan.marks) if (m.t === 'circle') { g.strokeStyle = LINE; g.lineWidth = 0.025 * k; g.setLineDash([0.1 * k, 0.08 * k]); g.beginPath(); g.arc(X(m.x), Z(m.z), m.r * k, 0, 7); g.stroke(); g.setLineDash([]); }
  // names and sizes
  for (const r of plan.rooms) {
    if (r.id === 'corridor') { text('Corridor', plan.W / 2 + 0.4, (r.z0 + r.z1) / 2, 0.34); continue; }
    const cx = r.id === 'waiting' ? (4.3 + r.x1) / 2 : (r.x0 + r.x1) / 2, cz = r.id === 'waiting' ? 8.5 : r.z0 < 1 ? 2.1 : 7.35, s = r.id === 'waiting' ? 0.4 : 0.3;
    const words = r.short, tw = (g.font = sans(s * k), g.measureText(words).width), pw = Math.max(tw, 1.4 * k) + 0.24 * k;
    g.fillStyle = PAPER; g.fillRect(X(cx) - pw / 2, Z(cz - 0.3), pw, 0.86 * k);
    text(words, cx, cz - 0.06, s); text(`${r.w.toFixed(1)} x ${r.d.toFixed(1)} m`, cx, cz + 0.34, 0.25, 'rgba(255,255,255,.8)', 'center', 500);
  }
  // overall sizes and the title block
  const dim = (x0, z0, x1, z1, s, o) => { line(x0, z0, x1, z1, 0.02, SOFT); const v = x0 === x1; for (const [x, z] of [[x0, z0], [x1, z1]]) v ? line(x - 0.15, z, x + 0.15, z, 0.03, LINE) : line(x, z - 0.15, x, z + 0.15, 0.03, LINE); v ? text(s, x0 + o, (z0 + z1) / 2, 0.34, LINE, 'center', 600, -Math.PI / 2) : text(s, (x0 + x1) / 2, z0 + o, 0.34); };
  dim(0, -1.0, plan.W, -1.0, `${plan.W.toFixed(1)} m`, -0.4); dim(plan.W + 0.9, 0, plan.W + 0.9, plan.D, `${plan.D.toFixed(1)} m`, 0.42);
  const bx = plan.W - 4.4, bz = plan.D + 3.0; g.setLineDash([]); g.strokeStyle = LINE; g.lineWidth = 0.03 * k; g.strokeRect(X(bx), Z(bz), 6.9 * k, 1.9 * k);
  text('Blueprint Clinic', bx + 0.3, bz + 0.5, 0.52, LINE, 'left', 700); text('An invented clinic. Not a design to build from.', bx + 0.3, bz + 1.02, 0.27, LINE, 'left', 500); text(`${plan.doctors} consulting room${plan.doctors > 1 ? 's' : ''}, ${plan.area.toFixed(0)} square metres, one square is 1 m`, bx + 0.3, bz + 1.45, 0.215, 'rgba(255,255,255,.8)', 'left', 500);
  return cv;
}

export function board(kind) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d');
  const sizes = { name: [512, 286], token: [384, 324], temp: [256, 146] }; [cv.width, cv.height] = sizes[kind];
  const W = cv.width, H = cv.height, t = (s, y, px, c, w = 700) => { g.font = `${w} ${px}px Inter, "Noto Sans Devanagari", "Nirmala UI", "Kohinoor Devanagari", Arial, sans-serif`; g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, W / 2, y); };
  if (kind === 'name') { g.fillStyle = '#4500C8'; g.fillRect(0, 0, W, H); g.fillStyle = '#EADF4A'; g.fillRect(W / 2 - 11, 26, 22, 66); g.fillRect(W / 2 - 33, 48, 66, 22); t('नमूना क्लिनिक', 142, 62, '#fff'); t('Sample Clinic', 220, 58, '#fff', 600); }
  if (kind === 'token') { g.fillStyle = '#0D2B3A'; g.fillRect(0, 0, W, H); t('Now serving', 48, 34, '#8FE3FF', 600); t('14', 164, 160, '#fff'); t('Consulting 1', 280, 40, '#EADF4A', 600); }
  if (kind === 'temp') { g.fillStyle = '#0D2B1C'; g.fillRect(0, 0, W, H); t('4.6 °C', H / 2 + 4, 72, '#7CFFB2'); }
  return cv;
}
