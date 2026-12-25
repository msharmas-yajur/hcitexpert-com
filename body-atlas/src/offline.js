import { mount } from './app.js';
import report from 'body-atlas-report';
const b64 = (id) => document.getElementById(id).textContent.trim();
window.bodyAtlas = mount(document.getElementById('body-atlas'), { report, still: 'data:image/jpeg;base64,' + b64('ba-still'), forceFlat: /[?&]flat\b/.test(location.search), manual: /[?&]manual\b/.test(location.search),
  anatomy: async () => Uint8Array.from(atob(b64('ba-anatomy')), (c) => c.charCodeAt(0)).buffer });
