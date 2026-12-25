# Body Atlas

Source for https://hcitexpert.com/body-atlas/: a lab report as a guided 3D tour of the body.

- `src/library.js`: plain-English explanations and sources for each test. No patient data.
- `src/sample-report.js`, `sample-report-female.js`: the two fictional reports on the public page. The Male and Female buttons switch the body and its report together, because several lab ranges differ.
- `src/app.js`, `scene.js`, `materials.js`, `model.js`: panel, 3D scene, textures, range logic.
- `src/twin.js`: Twin mode, one invented year: three full reports (taken from the sample reports), two short checks and a daily watch feed. Edit `YEAR` to change it. Open it directly with `?twin`.
- `src/narration.js`: what the narrator says at each stop. `scripts/build-voice.py` records it with the Kokoro speech model (steps at the top of that file). Run it again after changing a report, `library.js` or `narration.js`; a line whose text changed falls back to the visitor's own device voice until then.
- `scripts/build-anatomy.mjs`: makes `assets/body-atlas/anatomy.glb` and `anatomy-female.glb` from the open-anatomy-3d package.
- `scripts/pose.mjs`: used by `build-anatomy.mjs`. Turns the limbs into the Vitruvian Man pose and makes the second set of arms and legs (`ghost`). The circle and square are drawn in `scene.js`.

```
npm install
npm run anatomy   # only when the anatomy changes
npm run build     # writes assets/body-atlas/
node scripts/test.mjs <page url> [desktop|phone|flat] [male|female]
```

A private offline file, from a report with the same shape as `sample-report.js`:

```
node scripts/build.mjs --report /private/report.js --out /private/BodyAtlas.html [--body female]
```

This repository is public. Never commit a real report, a photo or a private `BodyAtlas.html`. The build refuses to write a private file inside the repository.

Anatomy: BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0. Female organs: Human Reference Atlas, HuBMAP, CC BY 4.0. Female body: MakeHuman, CC0. Modified by open-anatomy-3d and Body Atlas.

After a deploy, never open the address of a new script file before the deploy has finished: Cloudflare keeps the "not found" answer for 4 hours and the page then fails to load its 3D part. Check `app.js` on the page first, or add a made-up query to the address.

Keep the 3D canvas opaque (`backdrop` in `materials.js`). On a see-through canvas, the owner's Mac did not draw the skin and the rings, because they only add light.
