// Computer rivals. They see only game.view(seat) and act only through game.command.
import { RECIPES, R, NODES, HUB, ADJ, roadLen, findPath } from './rules.js';

// greed: how hard they push their own price   war: share of effort spent on fighting
// bold: odds wanted before attacking (lower is braver)   spite: readiness to embargo
export const TEMPERS = [
  { name: 'Industrialist', greed: 1.0, war: 0.9, bold: 1.4, spite: 0.4 },
  { name: 'Warmonger', greed: 0.95, war: 1.2, bold: 1.25, spite: 0.7 },
  { name: 'Trader', greed: 1.05, war: 0.8, bold: 1.5, spite: 0.2 },
  { name: 'Schemer', greed: 1.15, war: 1.0, bold: 1.3, spite: 1.0 },
];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pathLen = p => p.slice(1).reduce((s, n, i) => s + roadLen(p[i], n), 0);
const LEAD = NODES.slice(0, 4).map((_, a) => [0, 1, 2, 3].map(b => (a === b ? 0 : pathLen(findPath(b, a)) / R.truckSpeed)));
const TO_HUB = pathLen(findPath(0, HUB)) / R.truckSpeed;

export class Bot {
  // skill 1 is a fair fight for a new player, 0.5 half asleep, 2 quick and careful, 3 the limit
  constructor(seat, seed, skill = 1, temper = seat) {
    this.seat = seat;
    this.pace = clamp(skill, 0.2, 3) * 0.4;       // looks at the board every 0.7 to 1.5 s / pace
    this.slop = clamp(1.4 - skill * 0.4, 0, 1);
    this.temper = typeof temper === 'object' ? temper : TEMPERS[temper % 4];
    this.s = (Math.imul(seed >>> 0, 2654435761) ^ (seat + 1) * 40503) >>> 0;
    this.wait = 0.5 + this.rnd() * 1.5;
    this.nextPrice = 6; this.nextWar = 3; this.nextLine = 0; this.nextAttack = 0;
    this.sent = [];                 // own regiments on the road: {node, until}
    this.plan = null;               // attack being prepared: {node, eq, until}
    this.grudge = [0, 0, 0, 0];     // heat against each rival, cools with time
    this.ban = null;                // running embargo: {p, until}
    this.owned = new Set();
  }
  rnd() { // mulberry32
    let t = (this.s = (this.s + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  slip(p = 0.5) { return this.rnd() < p * this.slop; }

  act(game, dt) {
    if (game.over || (this.wait -= dt) > 0) return;
    this.wait = (0.7 + this.rnd() * 0.8) / this.pace;
    const v = game.view(this.seat);
    this.do = c => game.command(this.seat, c) === null;
    this.v = v; this.me = v.you; this.cash = v.players[this.seat].cash;
    this.remember();
    this.pricing();
    this.chooseLine();
    if (!this.slip()) this.purchase();
    if (!this.slip()) this.sell();
    if (v.t >= this.nextWar) { this.nextWar = v.t + 2 + this.rnd() * 2; this.war(game); }
    this.politics();
  }

  held(k) { return k === this.seat ? this.v.players[k].dock : this.me.store.filter(c => c === k).length; }
  pipe(k) { return k === this.seat ? this.held(k) : this.held(k) + this.me.orders[k] + this.me.coming[k]; }

  remember() {
    const now = new Set(), { v, seat } = this;
    v.nodes.forEach(([o], n) => { if (n > 3 && o === seat) now.add(n); });
    for (const n of this.owned) if (!now.has(n) && v.nodes[n][0] >= 0) this.grudge[v.nodes[n][0]] += 1;
    this.owned = now;
    this.grudge = this.grudge.map(g => g * 0.993);
    this.sent = this.sent.filter(s => s.until > v.t);
  }

  // Raise the price while buyers queue, cut it while crates sit on the dock.
  pricing() {
    const { v, seat, temper } = this, p = v.players[seat];
    if (v.t < this.nextPrice) return;
    this.nextPrice = v.t + (4 + this.rnd() * 4) / this.pace;
    const cap = Math.min(R.priceMax, Math.round(R.smuggleBase * 0.85 * temper.greed));
    let step = 0;
    if (p.queue && !p.dock) step = p.queue >= 3 ? 4 : 3;
    else if (p.dock >= R.dockCap) step = -2;
    else if (p.dock === R.dockCap - 1 && !p.queue) step = -1;
    // Buyers are draining the parts our own line is waiting for: make them pay.
    if (!p.dock && p.making < 0 && RECIPES[this.me.line][seat] > 0) step = Math.max(step, 3);
    const to = clamp(p.price + step, 16, cap);
    if (to !== p.price) this.do({ t: 'price', v: to });
  }

  // What the Exchange should pay for one more crate of e in `wait` seconds.
  forecast(e, wait) {
    const { v } = this, x = v.ex[e], base = R.eqBase[e];
    const pending = v.trucks.filter(c => c.sale && c.k === 4 + e).length;
    const hot = v.shock && v.shock.e === e && v.shock.left > wait;
    const target = hot ? (v.shock.up ? base * 1.9 : base * 0.6) : base;
    const now = x.bid * R.eqSellStep ** pending;
    return target + (now - target) * Math.exp(-(hot ? 0.12 : 0.03) * wait);
  }
  // Cheapest way to get one component now: {cost, how}, or null.
  source(k) {
    const { v, seat } = this, s = v.players[k];
    if (k === seat) return { cost: s.price * 0.8, how: null };
    const smug = v.smug[k];
    const late = s.dock === 0 ? s.queue * R.millTime : 0;
    if (s.embargo[seat] || s.price + R.toll > smug || (late > R.orderExpire && s.price * 1.5 > smug)) return { cost: smug, how: 'smug' };
    return { cost: s.price + R.toll, how: 'buy' };
  }

  chooseLine() {
    const { v, me, seat } = this;
    if (v.t < this.nextLine) return;
    this.nextLine = v.t + 2.5 + this.rnd() * 2.5;
    this.margins = RECIPES.map((need, e) => {
      let cost = 0;
      // Parts already paid for are only worth what scrapping them would save.
      need.forEach((n, k) => { const have = Math.min(n, this.pipe(k)); cost += (n - have) * this.source(k).cost + have * (k === seat ? 0.8 : 0.35) * v.players[k].price; });
      const crowd = v.players.filter((p, i) => i !== seat && p.making === e).length;
      const mine = me.store.filter(c => c === 4 + e).length;
      let gain = this.forecast(e, 25) * R.eqSellStep ** (crowd * 0.7 + mine);
      if (this.plan?.eq[e] && !mine) gain += 25 * this.temper.war;
      return gain * (1 + (this.rnd() - 0.5) * this.slop * 0.4) - cost;
    });
    const best = this.margins.indexOf(Math.max(...this.margins));
    if (best !== me.line && (this.margins[best] > this.margins[me.line] + 10 || this.slip(0.04)) && this.do({ t: 'line', e: best })) me.line = best;
  }

  // Just in time: enough batches in the pipe to cover the road, no more.
  purchase() {
    const { v, me, seat } = this, need = RECIPES[me.line];
    this.dropUseless(need);
    const canUse = R.slots + 3 - me.store.filter(c => c > 3).length;
    let load = me.store.length + [0, 1, 2, 3].reduce((n, k) => n + me.orders[k] + me.coming[k], 0) + me.coming[4] + me.coming[5] + me.coming[6];
    const maxLoad = canUse + (this.slip(0.1) ? 2 : 0);
    const wants = [];
    need.forEach((n, k) => {
      if (!n || k === seat) return;
      const src = this.source(k), lead = LEAD[seat][k] + (v.players[k].dock ? 0 : v.players[k].queue * R.millTime);
      if (v.left < lead + R.lineTime + TO_HUB + 4) return;
      const target = Math.ceil(n * clamp(lead / R.lineTime + 1.4 - 1.95 * this.slop, 1, 4));
      for (let have = this.pipe(k); have < target; have++) wants.push({ k, src, rank: have / n });
    });
    wants.sort((a, b) => a.rank - b.rank);
    let budget = 3;
    for (const { k, src, rank } of wants) {
      if (!budget-- || load >= maxLoad) break;
      if (this.margins[me.line] < (rank < 1 ? 0 : 8)) continue;
      if (this.cash < src.cost + 5) break;
      const ok = src.how === 'smug' ? rank < 1 && this.do({ t: 'smug', k }) : this.do({ t: 'buy', k, max: v.players[k].price });
      if (ok) { load++; this.cash -= src.cost; if (src.how === 'smug') me.coming[k]++; else me.orders[k]++; }
    }
  }
  dropUseless(need) {
    const { me, seat } = this;
    for (let k = 0; k < 4; k++) if (k !== seat && !need[k] && me.orders[k] && this.margins && this.do({ t: 'cancel', k })) me.orders[k]--;
    // Parts nobody will use soon only block the gate.
    if (me.store.length >= R.slots) {
      const slot = me.store.findIndex(k => k < 4 && !need[k]);
      if (slot >= 0) { this.do({ t: 'scrap', slot }); me.store.splice(slot, 1); }
    }
  }

  sell() {
    const { v, me } = this, last = v.left < TO_HUB + 14;
    if (v.left < TO_HUB + 0.5) return;
    const keep = last || !this.plan ? [0, 0, 0] : [...this.plan.eq];
    for (const c of [...me.store]) {
      if (c < 4) continue;
      const e = c - 4;
      if (keep[e] > 0) { keep[e]--; continue; }
      const price = this.forecast(e, TO_HUB), later = this.forecast(e, TO_HUB + 12);
      const crowded = me.store.length >= R.slots - 1 || me.jam;
      if (last || crowded || price > later * 0.88 || price > R.eqBase[e] * 0.95) {
        if (this.do({ t: 'sell', e })) { me.store.splice(me.store.indexOf(c), 1); v.trucks.push({ sale: 1, k: c }); }
      }
    }
  }

  // --- War ---
  // Rough odds: how long we last divided by how long they last.
  odds(ours, theirs) {
    if (!theirs.length) return 9;
    const sum = (side, f) => side.reduce((s, g) => s + f(g), 0) * 1;
    const dps = side => sum(side, g => (g.w ? R.weaponDps : g.dps ?? R.dps)) * (side.length + 1) / (2 * side.length);
    const life = side => sum(side, g => g.hp + (g.a ? Math.min(R.armorPool, g.hp) : 0) + (g.m ? R.medPool * 0.5 : 0));
    return life(ours) / dps(theirs) / (life(theirs) / (dps(ours) * R.dugIn));
  }
  garrison(n, mine) {
    return this.v.regs.filter(g => g.n === n && (g.o === this.seat) === mine).map(g => g.o < 0
      ? { hp: g.hp * (n === HUB ? 30 : 8), dps: n === HUB ? 1.2 : 0.5 } : { hp: g.hp * R.regHp, w: g.w, a: g.a, m: g.m });
  }
  war(game) {
    const { v, me, seat, temper } = this;
    if (me.regs < R.regMax && this.defend(game)) return;
    if (this.plan && (v.t > this.plan.until || v.nodes[this.plan.node][0] === seat)) this.plan = null;
    if (!this.plan && v.t >= this.nextAttack) this.plan = this.pickTarget(game);
    const plan = this.plan;
    if (!plan) return;
    const missing = [0, 1, 2].filter(e => plan.eq[e] && !me.store.includes(4 + e));
    if (missing.length) {
      // Buying back arms is a warmonger's habit; others wait for their own line.
      const e = missing[0], x = v.ex[e];
      if (!me.coming[4 + e] && x.stock && x.ask < R.eqBase[e] * (0.75 + 0.3 * temper.war) && this.cash > x.ask + 90 && this.do({ t: 'get', e, max: x.ask })) me.coming[4 + e]++;
      return;
    }
    if (me.regs >= R.regMax && !this.standDown()) { this.plan = null; return; }
    if (this.march(game, plan.node, plan.eq)) {
      this.plan = null;
      // The land rush is quick, the later war comes in campaigns.
      this.nextAttack = v.t + (v.t < 40 ? 4 : 14 + 12 * this.rnd()) * (0.4 + 1.5 * this.slop) / temper.war;
    }
  }
  // With the army at full strength, release the garrison that matters least.
  standDown() {
    const { v, seat } = this;
    const risk = n => ADJ[n].filter(m => v.nodes[m][0] >= 0 && v.nodes[m][0] !== seat).length - 3 * (this.garrison(n, true).length - 1);
    const [node] = [...this.owned].filter(n => !v.nodes[n][1] && this.garrison(n, true).length).sort((a, b) => risk(a) - risk(b));
    return node !== undefined && this.do({ t: 'disband', node });
  }
  march(game, node, eq) {
    const path = game.marchPath(this.seat, node);
    if (!path || !this.do({ t: 'march', node, eq })) return false;
    this.sent.push({ node, until: this.v.t + pathLen(path) / R.regSpeed + 1 });
    eq.forEach((x, e) => { if (x) this.me.store.splice(this.me.store.indexOf(4 + e), 1); });
    this.cash -= R.musterCost;
    return true;
  }
  worth(node) {
    const { v, seat, grudge } = this, o = v.nodes[node][0];
    const rich = v.players.map((p, i) => (i === seat ? -1 : p.cash)), leader = rich.indexOf(Math.max(...rich));
    let w = (node === HUB ? R.exchangeIncome : R.provinceIncome) + 0.4;       // rent plus a guess at tolls
    if (ADJ[seat].includes(node)) w += 0.4;                                     // guards our own supply
    if (o >= 0) w *= 1 + 0.25 * Math.min(2, grudge[o]) + (o === leader ? 0.5 : 0);
    return w;
  }
  pickTarget(game) {
    const { v, seat, temper } = this;
    let best = null;
    for (let n = 4; n <= HUB; n++) {
      if (v.nodes[n][0] === seat || this.sent.some(s => s.node === n)) continue;
      const path = game.marchPath(seat, n);
      if (!path) continue;
      const foes = this.garrison(n, false), walk = pathLen(path) / R.regSpeed;
      for (const eq of [[0, 0, 0], [1, 0, 0], [1, 1, 0], [1, 1, 1]]) {
        const odds = this.odds([{ hp: R.regHp, w: eq[0], a: eq[1], m: eq[2] }], foes);
        if (odds < temper.bold) continue;
        const cost = R.musterCost + eq.reduce((s, x, e) => s + x * v.ex[e].bid, 0);
        const gain = this.worth(n) * Math.min(200, v.left - walk - 15) * temper.war * 0.8 - cost;
        if (gain > 0 && (!best || gain > best.gain) && this.cash > R.musterCost + 40) best = { node: n, eq, gain, until: v.t + 40 };
        break;
      }
    }
    return best;
  }
  // Reinforce a province that is being lost, or man an empty one next to a rival.
  defend(game) {
    const { v, me, seat } = this;
    if (v.left < 40 || this.cash < R.musterCost + 30) return false;
    for (const n of this.owned) {
      const ours = this.garrison(n, true), foes = this.garrison(n, false), coming = this.sent.filter(s => s.node === n).length;
      if (coming || ours.length >= R.stackMax) continue;
      const losing = foes.length && this.odds(ours.length ? ours : [{ hp: 1 }], foes) < 1.1;
      const raider = !ours.length && v.regs.some(g => g.o >= 0 && g.o !== seat && Math.hypot(g.x - NODES[n].x, g.z - NODES[n].z) < 30);
      if ((losing || raider) && this.rnd() < 0.35 + 0.3 * this.temper.war && this.march(game, n, [0, 1, 2].map(e => +me.store.includes(4 + e)))) return true;
    }
    return false;
  }

  // Cut off a runaway leader for a while. It costs the bot sales, so it never lasts.
  politics() {
    const { v, seat } = this;
    if (this.ban && v.t > this.ban.until) {
      this.do({ t: 'embargo', p: this.ban.p, on: false });
      this.ban = null; this.calm = v.t + 60;
    }
    if (this.ban || v.t < (this.calm ?? 120)) return;
    if (this.rnd() > 0.06 * this.temper.spite) return;
    const others = [0, 1, 2, 3].filter(i => i !== seat).sort((a, b) => v.players[b].cash - v.players[a].cash);
    const [top, next] = others, lead = v.players[top].cash / Math.max(200, v.players[next].cash, this.cash);
    if ((lead > 1.25 || this.grudge[top] > 1.5) && this.do({ t: 'embargo', p: top, on: true })) this.ban = { p: top, until: v.t + 20 + this.rnd() * 20 };
  }
}
