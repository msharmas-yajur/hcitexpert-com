# Hospital Simulator

Source for https://hcitexpert.com/hospital-simulator/: a toy hospital that runs itself. Readers follow one invented patient, Meera, through ten steps and see what each step writes to her record.

- `src/data.js`: the rooms, everyone's paths and times, the step texts, the record entries and the sources. Everything is a pure function of the film second `t`.
- `src/models.js`, `building.js`: the toy models. No 3D files.
- `src/scene.js`: light, camera, selection marks, the sparks that carry record entries.
- `src/app.js`, `app.css`: the page round the map.
- `scripts/check.mjs`: walks the whole day and reports anyone who goes through a wall or another person. Run it after any change to a path.
- `scripts/test.mjs`: clicks through the page in a real browser (needs puppeteer, which is not listed here).

```
npm install --ignore-scripts
npm run check
npm run build     # writes app.js and app.css to assets/hospital-simulator/
node scripts/test.mjs <page url> [desktop|phone|flat]
```

`still.jpg` (shown when a browser can't draw 3D) and `share.jpg` (1200x630) are pictures of the page. Take them again after a visible change.

**Credit:** the idea and the format come from [simulator by Nyxera0x](https://github.com/Nyxera0x/simulator) (MIT). None of its code is used. Keep the link on the page, in the About window and in `LICENCES.txt`.

**Everything is invented.** Name no real hospital, insurer or person. A line about how care or records work needs a source in `SOURCES`.

After a deploy, check that `app.js` on the page has changed before opening its bare address: Cloudflare can keep an old answer for 4 hours.
