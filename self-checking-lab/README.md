# A cancer lab that checks its own work

Source for https://hcitexpert.com/self-checking-lab/: a cancer laboratory in 3D. The reader follows one invented person's samples through ten steps and sees which record backs each claim.

The idea of linking each lab step to its expected effect and its evidence comes from [The Laboratory as a World Model](https://arxiv.org/abs/2612.43759) by Kaize Wu and colleagues (arXiv:2612.43759, CC BY-NC-ND 4.0). None of its figures, photos, code or text is used. The paper tested one DNA workflow in a research lab; the cancer lab is ours.

- `src/run.js`: the ten steps, the verdict on each claim, and the robot arm's movements. No drawing.
- `src/lab.js`: the rooms, machines and people, and the camera. `src/pictures.js`: the picture for each step, in the card and on the wall screens. `src/app.js`: buttons, card and claims. `src/app.css`: styles on top of `blueprint-clinic/src/app.css`.
- The steps' text and claims are in `_pages/self-checking-lab.html`. A claim's `data-needs` lists its proof (`scan`, `log`, `control`, `image`, `sign`, or `nothing`), `data-from` the earlier claims that it rests on, and `data-fault` the fault that breaks it (`stain` or `swap`).

```
npm install --ignore-scripts
npm run build     # writes assets/self-checking-lab/
npm test          # robot, claims, the page's counts and the built files; no browser needed
node scripts/preview.mjs <folder>   # the page as plain files
```

Content rules: every step links to a published source, and anything else says "our example". Everything shown is invented: no real lab, product, trial or patient. No laboratory specialist has checked it, and the page says so. The page loads nothing from other sites beyond the blog's own fonts, and sends and stores nothing.
