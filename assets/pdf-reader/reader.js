// Shows a PDF inside an article, one page at a time. Used by _includes/pdf-reader.html.
// Drawing is done by Mozilla's PDF.js (Apache-2.0, LICENSE-pdfjs.txt), loaded only when
// the reader comes near the screen. Without JavaScript the link to the PDF still works.
const HERE = new URL('./', import.meta.url).href;
let library;
const load = () => (library ||= import(HERE + 'pdf.min.mjs').then((lib) => {
  lib.GlobalWorkerOptions.workerSrc = HERE + 'pdf.worker.min.mjs';
  return lib;
}));
const ZOOMS = [1, 1.5, 2, 3];

function start(box) {
  const $ = (name) => box.querySelector(`[data-pdf="${name}"]`);
  const stage = $('stage'), sheet = $('sheet'), note = $('note'), input = $('page');
  let lib, doc, page = 1, zoom = 0, turn = 0, task;

  async function draw() {
    const mine = ++turn;
    task?.cancel();
    const sheetPage = await doc.getPage(page);
    if (mine !== turn) return;
    const raw = sheetPage.getViewport({ scale: 1 });
    const scale = (stage.clientWidth / raw.width) * ZOOMS[zoom];
    const view = sheetPage.getViewport({ scale });
    // Sharp on dense screens, but never a canvas larger than phones allow.
    const dense = Math.min(window.devicePixelRatio || 1, Math.sqrt(12e6 / (view.width * view.height)));
    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(view.width * dense);
    canvas.height = Math.floor(view.height * dense);
    canvas.setAttribute('aria-hidden', 'true');
    task = sheetPage.render({ canvas, viewport: view, transform: [dense, 0, 0, dense, 0, 0] });
    try { await task.promise; } catch (e) { if (e?.name === 'RenderingCancelledException') return; throw e; }
    if (mine !== turn) return;
    const words = document.createElement('div');
    words.className = 'pdf-words';
    sheet.style.width = view.width + 'px';
    sheet.style.height = view.height + 'px';
    sheet.style.setProperty('--total-scale-factor', scale);
    sheet.style.setProperty('--scale-factor', scale);
    sheet.replaceChildren(canvas, words);
    note.hidden = true;
    input.value = page;
    $('back').disabled = page === 1;
    $('next').disabled = page === doc.numPages;
    $('smaller').disabled = zoom === 0;
    $('larger').disabled = zoom === ZOOMS.length - 1;
    await new lib.TextLayer({ textContentSource: await sheetPage.getTextContent(), container: words, viewport: view }).render();
  }
  const fail = (e) => {
    console.error('PDF reader:', e);
    note.hidden = false;
    note.textContent = 'The document did not open here. Please use the "Open the PDF" link.';
  };
  const show = () => draw().catch(fail);
  const go = (n) => {
    if (!doc) return;
    page = Math.min(doc.numPages, Math.max(1, Math.round(n) || 1));
    stage.scrollTo(0, 0);
    show();
  };
  const scaleTo = (z) => { if (doc) { zoom = Math.min(ZOOMS.length - 1, Math.max(0, z)); show(); } };

  $('back').addEventListener('click', () => go(page - 1));
  $('next').addEventListener('click', () => go(page + 1));
  $('smaller').addEventListener('click', () => scaleTo(zoom - 1));
  $('larger').addEventListener('click', () => scaleTo(zoom + 1));
  input.addEventListener('change', () => go(Number(input.value)));
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'PageDown' || (e.key === 'ArrowRight' && !zoom)) { e.preventDefault(); go(page + 1); }
    if (e.key === 'PageUp' || (e.key === 'ArrowLeft' && !zoom)) { e.preventDefault(); go(page - 1); }
  });
  const full = $('full');
  if (box.requestFullscreen) {
    full.hidden = false;
    full.addEventListener('click', () => (document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen()).catch(() => {}));
    box.addEventListener('fullscreenchange', () => { full.textContent = document.fullscreenElement ? 'Close full screen' : 'Full screen'; });
  }

  async function open() {
    lib = await load();
    doc = await lib.getDocument({ url: new URL(box.dataset.src, document.baseURI).href, wasmUrl: HERE, disableAutoFetch: true, disableStream: true, isEvalSupported: false }).promise;
    $('count').textContent = doc.numPages;
    input.max = doc.numPages;
    box.classList.add('is-ready');
    await draw();
    let width = stage.clientWidth, wait;
    new ResizeObserver(() => {
      if (Math.abs(stage.clientWidth - width) < 2) return;
      width = stage.clientWidth;
      clearTimeout(wait);
      wait = setTimeout(show, 150);
    }).observe(stage);
  }
  new IntersectionObserver((seen, watch) => {
    if (!seen.some((s) => s.isIntersecting)) return;
    watch.disconnect();
    open().catch(fail);
  }, { rootMargin: '600px' }).observe(box);
}
document.querySelectorAll('.pdf-reader').forEach(start);
