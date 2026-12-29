# Inside the Machine

Source for https://hcitexpert.com/inside-an-infusion-pump/ and https://hcitexpert.com/inside-a-ct-scanner/: two devices that take themselves apart. Both designs are invented.

- `_pages/inside-an-infusion-pump.html` and `_pages/inside-a-ct-scanner.html` (in the site): every word on those pages. The script reads the parts from there, so change text there and nowhere else. `data-part` ties a text to a part of the model.
- `src/pump.js`, `src/ct.js`: the two devices. Each part is a group at its closed position, with `out` (where it goes when the machine opens), `view` (the camera's side and height) and, where needed, `out2` (step aside for another part). `needs` lists what has to open first.
- `src/app.js`: the page around them: camera, list, card, slider, dots.
- `src/shop.js`: materials and shape helpers. The first half is adapted from cutaway, https://github.com/Nyxera0x/cutaway (MIT). Keep the notice there, in the built file's banner and in `assets/inside-the-machine/LICENSES.txt`.

```
npm install --ignore-scripts
npm run build     # writes assets/inside-the-machine/app.js
```

Nothing loads from outside the site and nothing about the reader is stored or sent.

After a deploy, check the page before opening the address of a changed script on its own: Cloudflare can keep a "not found" answer for hours.
