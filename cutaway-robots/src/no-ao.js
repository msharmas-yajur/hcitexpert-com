// cutaway's stages add a contact-shading pass, three/addons/postprocessing/GTAOPass.js. The reviewed three.js 0.188.0
// no longer has that file, so the build puts this empty pass in its place: the robots look the same, only the soft
// dark lines where parts meet are missing.
import {Pass} from 'three/addons/postprocessing/Pass.js';
export class GTAOPass extends Pass {
  constructor() { super(); this.needsSwap = false; this.enabled = false; }
  updateGtaoMaterial() {}
  updatePdMaterial() {}
  render() {}
}
GTAOPass.OUTPUT = {Default: 0};
