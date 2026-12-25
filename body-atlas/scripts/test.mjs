// End-to-end checks. Usage: node scripts/test.mjs <url of the page or file:///…/BodyAtlas.html> [desktop|phone|flat] [male|female]
// Needs Playwright with Chromium available to require().
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [url, mode = 'desktop', view = 'male'] = process.argv.slice(2), phone = mode === 'phone', flat = mode === 'flat';
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, hasTouch: phone, isMobile: phone });
const errs = [], out = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('request', (r) => out.push(r.url()));
await p.addInitScript(() => { window.said = []; const v = { localService: true, lang: 'en-IN', name: 'Test' }; Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [v], speak: (u) => window.said.push(u.text), cancel() {} } }); window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } }; });
await p.goto(url + (flat ? '?flat' : '?manual') + '&view=' + view); await p.waitForSelector('[data-ready]', { timeout: 60000 }); await p.waitForTimeout(800);
const ev = (f, a) => p.evaluate(f, a), click = (s) => p.locator(s).first().click();
ok(await p.getAttribute('#body-atlas', 'data-ready') === (flat ? 'flat' : '3d'), 'start mode');
const L = await ev(() => { const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }; const i = document.querySelector('.ba-case img'); return { over: document.documentElement.scrollWidth - innerWidth, overY: document.documentElement.scrollHeight - innerHeight, img: [i.complete, i.naturalWidth, i.getAttribute('width'), i.getAttribute('height'), i.offsetWidth], stage: r('.ba-stage'), panel: r('.ba-panel'), foot: !!document.querySelector('.site-footer') }; });
ok(L.over <= 0 && L.overY <= 0, 'page does not scroll: ' + [L.over, L.overY]); ok(L.img[0] && L.img[1] > 0 && L.img[2] === '52' && L.img[3] === '52' && L.img[4] > 30, 'portrait ' + L.img); ok(!L.foot, 'no footer');
if (phone) ok(L.stage[3] <= L.panel[1] + 1, 'model is above the report');
ok(await ev(() => document.querySelector('.ba-stage').contains(document.querySelector('.ba-canvas'))) && (flat || await ev(() => { const o = (a, b) => { const x = document.querySelector(a).getBoundingClientRect(), y = document.querySelector(b).getBoundingClientRect(); return x.left < y.right && y.left < x.right && x.top < y.bottom && y.top < x.bottom; }; return !o('.ba-view', '.ba-case') && !o('.ba-view', '.ba-tools') && !o('.ba-view', '.ba-menu'); })), 'new buttons clear of the others');
// rotation button
const multi = await p.locator('[data-body]').count() > 0;
if (!flat) {
  const turn = () => ev(() => { const g = bodyAtlas.scene, draw = g.renderer.render; g.renderer.render = () => {}; for (let i = 0; i < 60; i++) g.render(.05); const a = g.controls.getAzimuthalAngle(); for (let i = 0; i < 5; i++) g.render(.05); g.renderer.render = draw; return Math.abs(g.controls.getAzimuthalAngle() - a); }), label = () => p.innerText('.ba-spin');
  ok(await turn() > .01 && (await label()).trim() === 'Stop rotation', 'rotates at first'); await click('.ba-spin'); ok(await turn() < 1e-4 && (await label()).trim() === 'Start rotation', 'stop rotation');
  await click('.ba-menu [data-sys=liver]'); await p.waitForTimeout(2200); await click('.ba-menu [data-a=home]'); await p.waitForTimeout(2200); ok(await turn() < 1e-4, 'stays stopped after visiting an organ');
  if (multi) { // switch there and back, stopped, at the same stop
    const other = view === 'male' ? 'female' : 'male', name = () => ev(() => [bodyAtlas.body, bodyAtlas.model.report.person.detail, bodyAtlas.state.sys, !!bodyAtlas.scene?.parts.uterus].join()); await click('.ba-menu [data-sys=liver]'); const was = await name();
    await click(`[data-body=${other}]`); await p.waitForSelector('[data-ready="3d"]', { timeout: 60000 }); const is = await name(); ok(is === (other === 'female' ? 'female,Female, 38 years,liver,true' : 'male,Male, 42 years,liver,false'), 'switch body: ' + is); ok(await p.locator('canvas').count() === 1, 'one canvas'); ok(await p.locator('.ba-tag').count() > 0, 'tags after switch');
    await click('.ba-menu [data-a=home]'); await p.waitForTimeout(2200); ok(await turn() < 1e-4, 'still stopped after switching');
    await click(`[data-body=${view}]`); await click(`[data-body=${other}]`); await click(`[data-body=${view}]`); await p.waitForSelector('[data-ready="3d"]', { timeout: 60000 }); await p.waitForTimeout(1500); ok(await p.locator('canvas').count() === 1, 'one canvas after fast switching'); await click('.ba-menu [data-sys=liver]'); ok(await name() === was, 'switch back'); await click('.ba-menu [data-a=home]'); await p.waitForTimeout(2200);
  }
  await click('.ba-spin'); ok(await turn() > .01, 'start rotation');
  await click('.ba-menu [data-sys=kidneys]'); await p.waitForTimeout(2200); ok(await turn() < 1e-4 && (await label()).trim() === 'Start rotation', 'organ is still'); await click('.ba-spin'); ok(await turn() > .01, 'organ turns when asked'); await click('.ba-menu [data-a=home]');
} else if (multi) { const other = view === 'male' ? 'female' : 'male'; await click(`[data-body=${other}]`); ok(await ev(() => bodyAtlas.body) === other && await p.locator('.ba-still img').evaluate((i) => i.decode().then(() => i.naturalWidth > 0)), 'switch body, still picture'); await click(`[data-body=${view}]`); }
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
  // zoom in, then pull the body up and down at the same zoom
  { const g = (dt = 1) => ev((dt) => { const s = bodyAtlas.scene; s.render(dt); return { y: s.controls.target.y, d: s.camera.position.distanceTo(s.controls.target), roam: s.roaming, lung: s.parts.lung_l.o, tilt: s.controls.getPolarAngle() }; }, dt);
    const pull = async (dy) => { const from = dy > 0 ? L.stage[1] + 130 : L.stage[3] - 110; await p.mouse.move(mid[0], from); await p.mouse.down(); await p.mouse.move(mid[0], from + dy, { steps: 5 }); await p.mouse.up(); return g(); };
    await click('.ba-menu [data-sys=liver]'); const s0 = await g(), px = phone ? 110 : 420; let s1; for (let i = 0; i < 3; i++) s1 = await pull(px); ok(s1.y > s0.y + .1 && s1.roam && s1.lung > .4, 'pull down shows the upper body ' + JSON.stringify([s0, s1])); ok(Math.abs(s1.d - s0.d) < .001 && Math.abs(s1.tilt - s0.tilt) < .001, 'zoom and tilt kept');
    for (let i = 0; i < 40; i++) s1 = await pull(-px); ok(s1.y < .1 && Math.abs(s1.d - s0.d) < .001, 'pull up reaches the feet ' + s1.y); await click('[data-a=up]'); ok((await g()).y > s1.y + .02, 'move up button'); await click('[data-a=down]'); await click('[data-a=reset]'); s1 = await g(); ok(Math.abs(s1.y - s0.y) < .001 && !s1.roam, 'reset returns to the organ');
    await click('.ba-menu [data-a=home]'); const h0 = await g(); await p.mouse.move(...mid); await p.mouse.wheel(0, 300); await p.waitForTimeout(100); const h1 = await g(); ok(h1.d > h0.d, 'wheel zooms out'); await p.mouse.wheel(0, -900); await p.waitForTimeout(100); await p.mouse.wheel(0, -900); await p.waitForTimeout(100); await p.mouse.wheel(0, -900); await p.waitForTimeout(100); await p.mouse.wheel(0, -900); await p.waitForTimeout(100); const h2 = await g(); ok(h2.d < h1.d * .6, 'wheel zooms'); const h3 = await pull(px); ok(h3.y > h2.y + .05 && Math.abs(h3.d - h2.d) < .001, 'pull on the zoomed whole body'); await click('.ba-menu [data-a=home]'); }
  // a real animated move
  await click('[data-a=motion]'); await click('.ba-menu [data-a=home]'); await p.waitForTimeout(2600); const far = await dist(); await click('.ba-menu [data-sys=heart]'); const path = []; for (let i = 0; i < 6; i++) { path.push(await dist()); await p.waitForTimeout(420); } ok(new Set(path.map((v) => v.toFixed(2))).size >= 4 && path.at(-1) < far * .6, 'camera flies: ' + path.map((v) => v.toFixed(2)));
  const beat = await ev(() => { const g = bodyAtlas.scene, s = new Set(); for (let i = 0; i < 12; i++) { g.render(.08); s.add(g.parts.heart.mesh.scale.x.toFixed(3)); } return s.size; }); ok(beat > 3, 'heart beats');
}
ok(!errs.length, 'console: ' + errs.join(' | ').slice(0, 500)); const web = out.filter((u) => /^https?:/.test(u)); if (url.startsWith('file:')) ok(!web.length, 'offline file made requests: ' + web);
console.log(`${mode}: ${n - bad} of ${n} checks passed`); await b.close(); process.exit(bad ? 1 : 0);
