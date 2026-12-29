// SPDX-License-Identifier: CERN-OHL-S-2.0
// Drive it yourself: the reader is the robot driver. The idea comes from Menlo Drive, the maker's own simulator
// (https://drive.menlo.ai/). Nothing here is taken from it: this is a small animation of our own, not a physics model.
import * as THREE from 'three';
import { person, cart } from './people.js';
import { JOBS, W, D, FL, FR, flatRing } from './places.js';
import { clamp, smooth } from './robot.js';

const SPEED = 0.4, BACK = 0.25, TURN = 1.0, R = 0.24, BODY = 0.22, RAD = Math.PI / 180, UP = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(); // metres, seconds, radians
const wards = [[-2.42, -1.98, -0.42, 0.82], [-1.23, -0.27, -1.75, 0.45], [0.52, 1.48, -1.75, 0.45]]; // shelves and two beds: x from, x to, z from, z to

// people: name: [kind, x, z, facing]. solid: boxes nobody walks through. goal: x, z, how near.
export const DRIVES = {
  bring: { room: 'linen', start: [-1.0, 1.25, 90], goal: [1.5, 0.85, 0.4], face: 90, solid: wards, labels: [['Porter', 'store'], ['You, the robot driver', 'you'], ['Nurse', 'nurse'], ['Patient', 'walker']],
    people: { store: ['porter', -1.82, 0.98, 75], you: ['driver', ...FL], nurse: ['nurse', 2.15, 0.85, -90], walker: ['patient', 0.12, -1.35, 0] }, hello: 'Take the linen to the nurse. A patient is walking about, so keep your distance.' },
  way: { room: 'clear', start: [-1.5, 0.75, 90], goal: [1.0, -1.15, 0.42], solid: [[-2.6, 0.41, -1.95, -0.49], [1.59, 2.6, -1.95, -0.49]], labels: [['Emergency team', 'n1'], ['You, the robot driver', 'you']], alarm: 1.5, team: 17,
    people: { you: ['driver', ...FR], n1: ['nurse', -9, 0.3, 90], n2: ['doctor', -9, 1.2, 90], cart: ['cart', -9, 0.75, 90] }, hello: 'An alarm is sounding. Get the robot into the alcove before the team comes through.' },
  stop: { room: 'linen', start: [-0.95, 0.95, 90], solid: wards, labels: [['You, the robot driver', 'you'], ['Nurse', 'nurse']],
    people: { you: ['driver', ...FL], nurse: ['nurse', 2.15, 0.85, -90] }, hello: 'Walk a few steps, then press Stop.' },
};

export class Drive {
  constructor(id) {
    const d = DRIVES[id]; this.d = d; this.id = id; this.g = new THREE.Group(); this.a = {}; this.home = {};
    for (const o of JOBS[d.room].build()) this.g.add(o);
    for (const n in d.people) { const [kind, x, z, f] = d.people[n], o = kind === 'cart' ? cart() : person(kind); this.home[n] = [x, z, f * RAD]; this.a[n] = o; this.g.add(o); }
    if (d.goal) { this.ring = new THREE.Group(); this.ring.add(flatRing(0, d.goal[2], '#17b865', 0.25), flatRing(d.goal[2] - 0.035, d.goal[2], '#0f9a53', 0.95)); this.ring.position.set(d.goal[0], 0.01, d.goal[1]); this.g.add(this.ring); }
    this.near = flatRing(0.56, 0.6, '#d9472b', 0.8); this.g.add(this.near); this.thing = JOBS[d.room].thing(); this.g.add(this.thing); this.reset();
  }
  reset() { const [x, z, f] = this.d.start; Object.assign(this, { x, z, h: f * RAD, v: 0, w: 0, t: 0, dist: 0, limp: 0, down: false, won: 0, late: 0, close: 0, say: this.d.hello, mood: '', wx: 0, moved: 0 }); for (const n in this.home) { const [hx, hz, hf] = this.home[n]; this.a[n].position.set(hx, 0, hz); this.a[n].rotation.y = hf; } this.tell(this.d.hello); }
  tell(text, mood = '') { this.say = text; this.mood = mood; }
  stop() { if (this.down) return; this.down = true; this.v = this.w = 0; this.tell('It went limp. Stopping Asimov 1 does not hold it up, so it can fall. Two people lift it, with the power off.', 'bad'); }
  hits(x, z) {
    if (Math.abs(x) > W / 2 - R - 0.04 || z > D / 2 - R || z < -D / 2 + R) return 'wall';
    for (const [a, b, c, e] of this.d.solid) if (x > a - R && x < b + R && z > c - R && z < e + R) return 'wall';
    for (const n in this.a) { const p = this.a[n].position; if (Math.hypot(p.x - x, p.z - z) < R + BODY) return n; } return null;
  }
  /** one frame: input.f and input.t from -1 to 1 (forward, left) */
  step(dt, input, bot) {
    const d = this.d, S = bot.S; this.t += dt; let bump = null;
    if (!this.down) {
      const go = input.f > 0 ? input.f * SPEED : input.f * BACK, k = 1 - Math.exp(-dt * 5); this.v += (go - this.v) * k; this.w += (input.t * TURN - this.w) * k; if (Math.abs(this.v) < 0.004 && !go) this.v = 0; if (Math.abs(this.w) < 0.008 && !input.t) this.w = 0;
      this.h += this.w * dt; const nx = this.x + Math.sin(this.h) * this.v * dt, nz = this.z + Math.cos(this.h) * this.v * dt; bump = this.v ? this.hits(nx, nz) : null;
      if (!bump) { this.x = nx; this.z = nz; } else if (!this.hits(nx, this.z)) this.x = nx; else if (!this.hits(this.x, nz)) this.z = nz; else this.v *= 0.4;
      this.dist += (this.v + Math.abs(this.w) * 0.1) * dt; this.moved += Math.abs(this.v) * dt;
    }
    this.limp += ((this.down ? 1 : 0) - this.limp) * (1 - Math.exp(-dt * 3.4));
    this.people(dt);
    let gap = 9, who = null; for (const n in this.a) { if (n === 'you' || (n === 'nurse' && d.goal)) continue; const p = this.a[n].position, q = Math.hypot(p.x - this.x, p.z - this.z) - BODY; if (q < gap) { gap = q; who = n; } } this.gap = gap; this.near.position.set(this.x, 0.014, this.z); this.near.visible = gap < 0.6 && !this.down && who !== 'store';
    if (this.near.visible && !this.won) { if (!this.close) { this.close = 1; this.tell('Too close. Stop, and let them go past.', 'bad'); } } else if (this.close) { this.close = 0; if (!this.won) this.tell(d.hello); }
    if (bump === 'wall' && !this.close && !this.won) { this.tell('Something is in the way. Back up a little, then turn.', 'bad'); this.bumped = this.t; } else if (this.bumped && this.t - this.bumped > 2.5) { this.bumped = 0; if (!this.won && !this.close && !this.down) this.tell(d.hello); }
    if (d.goal && !this.won && !this.down && Math.hypot(this.x - d.goal[0], this.z - d.goal[1]) < d.goal[2]) {
      const off = d.face == null ? 0 : Math.abs(Math.atan2(Math.sin(this.h - d.face * RAD), Math.cos(this.h - d.face * RAD))); if (off > 0.9) { if (!this.bumped) this.tell('Nearly. Turn to face the nurse.'); } else { this.won = this.t; this.tell(d.team ? 'Clear. The team can pass, and the robot waits here.' : 'Delivered. The nurse takes the linen and makes the bed.', 'good'); }
    }
    this.pose(bot);
  }
  people(dt) {
    const a = this.a, t = this.t;
    if (a.walker) { const u = 0.5 - 0.5 * Math.cos(this.wx * 0.36), z = -1.35 + 2.5 * u, ahead = Math.hypot(a.walker.position.x - this.x, z - this.z); if (ahead > 0.62 || this.down) this.wx += dt; a.walker.position.z = z; a.walker.position.y = ahead > 0.62 ? 0.02 * Math.abs(Math.sin(this.wx * 5)) : 0; a.walker.rotation.y += ((Math.sin(this.wx * 0.36) >= 0 ? 0 : Math.PI) - a.walker.rotation.y) * (1 - Math.exp(-dt * 5)); }
    if (this.d.team) {
      if (t > this.d.team || this.late) { const x = a.cart.position.x < -5 ? -3 : a.cart.position.x, block = this.z > -0.55 && this.x > x && this.x - x < 1.0; if (!block) { const n = Math.min(3.6, x + 0.95 * dt); a.cart.position.x = n; a.n1.position.x = n - 0.35; a.n2.position.x = n - 0.8; } else if (!this.late) { this.late = 1; this.won = this.won || t; this.tell('The team had to stop for the robot. On a real ward, that could cost time a patient does not have.', 'bad'); } }
      for (const n of ['n1', 'n2', 'cart']) a[n].visible = Math.abs(a[n].position.x) < W / 2 - 0.12;
    }
  }
  pose(bot) {
    const S = bot.S, r = bot.root, k = smooth(this.limp), given = this.won && this.d.face != null ? smooth((this.t - this.won - 0.3) / 0.9) : 0; r.rotation.order = 'YXZ'; r.position.set(this.x, 0.1 * k, this.z); r.rotation.set(1.42 * k, this.h, 0);
    Object.assign(S, { dist: this.dist, go: clamp(Math.abs(this.v) / 0.32 + Math.abs(this.w) * 0.3), grip: 1 - k, tray: 1, point: 0, lean: 0, nod: 0.25 * k, yaw: clamp(this.w * 0.3, -0.35, 0.35) }); bot.S.limp = k;
    const th = this.thing; th.position.copy(bot.holdAt()).applyAxisAngle(UP, this.h); th.position.x += this.x; th.position.z += this.z; th.rotation.y = this.h; if (k > 0) { th.position.y *= 1 - k; th.position.x += Math.sin(this.h) * 0.75 * k; th.position.z += Math.cos(this.h) * 0.75 * k; } if (given > 0) { const n = this.a.nurse; v.set(0, 0.95, 0.31).applyAxisAngle(UP, n.rotation.y).add(n.position); th.position.lerp(v, given); }
  }
}
