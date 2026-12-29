// node scripts/build.mjs : writes assets/hospital-simulator/app.js and app.css
import { fileURLToPath } from 'node:url'; import path from 'node:path'; import { createRequire } from 'node:module';
const root = fileURLToPath(new URL('..', import.meta.url)), deps = process.env.SIM_DEPS || path.join(root, 'node_modules'), { build } = createRequire(path.join(deps, 'x.js'))('esbuild');
const out = path.join(root, '../assets/hospital-simulator'), common = { bundle: true, minify: true, target: 'es2020', legalComments: 'none', logLevel: 'warning', nodePaths: [deps] };
await build({ ...common, entryPoints: [path.join(root, 'src/app.js')], format: 'esm', outfile: path.join(out, 'app.js'), banner: { js: '/* Hospital Simulator, HCITExpert. Idea and format from simulator by Nyxera0x (MIT). Drawn with three.js (MIT). Notices: LICENCES.txt beside this file. */' } });
await build({ ...common, entryPoints: [path.join(root, 'src/app.css')], outfile: path.join(out, 'app.css') });
