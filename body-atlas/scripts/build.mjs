// node scripts/build.mjs                                   -> assets/body-atlas/ for the public page (sample report)
// node scripts/build.mjs --report my.js --out BodyAtlas.html [--body female] -> one private offline file. Keep both outside this repository.
import { build } from 'esbuild';
import { readFile, writeFile, readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('..', import.meta.url)), assets = path.join(root, '../assets/body-atlas');
const arg = (n) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : null; };
const common = { bundle: true, minify: true, target: 'es2020', loader: { '.svg': 'dataurl' }, legalComments: 'none', logLevel: 'warning' };
if (arg('report')) {
  const sfx = arg('body') === 'female' ? '-female' : '';
  const out = path.resolve(arg('out') || 'BodyAtlas.html');
  if (!path.relative(path.join(root, '..'), out).startsWith('..')) throw new Error('Write the private file outside the public repository.');
  const js = await build({ ...common, entryPoints: [path.join(root, 'src/offline.js')], format: 'iife', write: false, alias: { 'body-atlas-report': path.resolve(arg('report')) } });
  const css = (await build({ ...common, entryPoints: [path.join(root, 'src/app.css')], write: false })).outputFiles[0].text;
  const b64 = async (f) => (await readFile(f)).toString('base64'); const font = async (fam, pkg, file) => `@font-face{font-family:'${fam}';font-weight:200 900;font-display:swap;src:url(data:font/woff2;base64,${await b64(path.join(root, 'node_modules/@fontsource-variable', pkg, 'files', file))}) format('woff2')}`;
  const fonts = await font('Inter Variable', 'inter', 'inter-latin-wght-normal.woff2') + await font('Newsreader Variable', 'newsreader', 'newsreader-latin-wght-normal.woff2');
  await writeFile(out, `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src data: blob:; worker-src blob:"><meta name="robots" content="noindex"><title>Body Atlas</title><style>html,body{margin:0;background:#050b1f}${fonts}${css}</style></head><body><main id="body-atlas"></main><script type="text/plain" id="ba-anatomy">${await b64(path.join(assets, `anatomy${sfx}.glb`))}</script><script type="text/plain" id="ba-still">${await b64(path.join(assets, `still${sfx}.jpg`))}</script><script>${js.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script></body></html>`);
  console.log('wrote', out);
} else {
  for (const f of await readdir(assets)) if (/\.js$/.test(f)) await rm(path.join(assets, f));
  await build({ ...common, entryPoints: { app: path.join(root, 'src/public.js') }, format: 'esm', splitting: true, outdir: assets, chunkNames: 'part-[name]-[hash]' });
  await build({ ...common, entryPoints: [path.join(root, 'src/app.css')], outdir: assets });
}
