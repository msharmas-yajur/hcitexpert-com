import { mount } from './app.js';
import report from './sample-report.js';
const el = document.getElementById('body-atlas'); const d = el.dataset;
window.bodyAtlas = mount(el, { report, story: d.story, still: d.still, forceFlat: /[?&]flat\b/.test(location.search), manual: /[?&]manual\b/.test(location.search),
  anatomy: async () => { const r = await fetch(d.anatomy); if (!r.ok) throw new Error('Anatomy file: ' + r.status); return r.arrayBuffer(); } });
