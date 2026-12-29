// SPDX-License-Identifier: CERN-OHL-S-2.0
// node robot-on-the-ward/build.mjs  -> assets/robot-on-the-ward/app.js
// Needs three and esbuild (versions in package.json). NODE_PATH may point at a folder that already has them.
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), deps = process.env.NODE_PATH || path.join(here, 'node_modules');
const { build } = createRequire(path.join(deps, 'x.js'))('esbuild');
const banner = '/* SPDX-License-Identifier: CERN-OHL-S-2.0. Robot on the Ward, HCITExpert. Shows Asimov 1 by Menlo Research (https://github.com/asimovinc/asimov-1), modified; source of this version: https://github.com/msharmas-yajur/hcitexpert-com/tree/main/robot-on-the-ward. Contains three.js (MIT, Copyright three.js authors) and code adapted from cutaway (MIT, Copyright (c) 2026 Nyxera0x, Copyright (c) 2026 whaleyxbt, https://github.com/Nyxera0x/cutaway). Notices and licence texts: LICENSES.txt next to this file. */';
await build({ entryPoints: [path.join(here, 'src/app.js')], outfile: path.join(here, '../assets/robot-on-the-ward/app.js'), bundle: true, minify: !process.env.DEBUG, format: 'esm', target: 'es2021', nodePaths: [deps], legalComments: 'none', banner: { js: banner }, logLevel: 'warning' });
