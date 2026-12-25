// Lists every narration line for the public page as JSON. Used by scripts/build-voice.py and scripts/test.mjs.
import { build } from '../src/model.js';
import { lines, mark } from '../src/narration.js';
import male from '../src/sample-report.js';
import female from '../src/sample-report-female.js';
export const all = Object.entries({ male, female }).flatMap(([body, r]) => lines(build(r)).map((l) => ({ body, ...l, mark: mark(l.text) })));
if (process.argv[1]?.endsWith('voice-text.mjs')) console.log(JSON.stringify(all));
