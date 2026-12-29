# Robot on the Ward

Source for https://hcitexpert.com/robot-on-the-ward/: Asimov 1, the open source humanoid robot by Menlo Research, takes itself apart, then does four jobs in a clinic and four on a ward, and the reader can drive it. The clinic, the ward and the jobs are invented.

**Licence: CERN-OHL-S-2.0**, because Asimov 1's design files are under it and it asks that work built on them is shared the same way. Read `NOTICE.txt` first: it lists what is covered, what came from the maker and what we changed. three.js and cutaway's code stay MIT. Keep code from other parts of the site out of this folder, or that code comes under this licence too.

- `_pages/robot-on-the-ward.html` (in the site): every word on the page. The script reads the text from there, so change it there and nowhere else. `data-item` ties a text to a part, a job or a limit.
- `assets/robot-on-the-ward/asimov-1.json` and `asimov-1.bin`: the joints and the 109 parts, made from the maker's files by `tools/`. The scripts there record the steps we took, in this order: split2.py, pack1.py, simp.mjs (with 6e-4), holes.py, boards.py, build_model.py. They need the maker's repository as `asimov-1`, and you may have to adjust the folders they read from.
- `src/robot.js`: which of our 12 parts each of the maker's parts belongs to, its material and the way it goes when opened (`ROLE`), what we drew ourselves, and the pose.
- `src/people.js`: people, beds and furniture, drawn for this page alone.
- `src/places.js`: the eight rooms and their short scenes (`JOBS`), and the five limits (`LIMITS`). A scene is a list of moves: start second, end second, the points to pass, the way to face afterwards.
- `src/studio.js`: the pale studio: light, paper and tone curve.
- `src/app.js`: the page around them: tabs, list, card, camera, labels.
- The look follows the tarantula, piranha and wasp of cutaway, https://github.com/Nyxera0x/cutaway (MIT, Copyright (c) 2026 Nyxera0x, Copyright (c) 2026 whaleyxbt): materials, shape helpers and green palette are imported from `cutaway-robots/vendor/`. A change there changes this page at its next build.

Rules for the content:
- Keep both credits at the top of the page, on the showcase card and in `LICENSES.txt`. Name Asimov and Menlo Research only to say what this is. Don't use their logo, and don't suggest that they or any hospital work with us.
- Say on the card what we drew ourselves. Don't add a part, a hand or a skill that Asimov 1 doesn't have without marking it.
- Asimov 1 has no hands and walks only while it is driven, so people load the tray and every room has a robot driver, always in a corner: a person, or a console that stands for control software. The reader switches between them.
- `src/drive.js` lets the reader drive. The idea is Menlo Drive's (https://drive.menlo.ai/), credited on the page. Take no code or models from it.
- Keep the four marks apart: Done, Only announced, Our imagination, A person's job. Every "Done" and "Only announced" line has its source on the same card. When the text changes, open the source again.

```
npm install --ignore-scripts
npm run build     # writes assets/robot-on-the-ward/app.js
```

`scripts/fit.js` checks that nothing is cut off. Open the page, paste the file into the browser's console and run `await fitAll()`. It goes through every part, job and limit at the window's size, so repeat it at a few sizes.

Nothing loads from outside the site, and nothing about the reader is stored or sent.

After a deploy, check the page before opening the address of a changed script on its own: Cloudflare can keep a "not found" answer for hours.
