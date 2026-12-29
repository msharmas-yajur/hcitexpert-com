// node scripts/preview.mjs <folder>: the page as one plain HTML file with its assets beside it, for a look before publishing.
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
const out = process.argv[2], repo = new URL('../../', import.meta.url), rd = (f) => readFile(new URL(f, repo), 'utf8');
await mkdir(out, { recursive: true });
let p = await rd('_pages/distributed-cancer-care-network.html'); const title = p.match(/title: "(.+)"/)[1]; p = p.split('<!-- preview:start -->')[1].split('<!-- preview:end -->')[0];
p = p.replace(/\{\{ '\/assets\/cancer-network\/([^']+)' \| relative_url \}\}(\?v=\{\{[^}]+\}\})?/g, '$1').replace(/\{\{ '(\/[^']*)' \| relative_url \}\}/g, 'https://hcitexpert.com$1');
if (p.includes('{{') || p.includes('{%')) throw new Error('Liquid left in the preview');
const y = (await rd('_data/showcases.yml')).split('\n- name: ').find((e) => /url: \/distributed-cancer-care-network/.test(e) && /^"|name:/.test(e.trim())), f = (k) => (y.match(new RegExp('(?:^|\\n)(?:- )?\\s*' + k + ': "(.+)"')) || [])[1] || '';
const entry = `<div class="bc-page" style="padding-top:0"><section><p class="kicker">Also in this preview</p><h2>Its entry on the showcases page</h2><article class="showcase-card" style="margin-top:1.5rem"><span class="showcase-image"><img src="share.jpg" width="1200" height="630" alt="${f('image_alt')}"></span><div class="showcase-copy"><p class="kicker">${f('label')}</p><h2>Distributed Cancer Care Network</h2><p>${f('text')}</p><p class="showcase-note">${f('note')}</p><div class="showcase-actions"><span class="btn btn-blue">${f('button')}</span></div></div></article></section></div>`;
const logo = (await readFile(new URL('assets/images/logo-wordmark.png', repo))).toString('base64');
await writeFile(path.join(out, 'index.html'), `<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cancer care network preview</title>
<meta name="claude:search" content="Private preview of a page for the HCITExperts blog: ${title}. A map of 19 invented centres builds itself in 3D. The reader opens an apex centre, a cancer hospital, a day care centre or a screening centre, watches it build and visits it stop by stop, or follows one invented patient across the network.">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="main.css"><link rel="stylesheet" href="app.css"><style>.pv{background:var(--yellow);color:var(--blue-d);padding:.7rem 1rem;text-align:center;font-weight:600;font-size:.95rem}</style></head>
<body><p class="pv">Preview only. This page isn't on hcitexpert.com yet.</p>
<header class="site-header"><div class="header-inner"><a class="site-logo" href="https://hcitexpert.com/"><img src="data:image/png;base64,${logo}" alt="HCITExpert, home" width="183" height="32"></a></div></header>
<main>${p}</main>${entry}<script type="module" src="app.js"></script></body></html>`);
for (const f of ['app.js', 'app.css', 'LICENSE-blueprint.txt', 'still.jpg', 'share.jpg']) await copyFile(new URL('assets/cancer-network/' + f, repo), path.join(out, f));
await copyFile(new URL('assets/css/main.css', repo), path.join(out, 'main.css'));
