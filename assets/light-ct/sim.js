// How a CT picture is built, in the reader's browser: pretend views of a made-up object, smeared back across the picture.
// The same sums as light_ct.py. Nothing is loaded or sent.
(() => {
  const root = document.getElementById('ct-sim'); if (!root) return;
  const N = 184, V = 180, R = N / 2 - 1, $ = (s) => root.querySelector(s);
  const things = {
    sweet: [[0, 0, 44, 30, 0, 1], [22, -24, 16, 14, 0, 1], [-22, -24, 16, 14, 0, 1], [16, 4, 6, 6, 0, 1.4], [-16, 4, 6, 6, 0, 1.4], [0, 14, 9, 5, 0, -0.7]],
    lemon: [[0, 0, 56, 56, 0, 1.6], [0, 0, 49, 49, 0, -0.9], ...Array.from({length: 9}, (_, i) => { const a = (i / 9) * Math.PI * 2; return [Math.cos(a) * 28, Math.sin(a) * 28, 17, 6.2, a, -0.42]; }), [10, 4, 5, 3, 0.4, 1.3], [-8, 9, 5, 3, 2.2, 1.3]],
    mystery: [[0, 0, 54, 40, 0.3, 0.7], [-18, -6, 13, 13, 0, 0.9], [20, 10, 4, 16, 0.5, 1.5], [8, -16, 7, 7, 0, -0.7], [-6, 20, 3.5, 3.5, 0, 1.8]],
  };
  let object, views, shown = 6, sharp = true, thing = 'sweet', timer = 0;
  function look() { // the object, then its shadow from 180 sides
    object = new Float32Array(N * N);
    for (const [cx0, cy0, a0, b0, t, m] of things[thing]) { const Z = N / 144, cx = cx0 * Z, cy = cy0 * Z, a = a0 * Z, b = b0 * Z, c = Math.cos(t), s = Math.sin(t); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i - N / 2 - cx, y = j - N / 2 - cy, u = (x * c + y * s) / a, v = (y * c - x * s) / b; const e = Math.min(1, Math.max(0, (1 - Math.hypot(u, v)) * Math.min(a, b) + 0.5)); if (e) object[j * N + i] = m === 1 ? Math.max(object[j * N + i], e) : object[j * N + i] + m * e; } }
    views = [];
    for (let k = 0; k < V; k++) {
      const th = (k / V) * Math.PI, c = Math.cos(th), s = Math.sin(th), p = new Float32Array(N);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = object[j * N + i]; if (o) { const q = (i - N / 2) * c + (j - N / 2) * s + N / 2, f = Math.floor(q); if (f >= 0 && f < N - 1) { p[f] += o * (1 - q + f); p[f + 1] += o * (q - f); } } }
      for (let i = 1, a = p[0], q; i < N - 1; i++) { q = p[i]; p[i] = (a + 2 * q + p[i + 1]) / 4; a = q; } // soften the pixel grid
      const h = new Float32Array(N); // the ramp filter as a sum over odd neighbours
      for (let i = 0; i < N; i++) { let q = p[i] / 4; for (let d = 1; d < N; d += 2) q -= ((p[i - d] || 0) + (p[i + d] || 0)) / (Math.PI * Math.PI * d * d); h[i] = q; }
      views.push([p, h, c, s]);
    }
  }
  function build(n) {
    const out = new Float32Array(N * N);
    for (let m = 0; m < n; m++) { const [p, h, c, s] = views[Math.floor((m / n) * V)], src = sharp ? h : p; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = (i - N / 2) * c + (j - N / 2) * s + N / 2, f = Math.floor(q); if (f >= 0 && f < N - 1) out[j * N + i] += src[f] * (1 - q + f) + src[f + 1] * (q - f); } }
    return out;
  }
  function paint(cv, data, top) {
    cv.width = cv.height = N; const x = cv.getContext('2d'), im = x.createImageData(N, N);
    let hi = top || 0; if (!hi) for (const v of data) hi = Math.max(hi, v);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, inside = (i - N / 2) ** 2 + (j - N / 2) ** 2 < R * R, v = inside ? Math.max(0, Math.min(1, data[k] / hi)) : 0; im.data.set([13 + v * 242, 11 + v * 238, 38 + v * 200, 255], k * 4); }
    x.putImageData(im, 0, 0);
  }
  function draw() {
    let top = 0; for (const v of object) top = Math.max(top, v);
    paint($('.sim-real'), object, top);
    paint($('.sim-made'), build(shown), sharp ? (top * shown) / Math.PI : 0);
    $('.sim-n').textContent = shown === 1 ? '1 view' : shown + ' views';
    $('.sim-made').setAttribute('aria-label', `The picture built from ${shown} ${shown === 1 ? 'view' : 'views'}`);
  }
  const range = $('input[type=range]'), steps = [1, 2, 3, 4, 6, 8, 12, 18, 24, 36, 60, 90, 180];
  const set = (i) => { range.value = i; shown = steps[i]; range.setAttribute('aria-valuetext', shown + ' views'); draw(); };
  range.max = steps.length - 1;
  range.oninput = () => { clearInterval(timer); timer = 0; set(+range.value); };
  $('.sim-sharp').onchange = (e) => { sharp = e.target.checked; draw(); };
  root.querySelectorAll('[data-thing]').forEach((b) => (b.onclick = () => { thing = b.dataset.thing; root.querySelectorAll('[data-thing]').forEach((q) => q.setAttribute('aria-pressed', q === b)); look(); draw(); }));
  $('.sim-play').onclick = () => { clearInterval(timer); let i = 0; set(0); timer = setInterval(() => { if (++i >= steps.length) return clearInterval(timer); set(i); }, 600); };
  root.hidden = false; look(); set(4);
})();
