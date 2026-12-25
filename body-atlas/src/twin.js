// Twin mode: one invented year for each sample person. Three full reports (the ones in the sample report), two short checks
// in between, and a daily feed from an invented watch. It shows how a twin is updated. It predicts nothing.
import { build } from './model.js';

const DAY = 864e5, at = (d) => Date.parse(d + 'T00:00:00Z'), iso = (t) => new Date(t).toISOString().slice(0, 10);
// checks: tests repeated between the full reports. watch: [first day, last day] of the year, before day-to-day variation.
export const YEAR = {
  male: { seed: 11, watch: { hr: [64, 69], sleep: [7.2, 6.5], steps: [8200, 5900] }, checks: [
    { date: '2026-02-14', values: { hb: 14.5, ferritin: 37, b12: 240, fbs: 103, alt: 43, vitd: 21.6 } },
    { date: '2026-09-05', values: { hb: 14.1, ferritin: 23, b12: 203, fbs: 106, alt: 52, vitd: 18.5 } }] },
  female: { seed: 29, watch: { hr: [68, 74], sleep: [7.1, 6.8], steps: [7100, 6300] }, checks: [
    { date: '2026-02-14', values: { hb: 12.1, ferritin: 15, tsh: 4.5, vitd: 19 } },
    { date: '2026-09-05', values: { hb: 11.5, ferritin: 9, tsh: 5.2, vitd: 16.1 } }] },
};

function days(first, last, { seed, watch }) {
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, wob = () => rnd() + rnd() - 1;
  const n = Math.round((at(last) - at(first)) / DAY) + 1, out = [];
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1), mid = ([a, b]) => a + (b - a) * k, week = new Date(at(first) + i * DAY).getUTCDay() % 6 === 0, slow = Math.sin(i / 23) + .6 * Math.sin(i / 9 + 1);
    const d = { hr: Math.round(mid(watch.hr) + slow * 1.1 + wob() * 2), sleep: Math.round((mid(watch.sleep) + (week ? .5 : -.1) + wob() * .8) * 10) / 10, steps: Math.round((mid(watch.steps) * (week ? .8 : 1.05) + slow * 350 + wob() * 1900) / 10) * 10 };
    out.push(rnd() < .035 && i && i < n - 1 ? null : d); // some days the watch was not worn
  }
  return out;
}

export function twin(report, year) {
  const tracked = report.results.filter((r) => r.prev.length === report.previousDates.length);
  const full = [...report.previousDates, report.date].map((date, i) => ({ date, full: true, values: Object.fromEntries(tracked.map((r) => [r.id, i < r.prev.length ? r.prev[i].value : r.value])) }));
  const updates = [...full, ...year.checks].sort((a, b) => at(a.date) - at(b.date)), first = updates[0].date, now = {}, since = {};
  updates.forEach((u, i) => {
    const before = { ...now }; for (const id in u.values) { now[id] = u.values[id]; since[id] = u.date; }
    u.day = Math.round((at(u.date) - at(first)) / DAY); u.since = { ...since };
    u.model = build({ ...report, results: tracked.map((r) => ({ ...r, value: now[r.id], prev: [], reading: '' })) });
    u.moved = i ? Object.keys(u.values).filter((id) => u.values[id] !== before[id]).map((id) => ({ id, was: updates[i - 1].model.byId[id], is: u.model.byId[id] })) : [];
  });
  const feed = days(first, updates.at(-1).date, year);
  return { updates, feed, last: feed.length - 1, date: (d) => iso(at(first) + d * DAY), ids: tracked.map((r) => r.id),
    index: (d) => updates.findLastIndex((u) => u.day <= d),
    signals: (d) => { let i = d; while (!feed[i]) i--; return { ...feed[i], stale: d - i }; }, // the last reading stands until a new one arrives
    series: (id, d) => updates.filter((u) => u.day <= d && id in u.values).map((u) => ({ day: u.day, value: u.values[id] })) };
}
