# Distributed cancer care network

Source for https://hcitexpert.com/distributed-cancer-care-network/: a map of 19 invented centres that builds itself, and four of them (one per level) to open, build and visit.

After [Nyxera0x/blueprint](https://github.com/Nyxera0x/blueprint), MIT licence, copyright (c) 2026 Nyxera0x and whaleyxbt (`LICENSE-blueprint.txt`), by way of our own `blueprint-clinic/`, whose camera, timing and styles are carried over. None of the original's houses, pictures, materials or sounds are used.

- `src/kit.js`: the kit. Give it rooms, doors and furniture and it works out walls, windows, floors, upper floors and the visitor's way. `src/centres.js`: the four centres, l1 to l4. `src/network.js`: the map, its links and one patient's steps.
- `src/motion.js`: the clock, and where a part is at a given time. `src/drawing.js`: floor plans, the map, signs and screens. `src/scene.js`: 3D view and cameras. `src/app.js`: tabs, buttons and visits. `#l1` to `#l4` in the address open a centre.
- The stops' text and sources are in `_pages/distributed-cancer-care-network.html`; the script reads them from there. The numbers table there is checked by the tests.

```
npm install --ignore-scripts
npm run build     # writes assets/cancer-network/
npm test          # plans, ways, page text and built files; no browser needed
node scripts/still.mjs out.png --p l3 --cut 1 --r 42 --el 48   # still pictures; --p network|l1|l2|l3|l4
node scripts/preview.mjs <folder>                              # the page as plain files
```

Content rules: the four levels come from Venkataramanan and colleagues, 2022 (PubMed 36172676); keep that credit. Every centre is invented. What a level does comes from a published source linked at the stop; anything else says "Our drawing". No clinician, architect or engineer has checked it, and the page says so.

The page loads nothing from other sites beyond the blog's own fonts, and sends and stores nothing.
