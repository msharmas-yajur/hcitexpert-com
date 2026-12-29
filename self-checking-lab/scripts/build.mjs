// node scripts/build.mjs -> assets/self-checking-lab/app.js and app.css
import { build } from 'esbuild';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('..', import.meta.url)), out = path.join(root, '../assets/self-checking-lab'); await mkdir(out, { recursive: true });
const common = { bundle: true, minify: true, target: 'es2020', legalComments: 'inline', logLevel: 'warning', metafile: true };
const r = await build({ ...common, entryPoints: [path.join(root, 'src/app.js')], format: 'esm', outfile: path.join(out, 'app.js') });
await build({ ...common, entryPoints: [path.join(root, 'src/app.css')], outfile: path.join(out, 'app.css') });
for (const [f, o] of Object.entries(r.metafile.outputs)) console.log(f, (o.bytes / 1024).toFixed(0) + ' KB');
