// Turns a report into classified results. Pure functions, no DOM.
import { TESTS, SYSTEMS } from './library.js';

const num = (v) => typeof v === 'number' ? v : (String(v).match(/-?\d+(\.\d+)?/g) || []).map(Number).pop();

export function classify(r) {
  const g = r.range;
  if (!g) return 'none';
  if (g.is !== undefined) return String(r.value).toLowerCase() === g.is.toLowerCase() ? 'in' : 'out';
  const v = num(r.value);
  if (v === undefined) return 'none';
  const less = /^\s*</.test(r.value), more = /^\s*>/.test(r.value);
  if (g.lt !== undefined) return v < g.lt || (less && v <= g.lt) ? 'in' : more || !less ? 'high' : 'none';
  if (g.gt !== undefined) return v > g.gt ? 'in' : 'low';
  if (g.ge !== undefined) return v >= g.ge ? 'in' : 'low';
  if (less) return v <= g.lo ? (g.lo > 0 ? 'low' : 'in') : 'none';
  return v < g.lo ? 'low' : v > g.hi ? 'high' : 'in';
}
export function rangeText(r) {
  const g = r.range; const u = r.unit ? ' ' + r.unit : '';
  if (!g) return 'No range printed';
  if (g.is !== undefined) return g.is;
  if (g.lt !== undefined) return `Below ${g.lt}${u}`;
  if (g.gt !== undefined) return `Above ${g.gt}${u}`;
  if (g.ge !== undefined) return `${g.ge} or more${u}`;
  return `${g.lo} to ${g.hi}${u}`;
}
export const fmt = (v, id) => typeof v !== 'number' ? String(v) : id === 'usg' ? v.toFixed(3)
  : ['creat'].includes(id) ? v.toFixed(2) : ['mcv', 'mchc', 'hba1c', 'uph', 'pcv', 'hb', 'mch', 'rdw'].includes(id) ? v.toFixed(1) : String(v);

export const STATUS = {
  in: { t: 'In lab range', c: 'in' }, low: { t: 'Below lab range', c: 'out' }, high: { t: 'Above lab range', c: 'out' },
  out: { t: 'Outside expected finding', c: 'out' }, none: { t: 'No lab range printed', c: 'none' },
};

export function build(report) {
  const seen = new Set();
  const results = report.results.map((r) => {
    const t = TESTS[r.id] || r.test;
    if (!t) throw new Error('No explanation for ' + r.id);
    if (seen.has(r.id)) throw new Error('Duplicate result ' + r.id);
    seen.add(r.id);
    const status = classify(r);
    return { ...r, t, name: r.name || t.n, sys: r.sys || t.sys, status, cls: STATUS[status].c, num: num(r.value), text: fmt(r.value, r.id), rangeText: rangeText(r) };
  });
  const systems = SYSTEMS.map((s) => {
    const rs = results.filter((r) => r.sys === s.id);
    return { ...s, link: report.links?.[s.id] || s.link, results: rs, out: rs.filter((r) => r.cls === 'out').length };
  }).filter((s) => s.results.length);
  const pages = {}; results.forEach((r) => { pages[r.page] = (pages[r.page] || 0) + 1; });
  const count = (c) => results.filter((r) => r.cls === c).length;
  return { report, results, systems, byId: Object.fromEntries(results.map((r) => [r.id, r])), pages, counts: { all: results.length, in: count('in'), out: count('out'), none: count('none') } };
}
export function suggestion(r) {
  if (r.reading) return r.reading;
  const n = r.name;
  if (r.status === 'in') return typeof r.value === 'number'
    ? `Your result is inside this lab's range. On its own it gives no reason for concern.`
    : `This is the expected finding. On its own it gives no reason for concern.`;
  if (r.status === 'none') return `The lab printed no range for ${n}, so it is not marked as in or out of range.`;
  return `Your result is outside this lab's range. Ask your doctor what it means alongside your history.`;
}
