# Blueprint Clinic

Source for https://hcitexpert.com/blueprint-clinic/: an invented clinic that builds itself out of its floor plan, in the browser.

After [Nyxera0x/blueprint](https://github.com/Nyxera0x/blueprint), MIT licence, copyright (c) 2026 Nyxera0x and whaleyxbt (`LICENSE-blueprint.txt`). We took its method (numbers first, every part its own object with a build stage, parts that flash as they land, clay that turns to colour, a camera that starts above the drawing) and rewrote its camera and timing maths in JavaScript. None of its houses, pictures, materials or sounds are used. Commit read and security-checked: 2d3463e, 29 December 2026.

- `src/plan.js`: the clinic as numbers. Rooms, walls, openings, furniture, stops, and when each part lands.
- `src/motion.js`: where a part is at a given time. `src/drawing.js`: the floor plan drawing. `src/scene.js`: 3D view and cameras. `src/app.js`: buttons and the visit.
- The stops' text and sources are in `_pages/blueprint-clinic.html`; the script reads them from there.

```
npm install --ignore-scripts
npm run build     # writes assets/blueprint-clinic/
npm test          # plan, walk, page text and built files; no browser needed
node scripts/still.mjs out.png --w 1200 --h 630 --cut 1   # still pictures
node scripts/preview.mjs <folder>                          # the page as plain files
```

The page loads nothing from other sites beyond the blog's own fonts, and sends and stores nothing.
