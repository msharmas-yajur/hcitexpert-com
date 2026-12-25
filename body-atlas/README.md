# Body Atlas

Source for https://hcitexpert.com/body-atlas/: a lab report as a guided 3D tour of the body.

- `src/library.js`: plain-English explanations and sources for each test. No patient data.
- `src/sample-report.js`: the fictional report shown on the public page.
- `src/app.js`, `scene.js`, `materials.js`, `model.js`: panel, 3D scene, textures, range logic.
- `scripts/build-anatomy.mjs`: makes `assets/body-atlas/anatomy.glb` from the open-anatomy-3d package.

```
npm install
npm run anatomy   # only when the anatomy changes
npm run build     # writes assets/body-atlas/
node scripts/test.mjs <page url> [desktop|phone|flat]
```

A private offline file, from a report with the same shape as `sample-report.js`:

```
node scripts/build.mjs --report /private/report.js --out /private/BodyAtlas.html
```

This repository is public. Never commit a real report, a photo or a private `BodyAtlas.html`. The build refuses to write a private file inside the repository.

Anatomy: BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0. Modified by open-anatomy-3d and Body Atlas.
