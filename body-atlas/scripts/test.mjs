// End-to-end checks. Usage: node scripts/test.mjs <url of the page or file:///…/BodyAtlas.html> [desktop|phone|flat]
// Needs Playwright with Chromium available to require().
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [url, mode = 'desktop'] = process.argv.slice(2), phone = mode === 'phone', flat = mode === 'flat';
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, hasTouch: phone, isMobile: phone });
const errs = [], out = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('request', (r) => out.push(r.url()));
await p.addInitScript(() => { window.said = []; const v = { localService: true, lang: 'en-IN', name: 'Test' }; Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [v], speak: (u) => window.said.push(u.text), cancel() {} } }); window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } }; });
await p.goto(url + (flat ? '?flat' : '?manual')); await p.waitForSelector('[data-ready]', { timeout: 60000 }); await p.waitForTimeout(800);
const ev = (f, a) => p.evaluate(f, a), click = (s) => p.locator(s).first().click();
ok(await p.getAttribute('#body-atlas', 'data-ready') === (flat ? 'flat' : '3d'), 'start mode');
const L = await ev(() => { const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }; const i = document.querySelector('.ba-case img'); return { over: document.documentElement.scrollWidth - innerWidth, overY: document.documentElement.scrollHeight - innerHeight, img: [i.complete, i.naturalWidth, i.getAttribute('width'), i.getAttribute('height'), i.offsetWidth], stage: r('.ba-stage'), panel: r('.ba-panel'), foot: !!document.querySelector('.site-footer') }; });
ok(L.over <= 0 && L.overY <= 0, 'page does not scroll: ' + [L.over, L.overY]); ok(L.img[0] && L.img[1] > 0 && L.img[2] === '52' && L.img[3] === '52' && L.img[4] > 30, 'portrait ' + L.img); ok(!L.foot, 'no footer');
if (phone) ok(L.stage[3] <= L.panel[1] + 1, 'model is above the report');
// every result
const ids = await ev(() => bodyAtlas.model.results.map((r) => r.id));
if (!flat) { await click('[data-a=motion]'); ok(await ev(() => bodyAtlas.state.reduced), 'reduced motion'); }
const res = await ev((ids) => ids.map((id) => { bodyAtlas.show('test', { test: id }); const r = bodyAtlas.model.byId[id], e = document.querySelector('.ba-body'), t = e.innerText; const g = e.querySelector('.ba-gauge'); return { id, ok: [t.includes(r.name), t.includes(r.text), t.includes(r.rangeText), t.includes(r.t.m), t.includes(r.t.step), t.includes(r.t.h), t.includes(r.t.l), e.querySelectorAll('.ba-src a').length > 1, !!g === !!(r.range && r.range.is === undefined), !!e.querySelector('.ba-trend') === r.prev.length > 0, e.scrollWidth <= e.clientWidth, !/undefined|NaN|null|\[object/.test(t + e.innerHTML)] }; }), ids);
res.forEach((r) => ok(r.ok.every(Boolean), 'result ' + r.id + ' ' + r.ok)); console.log('results opened', res.length);
// summary, all results, filters
await click('[data-a=home]'); const c = await ev(() => bodyAtlas.model.counts); ok(c.in + c.out + c.none === c.all, 'counts add up');
for (const f of ['in', 'out', 'none']) { await click('.ba-menu [data-a=home]'); await click(`[data-filter=${f}]`); ok(await p.locator('.ba-row').count() === c[f], 'filter ' + f); }
await click('.ba-menu [data-a=all]'); await p.selectOption('.ba-find select >> nth=0', 'all'); await p.fill('.ba-find input', 'cholest'); ok(await p.locator('.ba-row').count() >= 4, 'search'); await p.fill('.ba-find input', 'zzz'); ok((await p.innerText('.ba-hits')).includes('No result matches'), 'empty search'); await p.fill('.ba-find input', ''); await p.selectOption('.ba-find select >> nth=1', 'liver'); ok(await p.locator('.ba-row').count() === await ev(() => bodyAtlas.model.systems.find((s) => s.id === 'liver').results.length), 'system filter');
// tour with Next and Back
await click('.ba-menu [data-a=home]'); await click('[data-a=tour]'); const steps = await ev(() => bodyAtlas.model.systems.length + 2); let prev = '';
for (let i = 2; i <= steps; i++) {
  const s = await ev(() => { const A = bodyAtlas; A.scene?.render(0); const st = A.state, g = A.scene; const o = { id: st.sys || st.view, count: document.querySelector('.ba-foot span').textContent, h: document.querySelector('.ba-body h2').textContent };
    if (g) { o.cam = g.camera.position.toArray().map((v) => v.toFixed(2)).join(); const S = g.STOPS[st.sys]; if (S) { o.on = S.on.every((x) => g.parts[x].mesh.visible && g.parts[x].o === 1); o.lung = g.parts.lung_l.mesh.visible; o.tags = [...document.querySelectorAll('.ba-tag')].map((t) => { const r = t.getBoundingClientRect(), x = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); return t.contains(x); }); } } return o; });
  ok(s.count === `${i} of ${steps}`, 'step ' + s.count); if (s.on !== undefined) { ok(s.on && !s.lung, 'organ shown, others faded: ' + s.id); ok(s.tags.length && s.tags.every(Boolean), `tags reachable: ${s.id} ${s.tags}`); ok(s.cam !== prev, 'camera moved: ' + s.id); prev = s.cam; }
  if (i < steps) await click('[data-a=next]');
}
ok(await p.locator('[data-a=next]').isDisabled(), 'tour ends'); ok(await p.locator('.ba-prio li').count() > 0 && await p.locator('.ba-q li').count() > 0, 'priorities'); await click('[data-a=back]'); ok(await ev(() => bodyAtlas.state.sys) === 'whole', 'back');
// case file, narration
await click('.ba-case'); ok(await p.locator('dialog[open] img').evaluate((i) => i.naturalWidth > 0 && i.offsetWidth === 120), 'case file portrait'); await p.keyboard.press('Escape'); ok(!(await p.locator('dialog[open]').count()), 'case file closes');
if (!flat) {
  await click('[data-a=voice]'); await click('.ba-menu [data-sys=liver]'); ok((await ev(() => said.at(-1))).startsWith('Liver'), 'narration'); await click('[data-a=voice]');
  await click('.ba-tag'); ok(await ev(() => bodyAtlas.state.view) === 'test', 'tag opens its result');
  await click('[data-a=isolate]'); await ev(() => bodyAtlas.scene.render(0)); ok(await ev(() => !bodyAtlas.scene.parts.skin.mesh.visible && !bodyAtlas.scene.parts.bones.mesh.visible && getComputedStyle(document.querySelector('.ba-marks')).visibility === 'hidden'), 'isolate'); await click('[data-a=isolate]'); ok(await ev(() => bodyAtlas.scene.parts.skin.mesh.visible), 'isolate off');
  const dist = () => ev(() => { bodyAtlas.scene.render(0); return bodyAtlas.scene.camera.position.distanceTo(bodyAtlas.scene.controls.target); }); const d0 = await dist(); await click('[data-a=in]'); const d1 = await dist(); ok(d1 < d0 * .9, 'zoom in'); await click('[data-a=outz]'); await click('[data-a=outz]'); ok(await dist() > d1 * 1.2, 'zoom out'); await click('[data-a=reset]'); ok(Math.abs(await dist() - d0) < .01, 'reset');
  await click('[data-a=layers]'); await click('[data-layer=skeleton]'); ok(await ev(() => !bodyAtlas.scene.parts.bones.mesh.visible), 'layer off'); await click('[data-layer=skeleton]'); await click('[data-a=layers]'); ok(await p.locator('.ba-layers').isHidden(), 'layers close');
  await click('[data-a=pause]'); ok(await ev(() => bodyAtlas.state.paused), 'pause'); await click('[data-a=pause]');
  // click the liver itself, rotate by dragging
  await click('.ba-menu [data-a=home]'); const at = await ev(() => { const g = bodyAtlas.scene; g.render(0); const s = g.project(g.parts.liver.home), r = document.querySelector('.ba-stage').getBoundingClientRect(); return [r.left + s.x, r.top + s.y]; }); await p.mouse.click(...at); ok(await ev(() => bodyAtlas.state.sys) === 'liver', 'click an organ, got ' + await ev(() => bodyAtlas.state.sys));
  const az = () => ev(() => bodyAtlas.scene.controls.getAzimuthalAngle()); const a0 = await az(); const mid = [(L.stage[0] + L.stage[2]) / 2 - (phone ? 0 : 90), (L.stage[1] + L.stage[3]) / 2]; await p.mouse.move(...mid); await p.mouse.down(); await p.mouse.move(mid[0] + 90, mid[1], { steps: 4 }); await p.mouse.up(); await ev(() => bodyAtlas.scene.render(0)); ok(Math.abs(await az() - a0) > .1, 'drag to rotate');
  // a real animated move
  await click('[data-a=motion]'); await click('.ba-menu [data-a=home]'); await p.waitForTimeout(2600); await click('.ba-menu [data-sys=heart]'); const path = []; for (let i = 0; i < 6; i++) { path.push(await dist()); await p.waitForTimeout(420); } ok(new Set(path.map((v) => v.toFixed(2))).size >= 4 && path.at(-1) < path[0] * .6, 'camera flies: ' + path.map((v) => v.toFixed(2)));
  const beat = await ev(() => { const g = bodyAtlas.scene, s = new Set(); for (let i = 0; i < 12; i++) { g.render(.08); s.add(g.parts.heart.mesh.scale.x.toFixed(3)); } return s.size; }); ok(beat > 3, 'heart beats');
}
ok(!errs.length, 'console: ' + errs.join(' | ').slice(0, 500)); const web = out.filter((u) => /^https?:/.test(u)); if (url.startsWith('file:')) ok(!web.length, 'offline file made requests: ' + web);
console.log(`${mode}: ${n - bad} of ${n} checks passed`); await b.close(); process.exit(bad ? 1 : 0);
