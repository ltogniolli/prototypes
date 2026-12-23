// The diorama: terrain, factories, units and effects. Everything is generated here.
import { NODES, ROADS, FACTIONS, ADJ, HUB, R } from './shared/rules.js';
import { Geo } from './gl.js';

const lin = c => c.map(v => v ** 2.2);
export const TINT = [...FACTIONS.map(f => lin(f.color)), lin([0.62, 0.58, 0.5])]; // last = militia
const tint = o => TINT[o < 0 ? 4 : o];
export const GOOD_CSS = ['#a9b8c9', '#f0c23c', '#8fd19a', '#6fc3f7', '#ff7a5c', '#c3a6e8', '#f4f1e6'];
const hex = h => lin([1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));
const GOOD = GOOD_CSS.map(hex);

const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j);
  return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
}
let seed = 9;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

function roadDist(x, z) {
  let m = 1e9;
  for (const [a, b] of ROADS) {
    const A = NODES[a], B = NODES[b], dx = B.x - A.x, dz = B.z - A.z;
    const t = Math.min(1, Math.max(0, ((x - A.x) * dx + (z - A.z) * dz) / (dx * dx + dz * dz)));
    m = Math.min(m, Math.hypot(x - A.x - dx * t, z - A.z - dz * t));
  }
  return m;
}
const nodeDist = (x, z) => { let m = 1e9; NODES.forEach((n, i) => { m = Math.min(m, Math.hypot(x - n.x, z - n.z) - (i < 4 ? 13 : i === HUB ? 9 : 6)); }); return m; };
export function height(x, z) {
  const flat = smooth(2, 9, roadDist(x, z)) * smooth(0, 6, nodeDist(x, z));
  if (flat === 0) return 0;
  const n = noise(x * 0.085 + 7, z * 0.085) * 0.7 + noise(x * 0.21, z * 0.21 + 3) * 0.3;
  return flat * (Math.max(0, n - 0.22) * 11 + noise(x * 0.7, z * 0.7) * 0.5);
}
const HOME_YAW = [0, 1, 2, 3].map(i => Math.atan2(-NODES[i].x, -NODES[i].z));
const local = (i, x, z) => { const c = Math.cos(HOME_YAW[i]), s = Math.sin(HOME_YAW[i]); return [NODES[i].x + x * c + z * s, NODES[i].z - x * s + z * c]; };
// Free side of a province, away from its roads, for the outpost.
const OUTPOST = NODES.map((n, i) => {
  let best = 0, gap = -1;
  for (let k = 0; k < 48; k++) {
    const a = k / 48 * 6.2832, g = Math.min(...ADJ[i].map(j => { const d = Math.abs(a - Math.atan2(NODES[j].z - n.z, NODES[j].x - n.x)) % 6.2832; return Math.min(d, 6.2832 - d); }));
    if (g > gap + 1e-6) { gap = g; best = a; }
  }
  return [n.x + Math.cos(best) * 3.9, n.z + Math.sin(best) * 3.9];
});

const C = {
  brick: lin([0.52, 0.31, 0.25]), dark: lin([0.24, 0.23, 0.25]), iron: lin([0.42, 0.43, 0.47]), roof: lin([0.33, 0.30, 0.32]), conc: lin([0.60, 0.56, 0.50]),
  wood: lin([0.50, 0.36, 0.23]), copper: lin([0.80, 0.47, 0.29]), brass: lin([0.83, 0.64, 0.30]), cream: lin([0.80, 0.73, 0.58]), pine: lin([0.22, 0.33, 0.20]), rock: lin([0.47, 0.44, 0.43]),
  win: [1.0, 0.62, 0.22], hot: [1.0, 0.34, 0.07], ether: [0.22, 0.65, 1.0], sand: lin([0.66, 0.56, 0.39]), white: [1, 1, 1],
};
const TI = { t: 1, g: 0.3 };

function chimney(g, x, z, r, h, y = 0) {
  g.cyl(x, y, z, r, r * 0.72, h, C.brick, { n: 12 }).cyl(x, y + h - 0.5, z, r * 0.9, r * 0.9, 0.35, C.white, { n: 12, ...TI }).cyl(x, y + h, z, r * 0.6, r * 0.6, 0.06, C.hot, { n: 10, e: 1.6 });
}
function windows(g, x, y, z, w, n, face = 1) { // glowing panes on a z-facing wall
  for (let i = 0; i < n; i++) g.box(x - w / 2 + (i + 0.5) * w / n, y, z, w / n * 0.62, 0.75, 0.08, C.win, { e: 1.9 });
}
function sawHall(g, x, z, w, d, h) {
  g.box(x, 0, z, w, h, d, C.brick).box(x, h, z, w + 0.3, 0.25, d + 0.3, C.white, TI).box(x, 0, z, w + 0.35, 0.5, d + 0.35, C.conc);
  const n = Math.round(w / 1.8), s = w / n;
  for (let i = 0; i < n; i++) {
    const a = x - w / 2 + i * s, b = a + s, y = h + 0.25, z0 = z - d / 2, z1 = z + d / 2, t = y + 1.25;
    g.quad([a, y, z1], [b, y, z1], [a, t, z1], [a, t, z1], C.brick); g.quad([b, y, z0], [a, y, z0], [a, t, z0], [a, t, z0], C.brick);
    g.quad([a, t, z1], [b, y, z1], [b, y, z0], [a, t, z0], C.roof, 0, 0.35);
    g.quad([a, y, z0], [a, y, z1], [a, t, z1], [a, t, z0], C.win, 0.85, 0.6);
  }
  windows(g, x, h * 0.42, z + d / 2 + 0.03, w * 0.9, n + 1);
}

// Chimney tops (local) that emit smoke, and the glow of each works.
const STACKS = [[[-6.3, 10.6, -6], [-4.4, 9, -8]], [[5.6, 8.6, -7]], [[6.2, 9.4, -6.2], [4.6, 7.8, -8]], [[-5.6, 8.8, -7.6]]];
const GLOW = [[1, 0.36, 0.08], [1, 0.66, 0.2], [1, 0.72, 0.4], [0.25, 0.6, 1]];

function factory(g, i) {
  g.at(NODES[i].x, 0, NODES[i].z, HOME_YAW[i]);
  g.box(0, 0, -5.5, 19, 0.18, 10.5, C.conc).box(4.6, 0, 1.6, 4.6, 0.55, 2.6, C.wood).box(-4.6, 0, 1.6, 4.6, 0.55, 3.0, C.conc);
  g.box(4.6, 2.3, -0.1, 5, 0.15, 1.5, C.white, TI); for (const x of [2.5, 6.7]) g.box(x, 0, 0.5, 0.18, 2.3, 0.18, C.dark);
  for (const x of [-9.2, 9.2]) for (let k = 0; k < 5; k++) g.box(x, 0, -9.6 + k * 2.2, 0.25, 1.1, 1.9, C.conc);
  for (const x of [-2.1, 2.1]) g.box(x, 0, 3.6, 0.55, 3, 0.55, C.brick).box(x, 3, 3.6, 0.7, 0.3, 0.7, C.white, TI).box(x, 3.3, 3.6, 0.35, 0.4, 0.35, C.win, { e: 3 });
  if (i === 0) { // foundry: blast furnace and a river of hot metal
    sawHall(g, 1.5, -6, 9, 5.5, 3.6); chimney(g, -6.3, -6, 0.95, 10.4); chimney(g, -4.4, -8, 0.75, 8.8);
    g.cyl(-6, 0, -2.6, 1.9, 1.5, 3.4, C.iron, { n: 14, g: 0.6 }).cyl(-6, 3.4, -2.6, 1.5, 0.8, 1.7, C.dark, { n: 14, g: 0.5 }).cyl(-6, 5.1, -2.6, 0.62, 0.62, 0.1, C.hot, { e: 6 });
    for (const y of [0.9, 2.1, 3.2]) g.cyl(-6, y, -2.6, 1.95 - y * 0.1, 1.95 - y * 0.1, 0.18, C.brass, { n: 14, g: 0.8 });
    g.box(-4, 0.25, -2.6, 2.6, 0.12, 0.42, C.hot, { e: 5 }).box(-2.6, 0.25, -1.9, 0.42, 0.12, 1.8, C.hot, { e: 5 });
  } else if (i === 1) { // powder mill: silos behind blast walls
    sawHall(g, -3, -6.4, 7, 4.6, 3);
    for (const [x, z, r, h] of [[2.6, -7.6, 1.35, 5], [5.6, -7, 1.35, 6], [4.2, -4.4, 1.2, 4]]) {
      g.cyl(x, 0, z, r, r, h, C.cream, { n: 14, g: 0.35 }).cyl(x, h - 0.6, z, r + 0.05, r + 0.05, 0.4, C.white, { n: 14, ...TI }).dome(x, h, z, r, C.brass, { sy: 0.8, g: 0.8 });
      g.cyl(x, 0.9, z, r + 0.06, r + 0.06, 0.16, C.dark, { n: 14 });
    }
    g.box(0.9, 4.2, -7.3, 5.2, 0.35, 0.5, C.iron, { g: 0.5 }); chimney(g, 5.6, -7, 0.5, 2.4, 6.4);
    for (let k = 0; k < 6; k++) g.cyl(-7.6 + (k % 3) * 0.9, 0.18, -2.8 + Math.floor(k / 3), 0.36, 0.36, 0.9, C.white, { n: 8, ...TI });
  } else if (i === 2) { // loomworks: long halls, drying lines and bolts of cloth
    sawHall(g, -3, -4.6, 9, 3.4, 2.7); sawHall(g, -3, -8.6, 9, 3.2, 3.3); chimney(g, 6.2, -6.2, 0.8, 9.2); chimney(g, 4.6, -8, 0.6, 7.6);
    for (let k = 0; k < 4; k++) g.box(3.4 + k * 1.35, 0.2, -3.2, 0.1, 2.1, 0.1, C.wood).box(4.05 + k * 1.35 - (k === 3 ? 9 : 0), 0.8, -3.2, 1.1, 1.3, 0.06, k % 2 ? C.cream : C.white, k % 2 ? {} : TI);
    for (let k = 0; k < 3; k++) g.barrel(-7 + k * 1.2, 0.7, -1.7, 0.5, 1.5, k % 2 ? C.cream : C.white, 'z', k % 2 ? {} : TI);
  } else { // distillery: copper stills, glowing sight glasses
    sawHall(g, 3.6, -6.6, 7.2, 5, 3.2); chimney(g, -5.6, -7.6, 0.7, 8.6);
    for (const [x, z, r] of [[-6, -3.8, 1.7], [-2.4, -5, 1.45], [-2.8, -8.2, 1.2]]) {
      g.cyl(x, 0, z, r * 0.8, r, 1, C.dark, { n: 14 }).cyl(x, 1, z, r, r, r * 0.8, C.copper, { n: 16, g: 0.95 }).dome(x, 1 + r * 0.8, z, r, C.copper, { n: 16, g: 0.95 }).cyl(x, 1 + r * 1.7, z, r * 0.24, r * 0.12, 1.5, C.copper, { n: 8, g: 0.95 });
      g.cyl(x, 1.25, z, r + 0.05, r + 0.05, 0.28, C.ether, { n: 16, e: 3.2 });
    }
    g.box(-4.3, 3.6, -4.4, 4, 0.18, 0.18, C.copper, { g: 0.9, yaw: 0.3 }).box(-2.6, 3.9, -6.6, 0.18, 0.18, 3.4, C.copper, { g: 0.9 });
  }
}

function exchange(g) {
  g.at(0, 0, 0);
  g.cyl(0, 0, 0, 6.6, 6.4, 0.12, C.conc, { n: 28 });
  for (let k = 0; k < 4; k++) {
    g.at(0, 0, 0, k * Math.PI / 2);
    g.box(0, 0, 4.4, 4.4, 2.5, 2, C.cream).box(0, 2.5, 4.4, 4.7, 0.25, 2.3, C.brass, { g: 0.8 }).box(0, 2.75, 4.4, 4.2, 1, 1.8, C.roof, { top: 0.5, g: 0.4 });
    for (let j = 0; j < 5; j++) g.box(-1.8 + j * 0.9, 0.2, 5.45, 0.24, 2.2, 0.24, C.cream);
    windows(g, 0, 1, 3.36, 3.6, 4); g.box(0, 0, 1.75, 0.8, 4.6, 0.55, C.cream, { topZ: 0.8 });
  }
  g.at(0, 0, 0);
  g.cyl(0, 4.4, 0, 2.5, 2.4, 0.5, C.brass, { n: 16, g: 0.85 }).cyl(0, 4.9, 0, 1.9, 1.8, 2.1, C.cream, { n: 16 }).cyl(0, 5.5, 0, 1.95, 1.9, 0.7, C.win, { n: 16, e: 1.2 });
  g.cyl(0, 7, 0, 2.15, 2.1, 0.3, C.brass, { n: 16, g: 0.85 }).dome(0, 7.3, 0, 1.9, C.brass, { n: 16, g: 0.95, rings: 5 }).cyl(0, 9.1, 0, 0.16, 0.03, 1.9, C.brass, { n: 6, g: 0.9 });
}

function scenery(g) {
  for (let i = 4; i < HUB; i++) {
    const [x, z] = OUTPOST[i], n = NODES[i];
    g.at(x, 0, z, Math.atan2(n.x - x, n.z - z));
    for (const a of [-0.6, 0.6]) for (const b of [-0.6, 0.6]) g.box(a, 0, b, 0.16, 2.6, 0.16, C.wood, { top: 0.8 });
    g.box(0, 2.5, 0, 1.9, 0.18, 1.9, C.wood).box(0, 2.7, 0.85, 1.9, 0.5, 0.1, C.sand).box(0, 3.9, 0, 2.1, 0.7, 2.1, C.roof, { top: 0.15 });
    for (const a of [-0.8, 0.8]) for (const b of [-0.8, 0.8]) g.box(a, 2.7, b, 0.12, 1.25, 0.12, C.wood);
    g.box(0, 3.1, 0, 0.3, 0.3, 0.3, C.win, { e: 3 }).cyl(1.6, 0, 0, 0.09, 0.06, 6.4, C.dark, { n: 6 });
    g.box(-2.3, 0, 0.2, 1.7, 1.1, 1.5, C.sand, { top: 0.12, topZ: 1 });
    g.at(n.x, 0, n.z);
    for (let k = 0; k < 22; k++) { // sandbag arcs, open where roads enter
      const a = k / 22 * 6.2832, px = Math.cos(a) * 5.4, pz = Math.sin(a) * 5.4;
      if (roadDist(n.x + px, n.z + pz) > 2) for (let r = 0; r < 2; r++) g.box(px, r * 0.32, pz, 0.45, 0.32, 1.35 - r * 0.3, C.sand, { yaw: -a, top: 0.85 });
    }
  }
  for (let k = 0; k < 2600; k++) {
    const x = rnd() * 97 - 48.5, z = rnd() * 97 - 48.5, rd = roadDist(x, z), nd = nodeDist(x, z);
    if (rd < 2.6 || nd < 0.6) continue;
    const y = height(x, z) - 0.1, inner = Math.hypot(x, z), s = 0.7 + rnd() * 0.7;
    g.at(x, y, z, rnd() * 6.28);
    if (inner < 24) { // no man's land: stumps, wire, tank traps
      if (rnd() < 0.10) { g.cyl(0, 0, 0, 0.14 * s, 0.05, 1.7 * s, C.dark, { n: 5 }); g.box(0.25, 0.9 * s, 0, 0.6, 0.07, 0.07, C.dark); }
      else if (rnd() < 0.05) for (const a of [0, 1, 2]) g.box(0, 0.3, 0, 0.12, 0.12, 1.5, C.iron, { yaw: a * 1.05 });
      else if (rnd() < 0.03) for (let j = 0; j < 4; j++) g.box(j * 0.8, 0, 0, 0.07, 0.8, 0.07, C.dark).box(j * 0.8 + 0.4, 0.55, 0, 0.8, 0.03, 0.03, C.iron);
    } else if (noise(x * 0.12 + 40, z * 0.12) > 0.5 && rnd() < 0.62) {
      const p = C.pine.map(v => v * (0.75 + rnd() * 0.6));
      g.cyl(0, 0, 0, 0.13 * s, 0.1 * s, 0.6 * s, C.wood, { n: 5, cap: false }).cyl(0, 0.45 * s, 0, 0.85 * s, 0, 1.35 * s, p, { n: 7 }).cyl(0, 1.15 * s, 0, 0.62 * s, 0, 1.25 * s, p, { n: 7 });
    } else if (rnd() < 0.05) g.box(0, 0, 0, 1.1 * s, 0.7 * s, 0.9 * s, C.rock, { top: 0.55 });
  }
}

function table(g) {
  g.at(0, 0, 0);
  const strata = [lin([0.36, 0.27, 0.19]), lin([0.28, 0.21, 0.17]), lin([0.40, 0.33, 0.27])];
  for (let s = 0; s < 4; s++) {
    const P = (u, y) => [[u, y, 50], [50, y, -u], [-u, y, -50], [-50, y, u]][s];
    for (let k = 0; k < 80; k++) {
      const a = -50 + k * 1.25, b = a + 1.25, pa = P(a, 0), pb = P(b, 0), ha = height(pa[0], pa[2]), hb = height(pb[0], pb[2]);
      const cut = [[ha, hb], [-0.7, -0.6], [-2.1, -2], [-4, -4]];
      for (let j = 0; j < 3; j++) g.quad(P(a, cut[j + 1][0]), P(b, cut[j + 1][1]), P(b, cut[j][1]), P(a, cut[j][0]), strata[j].map(v => v * 2.2));
    }
    g.at(0, 0, 0, s * Math.PI / 2);
    g.box(0, -4.4, 51.6, 106.4, 2.6, 3.2, C.wood, { g: 0.6 }).box(0, -1.85, 51.6, 104, 0.12, 0.5, C.brass, { g: 0.95 }).box(51.6, -4.4, 51.6, 3.8, 3.2, 3.8, C.brass, { g: 0.95 });
    g.at(0, 0, 0);
  }
  for (let k = -11; k < 11; k++) { const v = 0.35 + hash(k, 3) * 0.3; g.box(k * 18 + 9, -5.4, 0, 17.8, 1, 460, C.wood.map(c => c * v * 1.6), { g: 0.55 }); }
  // Life-size clutter around the model sells the tabletop scale.
  for (const [x, z, n] of [[66, 30, 7], [72, 35, 4], [67, 39, 2], [-68, -36, 5], [30, -68, 6], [-40, 67, 5]]) for (let k = 0; k < n; k++)
    g.cyl(x + hash(k, x) * 0.8, -4.4 + k * 0.9, z + hash(z, k) * 0.8, 3.4, 3.4, 0.8, C.brass, { n: 24, g: 1 });
  for (const [x, z, a] of [[66, -14, 0.4], [-66, 22, -0.5]]) g.at(x, -3, z, a).barrel(0, 0, 0, 1.4, 34, a > 0 ? C.brick : lin([0.2, 0.3, 0.42]), 'z', { n: 6, g: 0.6 }).barrel(0, 0, 20, 1.4, 6, C.cream, 'z', { n: 6, r1: 0.35 });
  for (let k = 0; k < 3; k++) g.at(-16 + k * 7, -4.4, 66 + k, 0).cyl(0, 0, 0, 2.1, 2.1, 9, C.brass, { n: 18, g: 1 }).cyl(0, 9, 0, 1.7, 0.2, 5, C.copper, { n: 18, g: 0.9 });
}

function units(E) {
  const M = (name, f) => { const g = new Geo(); f(g); E.mesh(name, g.v, { dynamic: true }); };
  M('truck', g => {
    g.box(0, 0.35, -0.1, 1.05, 0.25, 2.7, C.dark).box(0, 0.6, 0.72, 1.05, 0.85, 0.8, C.white, TI).box(0, 0.98, 1.13, 0.85, 0.36, 0.05, C.win, { e: 0.5, g: 0.9 }).box(0, 0.55, 1.35, 0.8, 0.45, 0.6, C.white, TI);
    for (const x of [-0.3, 0.3]) g.box(x, 0.68, 1.66, 0.17, 0.17, 0.06, C.win, { e: 7 });
    for (const z of [1.2, -0.45, -1.05]) for (const x of [-0.52, 0.52]) g.barrel(x, 0.3, z, 0.3, 0.2, C.dark, 'x', { n: 8 });
    for (const x of [-0.5, 0.5]) g.box(x, 0.6, -0.65, 0.06, 0.35, 1.6, C.wood);
  });
  M('crate', g => { g.box(0, 0, 0, 0.86, 0.74, 0.86, C.white, { t: 1, e: 0.3 }).box(0, 0, 0, 0.92, 0.11, 0.92, C.wood).box(0, 0.74, 0, 0.16, 0.03, 0.86, C.wood); for (const x of [-0.42, 0.42]) for (const z of [-0.42, 0.42]) g.box(x, 0, z, 0.12, 0.7, 0.12, C.wood); });
  M('man', g => { g.box(-0.1, 0, 0, 0.13, 0.32, 0.16, C.dark).box(0.1, 0, 0, 0.13, 0.32, 0.16, C.dark).box(0, 0.3, 0, 0.42, 0.45, 0.26, C.white, { t: 1, top: 0.85 }).box(0, 0.75, 0, 0.2, 0.18, 0.2, C.sand).cyl(0, 0.88, 0, 0.2, 0.1, 0.14, C.white, { n: 7, ...TI }); });
  M('rifle', g => g.box(0.2, 0.52, 0.28, 0.07, 0.08, 0.85, C.dark, { g: 0.7 }).box(0.2, 0.58, 0.72, 0.03, 0.03, 0.3, C.iron, { g: 0.9 }));
  M('plate', g => g.box(0, 0.28, 0.17, 0.5, 0.52, 0.09, C.iron, { g: 1, top: 0.85 }));
  M('medic', g => { g.cyl(0, 0, 0, 0.03, 0.03, 1.7, C.dark, { n: 4 }).box(0, 1.2, 0, 0.62, 0.5, 0.05, C.white, { e: 0.35 }).box(0, 1.27, 0, 0.12, 0.36, 0.09, [0.8, 0.03, 0.03], { e: 0.8 }).box(0, 1.39, 0, 0.36, 0.12, 0.09, [0.8, 0.03, 0.03], { e: 0.8 }); });
  M('flag', g => { for (let k = 0; k < 6; k++) { const a = k * 0.4, b = a + 0.4, q = [[a, 0, 0], [b, 0, 0], [b, 1.35, 0], [a, 1.35, 0]]; g.quad(...q, [0.7, 0.7, 0.7], 0.12, 0.1, 1); g.quad(q[3], q[2], q[1], q[0], [0.7, 0.7, 0.7], 0.12, 0.1, 1); } });
  M('gear', g => { g.barrel(0, 0, 0, 1.0, 0.3, C.brass, 'z', { n: 16, g: 0.9 }).barrel(0, 0, 0, 0.35, 0.44, C.dark, 'z', { n: 8 }); for (let k = 0; k < 10; k++) { const a = k * 0.6283; g.barrel(Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0, 0.2, 0.3, C.brass, 'z', { n: 4, g: 0.9 }); } });
  M('airship', g => {
    for (const s of [1, -1]) { let r = 1.3; for (const [z0, z1, r1] of [[0, 1.6, 1.12], [1.6, 2.7, 0.7], [2.7, 3.2, 0.12]]) { g.barrel(0, 0, s * (z0 + z1) / 2, s > 0 ? r : r1, z1 - z0, C.cream, 'z', { n: 12, r1: s > 0 ? r1 : r, g: 0.3 }); r = r1; } }
    g.barrel(0, 0, 0, 1.33, 0.5, C.dark, 'z', { n: 12 }).box(0, -1.9, 0.2, 0.7, 0.55, 1.7, C.dark).box(0, -1.7, 1.06, 0.5, 0.25, 0.04, C.win, { e: 5 }).box(0, -0.7, -2.7, 0.1, 1.4, 0.9, C.dark).box(0, -0.05, -2.7, 1.9, 0.1, 0.9, C.dark);
  });
}

const N = 512, MAXP = 1800;
export class World {
  constructor(engine) {
    this.E = engine;
    this.p = new Float32Array(MAXP * 12); this.parts = [];
    this.own = new Float32Array(52); this.fx = new Float32Array(52); this.men = new Map(); this.head = new Map(); this.shake = 0; this.spin = [0, 0, 0, 0]; this.flash = [];
    this.bake(); this.load();
  }
  bake() { // ground distance fields: road, mud, province border, terrain flags
    const map = this.map = new Uint8Array(N * N * 4), ids = this.ids = new Uint8Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = (i + 0.5) / N * 100 - 50, z = (j + 0.5) / N * 100 - 50, o = j * N + i;
      let a = 1e9, b = 1e9, id = 0;
      const wx = x + (noise(x * 0.2, z * 0.2) - 0.5) * 5, wz = z + (noise(x * 0.2 + 9, z * 0.2) - 0.5) * 5;
      for (let n = 0; n < NODES.length; n++) { const d = Math.hypot(wx - NODES[n].x, wz - NODES[n].z); if (d < a) { b = a; a = d; id = n; } else if (d < b) b = d; }
      map[o * 4] = Math.min(255, roadDist(x, z) / 16 * 255);
      map[o * 4 + 1] = smooth(30, 8, Math.hypot(x, z)) * 255 + 0 || smooth(3, -4, nodeDist(x, z)) * 200;
      map[o * 4 + 2] = Math.min(255, (b - a) / 2 / 8 * 255);
      ids[o] = id;
    }
    const n = 160, v = this.gv = [], idx = this.gi = new Uint32Array(n * n * 6);
    let k = 0;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const x = i / n * 100 - 50, z = j / n * 100 - 50, e = 0.4, dx = height(x + e, z) - height(x - e, z), dz = height(x, z + e) - height(x, z - e), l = Math.hypot(dx, 2 * e, dz);
      v.push(x, height(x, z), z, -dx / l, 2 * e / l, -dz / l);
      if (i < n && j < n) { const a = j * (n + 1) + i; idx.set([a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2], k); k += 6; }
    }
  }
  load() { // also called again after a lost GPU context
    const E = this.E, g = new Geo(); seed = 9;
    for (let i = 0; i < 4; i++) { const f = new Geo(); factory(f, i); for (let k = 0; k < f.v.length; k += 12) if (f.v[k + 11] > 0) { const s = 0.35 + f.v[k + 7]; for (let c = 0; c < 3; c++) f.v[k + 6 + c] = TINT[i][c] * s; f.v[k + 11] = 0; } for (const x of f.v) g.v.push(x); }
    exchange(g); scenery(g); table(g);
    E.mesh('static', g.v);
    E.mesh('ground', this.gv, { stride: 6, index: this.gi });
    E.groundMaps(this.map, this.ids, N);
    units(E);
  }

  spawn(x, y, z, vx, vy, vz, life, s0, s1, r, g, b, a, grav = 0) {
    if (this.parts.length < MAXP) this.parts.push({ x, y, z, vx, vy, vz, life, max: life, s0, s1, r, g, b, a, grav, rot: Math.random() * 6 });
  }
  boom(x, y, z, k = 1) {
    this.flash.push({ x, y: y + 1.5, z, r: 13 * k, c: [9, 4.2, 1.2], life: 0.35, max: 0.35 });
    for (let i = 0; i < 14 * k; i++) { const a = Math.random() * 6.28, s = 2 + Math.random() * 5; this.spawn(x, y + 0.3, z, Math.cos(a) * s, 3 + Math.random() * 6, Math.sin(a) * s, 0.5 + Math.random() * 0.6, 0.16, 0.04, 6, 2.4, 0.5, 0, -13); }
    for (let i = 0; i < 7 * k; i++) this.spawn(x, y + 0.5, z, (Math.random() - 0.5) * 3, 1 + Math.random() * 2.5, (Math.random() - 0.5) * 3, 0.35, 0.9, 1.9 * k, 5, 1.9, 0.4, 0);
    for (let i = 0; i < 9 * k; i++) this.spawn(x, y + 0.5, z, (Math.random() - 0.5) * 2.4, 1 + Math.random() * 2, (Math.random() - 0.5) * 2.4, 1.6 + Math.random() * 1.6, 0.7, 2.6, 0.07, 0.055, 0.05, 0.75);
  }
  coins(x, y, z, n = 10) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; this.spawn(x, y, z, Math.cos(a) * 1.6, 5 + Math.random() * 3, Math.sin(a) * 1.6, 1.1, 0.24, 0.12, 3.4, 2.2, 0.5, 0, -10); } }
  event(e, me) {
    const at = i => NODES[i];
    if (e.e === 'take') { const n = at(e.n); for (let i = 0; i < 30; i++) { const a = i / 30 * 6.28, c = tint(e.p); this.spawn(n.x + Math.cos(a) * 1.5, 0.6, n.z + Math.sin(a) * 1.5, Math.cos(a) * 5, 2, Math.sin(a) * 5, 1, 0.5, 0.1, c[0] * 6, c[1] * 6, c[2] * 6, 0); } }
    if (e.e === 'rout') { const n = at(e.n); this.boom(n.x + Math.random() * 4 - 2, 0, n.z + Math.random() * 4 - 2, 1); if (e.p === me) this.shake = Math.max(this.shake, 0.6); }
    if (e.e === 'sale') this.coins(0, 7, 0, 8);
    if (e.e === 'toll' && (e.p === me || e.q === me)) this.coins(at(e.n).x, 1.5, at(e.n).z, 5);
    if (e.e === 'made') { const [x, z] = local(e.p, 0, 1); this.coins(x, 2, z, 4); }
    if (e.e === 'dump') { const [x, z] = local(e.p, 0, 5); this.boom(x, 0, z, 0.8); if (e.p === me) this.shake = 0.5; }
  }

  // s = latest snapshot, pos(id, x, z) returns the smoothed position of a moving thing.
  update(dt, time, s, pos, me, hover, targets, selected) {
    const E = this.E, lights = [];
    this.shake = Math.max(0, this.shake - dt * 1.4);
    const face = (id, x, z, fallback) => {
      let h = this.head.get(id);
      if (!h) this.head.set(id, h = { x, z, a: fallback });
      const dx = x - h.x, dz = z - h.z;
      if (dx * dx + dz * dz > 0.0009) { const t = Math.atan2(dx, dz); let d = t - h.a; d -= Math.round(d / 6.28318) * 6.28318; h.a += d * Math.min(1, dt * 9); h.x = x; h.z = z; }
      h.seen = time; return h.a;
    };
    for (let i = 0; i < 4; i++) {
      const p = s?.players[i], busy = !p || p.making >= 0, c = GLOW[i], fl = 0.85 + 0.15 * Math.sin(time * 9 + i * 2) * Math.sin(time * 5.3 + i);
      this.spin[i] += dt * (busy ? 1.6 : 0.1);
      const [gx, gz] = local(i, i === 1 ? -7.2 : 0.2, i === 0 ? -2.9 : -1.9);
      E.put('gear', gx, 1.5, gz, HOME_YAW[i], TINT[i], 0.95, 1, this.spin[i]);
      const [lx, lz] = local(i, i === 0 || i === 3 ? -4 : 0, -0.5);
      lights.push({ x: lx, y: 3, z: lz, r: 14, c: c.map(v => v * 2.1 * fl * (busy ? 1 : 0.35)) });
      for (const [x, y, z] of STACKS[i]) if (Math.random() < dt * (busy ? 9 : 2)) { const [wx, wz] = local(i, x, z), k = 0.055 + Math.random() * 0.05; this.spawn(wx, y + 0.3, wz, 0.9 + Math.random() * 0.5, 1.7, -0.4, 4.5, 0.5, 2.9, k * 1.5, k * 1.15, k, 0.55); }
      if (i === 0 && busy && Math.random() < dt * 14) { const [x, z] = local(0, -6, -2.6); this.spawn(x, 5.3, z, Math.random() - 0.5, 3 + Math.random() * 2, Math.random() - 0.5, 0.9, 0.12, 0.03, 7, 2.6, 0.5, 0, -5); }
      for (let k = 0; k < (p?.dock ?? 2); k++) { const [x, z] = local(i, 3.1 + (k % 4) * 1.02, 2.0); E.put('crate', x, 0.55, z, HOME_YAW[i], GOOD[i]); }
      if (i === me && s?.you) s.you.store.forEach((k, n) => { const [x, z] = local(i, -5.9 + (n % 3) * 1.25, 1.0 + Math.floor(n / 3) * 1.15); E.put('crate', x, 0.55, z, HOME_YAW[i], GOOD[k], 1, 1); });
      const [fx, fz] = local(i, 2.1, 3.6); E.put('flag', fx, 4.4, fz, HOME_YAW[i], TINT[i], 0.9, 1, 0, 1 + i);
    }
    lights.push({ x: 0, y: 4, z: 0, r: 13, c: [1.3, 0.85, 0.35] });

    const groups = {};
    if (s) {
      for (const v of s.trucks) {
        const [x, z] = pos(v), a = face(v.id, x, z, HOME_YAW[v.o]);
        if (v.air) {
          const d = Math.hypot(NODES[v.o].x - x, NODES[v.o].z - z), y = 5 + Math.min(1, d / 14) * 6 + Math.sin(time * 1.5 + v.id) * 0.3;
          E.put('airship', x, y, z, a, tint(v.o)); E.put('crate', x, y - 2.8, z, a, GOOD[v.k], 0.8);
          continue;
        }
        const b = v.st ? 0 : Math.abs(Math.sin(time * 13 + v.id)) * 0.05, sx = Math.cos(a) * 0.55, sz = -Math.sin(a) * 0.55; // keep right
        E.put('truck', x - sx, b, z - sz, a, tint(v.o));
        E.put('crate', x - sx - Math.sin(a) * 0.62, b + 0.62, z - sz - Math.cos(a) * 0.62, a, GOOD[v.k], 1.05, v.st === 1 ? 1 + Math.sin(time * 8) : 1);
        if (!v.st && Math.random() < dt * 7) this.spawn(x - sx - Math.sin(a) * 1.5, 0.3, z - sz - Math.cos(a) * 1.5, 0, 0.5, 0, 1.1, 0.25, 0.95, 0.13, 0.10, 0.07, 0.35);
      }
      for (const g of s.regs) {
        const [x, z] = pos(g), n = Math.max(1, Math.ceil(g.hp * 5)), moving = g.n < 0;
        let a, cx = x, cz = z;
        if (moving) a = face(g.id, x, z, 0);
        else { // dig in on the side facing home; the militia holds the far side
          const h = g.o < 0 ? { x: OUTPOST[g.n][0], z: OUTPOST[g.n][1] } : NODES[g.o], key = g.n * 8 + g.o, idx = groups[key] = (groups[key] ?? -1) + 1;
          const d = Math.atan2(h.x - NODES[g.n].x, h.z - NODES[g.n].z) + [0, 0.75, -0.75][idx % 3], fight = s.nodes[g.n][1], rad = fight ? 3.1 : 3.9;
          cx += Math.sin(d) * rad; cz += Math.cos(d) * rad; a = fight ? d + Math.PI : d;
        }
        const m = this.men.get(g.id) || { x: cx, z: cz }; this.men.set(g.id, m); m.seen = time;
        const k = Math.min(1, dt * 5); m.x += (cx - m.x) * k; m.z += (cz - m.z) * k;
        const co = Math.cos(a), si = Math.sin(a);
        for (let i = 0; i < n; i++) {
          const ox = moving ? (i % 2 - 0.5) * 0.75 : (i - (n - 1) / 2) * 0.68, oz = moving ? -Math.floor(i / 2) * 0.8 : (i % 2) * 0.45, px = m.x + ox * co + oz * si, pz = m.z - ox * si + oz * co, y = moving ? Math.abs(Math.sin(time * 9 + i * 1.7)) * 0.13 : 0;
          E.put('man', px, y, pz, a, tint(g.o), 1.25);
          if (g.w) E.put('rifle', px, y, pz, a, tint(g.o), 1.25);
          if (g.a) E.put('plate', px, y, pz, a, tint(g.o), 1.25);
          if (i === 0 && g.m) E.put('medic', px - si * 0.5, y, pz - co * 0.5, E.camYaw || 0, tint(g.o), 1.2);
          if (!moving && s.nodes[g.n][1] && Math.random() < dt * (g.w ? 4 : 1.6)) { // muzzle flash and tracer
            const t = 14 + Math.random() * 6, j = (Math.random() - 0.5) * 0.5;
            this.spawn(px + si * 1.1, 0.75, pz + co * 1.1, 0, 0, 0, 0.07, 0.5, 0.3, 9, 5, 1.6, 0);
            this.spawn(px + si, 0.75, pz + co, Math.sin(a + j) * t, 0.6, Math.cos(a + j) * t, 0.34, 0.13, 0.08, 8, 4.6, 1.4, 0);
          }
        }
      }
    }
    for (let i = 0; i < NODES.length; i++) {
      const [o, hot] = s ? s.nodes[i] : [NODES[i].home ?? -1, 0], n = NODES[i];
      if (i >= 4) {
        const [x, z] = OUTPOST[i], yaw = Math.atan2(n.x - x, n.z - z);
        if (i === HUB) E.put('flag', 0, 9.6, 0, 0.6, tint(o), 1.1, 1, 0, 3); else E.put('flag', x + Math.cos(yaw) * 1.6, 5, z - Math.sin(yaw) * 1.6, 0.6, tint(o), 1, 1, 0, 1 + i);
      }
      this.own.set(o >= 0 ? [...tint(o), 1] : [0.3, 0.28, 0.24, 0], i * 4);
      this.fx.set([n.x, n.z, hot, i === selected ? 1 : i === hover ? 0.75 : targets?.has(i) ? 0.22 + 0.14 * Math.sin(time * 4) : 0], i * 4);
      if (hot) {
        lights.push({ x: n.x, y: 2.5, z: n.z, r: 13, c: [1.5, 0.62, 0.2].map(v => v * (0.4 + Math.random() * 0.8)) });
        if (Math.random() < dt * 0.9) this.boom(n.x + (Math.random() - 0.5) * 8, 0, n.z + (Math.random() - 0.5) * 8, 0.6);
        if (Math.random() < dt * 5) this.spawn(n.x + (Math.random() - 0.5) * 6, 0.4, n.z + (Math.random() - 0.5) * 6, 0.6, 1.3, -0.2, 3.4, 0.7, 2.8, 0.06, 0.05, 0.045, 0.5);
      }
    }
    for (const f of this.flash) { f.life -= dt; const k = Math.max(0, f.life / f.max); lights.unshift({ ...f, c: f.c.map(v => v * k) }); }
    this.flash = this.flash.filter(f => f.life > 0);
    E.lights = lights;
    if (Math.random() < 0.02) for (const m of [this.men, this.head]) for (const [k, v] of m) if (time - v.seen > 3) m.delete(k);

    let n = 0;
    this.parts = this.parts.filter(q => (q.life -= dt) > 0);
    for (const q of this.parts) {
      q.vy += q.grav * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
      if (q.grav && q.y < 0.05) { q.y = 0.05; q.vy *= -0.35; q.vx *= 0.6; q.vz *= 0.6; }
      const t = 1 - q.life / q.max, f = Math.min(1, t * 8) * (1 - t) ** 0.8;
      this.p.set([q.x, q.y, q.z, mix(q.s0, q.s1, Math.sqrt(t)), q.r * f, q.g * f, q.b * f, q.a * f, q.rot + t * 0.8, 0, 0, 0], n++ * 12);
    }
    this.nParts = n;
  }
}
export const homeYaw = i => HOME_YAW[i];
