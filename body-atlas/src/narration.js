// What the narrator says at each stop, written for the ear: units and signs are spelled out.
// The recordings in assets/body-atlas/voice are made from this text by scripts/build-voice.py.
import { suggestion } from './model.js';

const UNITS = { 'g/dL': 'grams per decilitre', 'mg/dL': 'milligrams per decilitre', 'µg/dL': 'micrograms per decilitre', 'ng/dL': 'nanograms per decilitre', 'ng/mL': 'nanograms per millilitre', 'pg/mL': 'picograms per millilitre', 'million/µL': 'million per microlitre', '10³/µL': 'thousand per microlitre', '%': 'percent', fL: 'femtolitres', pg: 'picograms', 'mm/hr': 'millimetres per hour', 'µIU/mL': 'micro units per millilitre', 'U/L': 'units per litre', 'mmol/L': 'millimoles per litre', 'mg/L': 'milligrams per litre', 'mL/min/1.73 m²': 'millilitres per minute', 'mg/g': 'milligrams per gram', 'per HPF': 'per high power field', ratio: '' };
const unit = (u) => u in UNITS ? UNITS[u] : u;
const say = (t) => t.replace(/HbA1c/g, 'H-B-eigh one C').replace(/\b(ALT|AST|ALP|ESR|TIBC|NIDDK)\b/g, (m) => [...m].join('-')).replace(/\b20(2\d)\b/g, 'twenty $1').replace(/\bdal\b/g, 'dahl').replace(/\bUS\b/g, 'U.S.').replace(/ mg\/dL/g, ' milligrams per decilitre').replace(/ ng\/mL/g, ' nanograms per millilitre').replace(/ nmol\/L/g, ' nanomoles per litre').replace(/ mg\/L/g, ' milligrams per litre').replace(/ mg\/g/g, ' milligrams per gram').replace(/ g\/dL/g, ' grams per decilitre').replace(/°C/g, ' degrees Celsius').replace(/\bIU\b/g, 'units').replace(/\s+/g, ' ').trim();
const name = (n) => n.replace(/ \((?!a\)).*\)$/, '').replace('Lipoprotein (a)', 'Lipoprotein little a').replace(/^Non-HDL/, 'Non HDL');

// view: 'home', 'twin' (public page only), 'priorities', 'system' or 'test'. Returns null where there is nothing to say.
export function line(M, view, id) {
  const R = M.report;
  if (view === 'home') return { id: 'home', text: say(`${R.headline} ${M.counts.in} results are inside the lab ranges, ${M.counts.out} are outside, and ${M.counts.none} are unclassified.`) };
  if (view === 'priorities') return { id: 'priorities', text: say('Here is a suggested order for a conversation with a doctor. ' + R.priorities.map((p, i) => `${['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth'][i]}, ${p.t[0].toLowerCase() + p.t.slice(1)}.`).join(' ')) };
  if (view === 'twin') return { id: 'twin', text: say('This is Twin mode. It shows thirteen invented months, day by day. On most days, an invented watch sends a resting heart rate, sleep and steps, and five blood tests update the body along the way. An organ glows amber when one of its repeated tests is outside the lab range. The heart beats at the rate shown. A full digital twin would also make predictions. This one does not.') };
  if (view === 'system') {
    const s = M.systems.find((x) => x.id === id), n = s.results.length;
    return { id: 'system-' + id, text: say(`${s.name}. ${s.blurb} ${s.out ? `${s.out} of ${n} results ${s.out === 1 ? 'is' : 'are'} outside the lab range.` : `All ${n} results here are inside the lab range or have no range printed.`} ${s.link}`) };
  }
  if (view === 'test') {
    const r = M.byId[id], g = r.range, u = unit(r.unit), value = r.text.replace(/^<\s*/, 'less than ').replace(/^>\s*/, 'more than ');
    const range = !g ? 'The lab printed no range.' : g.is !== undefined ? '' : `The lab range is ${g.lt !== undefined ? 'below ' + g.lt : g.gt !== undefined ? 'above ' + g.gt : g.ge !== undefined ? g.ge + ' or more' : g.lo + ' to ' + g.hi}.`;
    return { id: 'test-' + id, text: say(`${name(r.name)}. ${r.t.m} The result is ${value.toLowerCase()}${u ? ' ' + u : ''}. ${/no range|no expected finding/.test(r.reading || '') ? '' : range} ${suggestion(r)} One practical step. ${r.t.step}`) };
  }
  return null;
}
export const lines = (M) => [line(M, 'home'), line(M, 'twin'), line(M, 'priorities'), ...M.systems.map((s) => line(M, 'system', s.id)), ...M.results.map((r) => line(M, 'test', r.id))];
// Short fingerprint, so a recording is only used for the exact text it was made from.
export const mark = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
