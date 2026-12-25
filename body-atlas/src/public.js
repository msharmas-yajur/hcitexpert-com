import { mount } from './app.js';
import male from './sample-report.js';
import female from './sample-report-female.js';
import { YEAR } from './twin.js';
import marks from './voice-marks.json';
import { mark } from './narration.js';
const el = document.getElementById('body-atlas'), d = el.dataset, q = new URLSearchParams(location.search);
const get = (url) => async () => { const r = await fetch(url); if (!r.ok) throw new Error('Anatomy file: ' + r.status); return r.arrayBuffer(); };
window.bodyAtlas = mount(el, { story: d.story, credit: 'Prompt by <a href="https://x.com/AnshMehraaa/status/2134361337862254860" target="_blank" rel="noopener">@AnshMehraaa on X</a>.', forceFlat: q.has('flat'), manual: q.has('manual'), start: q.get('view'), openTwin: q.has('twin'),
  recording: (body, l) => { const k = `${body}-${l.id}`; return marks[k] === mark(l.text) ? `${d.voice}/${k}.mp3?v=${marks[k]}` : null; }, // null: the text changed since it was recorded
  views: [
    { id: 'male', label: 'Male', report: male, year: YEAR.male, anatomy: get(d.anatomy), still: d.still },
    { id: 'female', label: 'Female', report: female, year: YEAR.female, anatomy: get(d.anatomyFemale), still: d.stillFemale, credit: 'with female organs from the <a href="https://humanatlas.io/" target="_blank" rel="noopener">Human Reference Atlas</a>, HuBMAP (CC BY 4.0), and a body from MakeHuman (CC0).' },
  ] });
