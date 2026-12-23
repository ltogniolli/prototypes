// Constants and map shared by server, bots, tests and client. No dependencies.

export const TICK = 0.1;              // seconds per simulation step (also the snapshot rate)
export const MATCH_SECONDS = 600;

// Components 0-3: component i is made ONLY by faction i. Equipment is 4-6.
export const COMPONENTS = ['Steel', 'Powder', 'Cloth', 'Ether'];
export const EQUIPMENT = ['Weapons', 'Armor', 'Medicine'];
export const GOODS = [...COMPONENTS, ...EQUIPMENT];
// Units of [steel, powder, cloth, ether] per crate. Every column sums to 2, so
// demand for the four monopolies is symmetric by construction.
export const RECIPES = [[1, 2, 0, 0], [1, 0, 1, 0], [0, 0, 1, 2]];

export const FACTIONS = [
  { name: 'Ironmark', works: 'Foundry', color: [0.86, 0.27, 0.16], css: '#e8573a' },
  { name: 'Cinderhall', works: 'Powder Mill', color: [0.95, 0.68, 0.15], css: '#f2b134' },
  { name: 'Veldtmoor', works: 'Loomworks', color: [0.25, 0.68, 0.45], css: '#4fbf83' },
  { name: 'Aetherwyck', works: 'Distillery', color: [0.30, 0.55, 0.92], css: '#5b9bf0' },
];

export const R = {
  startCash: 300,
  slots: 6,               // warehouse crates, imports and finished goods together
  dockCap: 4,             // own component waiting at the loading dock
  millTime: 3.5,          // seconds per own component
  lineTime: 8,            // seconds per equipment crate
  priceMin: 5, priceMax: 60, priceStart: 20,
  orderMax: 4,            // open orders per buyer per component
  orderExpire: 30,
  gateWait: 6,            // seconds a truck waits at a full warehouse before dumping
  truckSpeed: 5.5, regSpeed: 4.6, airSpeed: 5.5,
  toll: 5,
  smuggleBase: 45,
  eqBase: [116, 101, 118],
  eqMarkup: 1.15, eqSellStep: 0.92, eqBuyStep: 1.09, eqStockMax: 8,
  musterCost: 30, regMax: 8, stackMax: 3,
  regHp: 20, dps: 1.0, weaponDps: 2.4, weaponAmmo: 24,
  armorFactor: 0.5, armorPool: 20, medRate: 0.8, medPool: 16, dugIn: 0.8,
  provinceIncome: 1.0, exchangeIncome: 2.5,
  eventEvery: 55, eventLen: 40,
};

// 0-3 homes, 4-7 border provinces, 8-11 inner provinces, 12 the Exchange.
export const NODES = [
  { x: -34, z: -34, home: 0, name: 'Ironmark' },
  { x: 34, z: -34, home: 1, name: 'Cinderhall' },
  { x: 34, z: 34, home: 2, name: 'Veldtmoor' },
  { x: -34, z: 34, home: 3, name: 'Aetherwyck' },
  { x: 0, z: -37, name: 'Harrow Ridge' },
  { x: 37, z: 0, name: 'Saltmarket' },
  { x: 0, z: 37, name: 'Drownfield' },
  { x: -37, z: 0, name: 'Gallows Ford' },
  { x: -15, z: -15, name: 'Rustwater' },
  { x: 15, z: -15, name: 'Ashgate' },
  { x: 15, z: 15, name: 'Millbrook' },
  { x: -15, z: 15, name: 'Coldlantern' },
  { x: 0, z: 0, name: 'The Exchange' },
];
export const HUB = 12;

export const ROADS = [];
for (let i = 0; i < 4; i++) {
  const prev = 4 + ((i + 3) % 4);
  ROADS.push([i, 4 + i], [i, prev], [i, 8 + i], [8 + i, HUB], [8 + i, 4 + i], [8 + i, prev]);
}
export const ADJ = NODES.map(() => []);
export const roadLen = (a, b) => Math.hypot(NODES[a].x - NODES[b].x, NODES[a].z - NODES[b].z);
for (const [a, b] of ROADS) { ADJ[a].push(b); ADJ[b].push(a); }

// Shortest path a -> b. pass(n) limits intermediate nodes, cost(n) adds a penalty.
export function findPath(a, b, pass = () => true, cost = () => 0) {
  const dist = NODES.map(() => Infinity), prev = NODES.map(() => -1), done = new Set();
  dist[a] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < NODES.length; i++) if (!done.has(i) && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
    if (u < 0) return null;
    if (u === b) break;
    done.add(u);
    if (u !== a && !pass(u)) continue;
    for (const v of ADJ[u]) {
      const d = dist[u] + roadLen(u, v) + cost(v);
      if (d < dist[v]) { dist[v] = d; prev[v] = u; }
    }
  }
  const path = [b];
  while (path[0] !== a) path.unshift(prev[path[0]]);
  return path;
}
