# Cutaway's Robot Animals

Source for https://hcitexpert.com/cutaway-robots/: the three example robots of [cutaway](https://github.com/Nyxera0x/cutaway), by Nyxera0x and whaleyxbt (MIT licence, see `vendor/LICENSE`). They are not HCITExpert's work.

- `vendor/`: cutaway's own files at commit 5d8f1c6, unchanged: the robots, their materials, colours and lighting.
- `src/robots.js`: our viewer, in place of the film the robots were made for. It has the parts list, slider, number dots and a camera that keeps everything in view.
- `src/no-ao.js`: an empty stand-in for one shading effect (`GTAOPass`) that three.js 0.188.0 no longer ships. The soft contact shadows it drew are missing.
- `_pages/cutaway-robots.html` (in the site): every word on the page. It shares `assets/inside-the-machine/app.css` with the pump and the scanner.

Left out on purpose: `sims/kit/runtime.js`, `director.js`, `hud.js` and the consoles (the page shell writes text from the page address into the page, so a crafted link could run code), and the sound files.

```
npm install --ignore-scripts
npm run build     # writes assets/cutaway-robots/robots.js
```

Nothing loads from outside the site and nothing about the reader is stored or sent.
