// node cutaway-robots/build.mjs  -> assets/cutaway-robots/robots.js
// Needs three and esbuild (versions in package.json). NODE_PATH may point at a folder that already has them.
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), deps = process.env.NODE_PATH || path.join(here, 'node_modules');
const {build} = createRequire(path.join(deps, 'x.js'))('esbuild');
const banner = "/* Three robots from cutaway, https://github.com/Nyxera0x/cutaway, MIT, Copyright (c) 2026 Nyxera0x, Copyright (c) 2026 whaleyxbt. Viewer by HCITExpert. Contains three.js (MIT, Copyright three.js authors). Licence texts: LICENSES.txt next to this file. */";
await build({entryPoints: [path.join(here, 'src/robots.js')], outfile: path.join(here, '../assets/cutaway-robots/robots.js'), bundle: true, minify: !process.env.DEBUG, format: 'esm', target: 'es2021', nodePaths: [deps], alias: {'three/addons/postprocessing/GTAOPass.js': path.join(here, 'src/no-ao.js')}, legalComments: 'none', banner: {js: banner}, logLevel: 'warning'});
