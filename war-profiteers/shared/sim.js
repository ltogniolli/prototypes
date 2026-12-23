// Authoritative, deterministic match simulation. Pure JS: no I/O, no clock, no Math.random.
import { TICK, MATCH_SECONDS, RECIPES, R, NODES, HUB, ADJ, roadLen, findPath } from './rules.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r2 = v => Math.round(v * 100) / 100;
const isInt = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;

export class Game {
  constructor(seed = 1, seconds = MATCH_SECONDS) {
    this.s = seed >>> 0 || 1;
    this.t = 0;
    this.left = seconds;
    this.over = false;
    this.nextId = 1;
    this.events = [];
    this.players = [0, 1, 2, 3].map(i => ({
      i, cash: R.startCash, price: R.priceStart, embargo: [false, false, false, false],
      dock: 2, mill: 0, store: [], line: i % 3, prog: -1, jam: null, bots: false,
      stats: { parts: 0, arms: 0, tolls: 0, land: 0, spent: 0, spoiled: 0, made: 0, lost: 0, own: 0 },
    }));
    this.orders = [];        // {id, buyer, seller, k, price, t}
    this.trucks = [];
    this.regs = [];
    this.nodes = NODES.map((n, i) => ({ owner: n.home ?? -1, contested: false }));
    for (let i = 4; i <= HUB; i++) this.addReg(-1, i, i === HUB ? 30 : 8, i === HUB ? 1.2 : 0.5);
    this.ex = [0, 1, 2].map(e => ({ price: R.eqBase[e], stock: [-1, -1, -1], eat: 12 + e * 3 }));
    this.smug = [0, 1, 2, 3].map(() => R.smuggleBase);
    this.shock = null;       // {e, mult, left}
    this.nextShock = 40;
  }

  rnd() { // mulberry32
    let t = (this.s = (this.s + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  emit(e, d = {}) { this.events.push({ e, ...d }); }
  addReg(owner, node, hp = R.regHp, dps = R.dps) {
    const g = { id: this.nextId++, owner, node, path: null, leg: 0, d: 0, x: NODES[node].x, z: NODES[node].z,
      hp, max: hp, dps, ammo: 0, armor: 0, med: 0, by: -1 };
    this.regs.push(g);
    return g;
  }
  pay(i, v, why) { const p = this.players[i]; p.cash += v; if (why) p.stats[why] += v; }
  contested(n) { return this.nodes[n].contested; }
  eqAsk(e) { return Math.ceil(this.ex[e].price * R.eqMarkup); }
  eqBid(e) { return Math.floor(this.ex[e].price); }
  route(a, b) { return findPath(a, b, () => true, n => (this.contested(n) ? 40 : 0)); }
  addTruck(owner, k, by, from, to, extra = {}) {
    this.trucks.push({ id: this.nextId++, owner, k, by, path: this.route(from, to), leg: 0, d: 0,
      x: NODES[from].x, z: NODES[from].z, st: 0, wait: 0, ...extra });
  }

  // How many of a component this player can draw on right now.
  have(p, k) { return p.i === k ? p.dock : p.store.reduce((n, c) => n + (c.k === k), 0); }

  // Path a regiment would march, or null when the target is out of reach.
  marchPath(i, node) { return findPath(i, node, n => this.nodes[n].owner === i); }
  stackAt(i, node) { return this.regs.filter(g => g.owner === i && (g.path ? g.path[g.path.length - 1] : g.node) === node).length; }

  // Apply one player command. Returns null on success or a short reason to show the player.
  command(i, c) {
    const p = this.players[i];
    if (!p || !c || typeof c !== 'object') return 'Bad command';
    if (this.over) return 'The war is over';
    switch (c.t) {
      case 'buy': {
        if (!isInt(c.k, 0, 3) || c.k === i) return 'Bad order';
        const s = this.players[c.k];
        if (s.embargo[i]) return 'They have embargoed you';
        if (this.orders.filter(o => o.buyer === i && o.k === c.k).length >= R.orderMax) return 'Too many open orders';
        // The buyer names the highest price they saw, so a price jump in flight cannot rob them.
        if (typeof c.max === 'number' && s.price > c.max) return 'Price just rose';
        if (p.cash < s.price) return 'Not enough cash';
        p.cash -= s.price;
        this.orders.push({ id: this.nextId++, buyer: i, seller: c.k, k: c.k, price: s.price, t: this.t });
        return null;
      }
      case 'cancel': {
        const n = this.orders.findLastIndex(o => o.buyer === i && o.k === c.k);
        if (n < 0) return 'No open order';
        this.refund(n);
        return null;
      }
      case 'smug': {
        if (!isInt(c.k, 0, 3) || c.k === i) return 'Bad order';
        const cost = Math.ceil(this.smug[c.k]);
        if (p.cash < cost) return 'Not enough cash';
        p.cash -= cost; p.stats.spent += cost;
        this.smug[c.k] *= 1.15;
        const sx = NODES[i].x * 2.1, sz = NODES[i].z * 1.5;
        this.trucks.push({ id: this.nextId++, owner: i, k: c.k, by: -1, air: true, x: sx, z: sz, path: null, st: 0, wait: 0 });
        return null;
      }
      case 'price': {
        if (!isInt(c.v, R.priceMin, R.priceMax)) return 'Bad price';
        if (c.v !== p.price) { this.emit('price', { p: i, from: p.price, to: c.v }); p.price = c.v; }
        return null;
      }
      case 'embargo': {
        if (!isInt(c.p, 0, 3) || c.p === i) return 'Bad target';
        if (p.embargo[c.p] === !!c.on) return null;
        p.embargo[c.p] = !!c.on;
        if (c.on) for (let n = this.orders.length - 1; n >= 0; n--) if (this.orders[n].seller === i && this.orders[n].buyer === c.p) this.refund(n);
        this.emit('embargo', { p: i, q: c.p, on: !!c.on });
        return null;
      }
      case 'line': {
        if (!isInt(c.e, 0, 2)) return 'Bad product';
        p.line = c.e;
        return null;
      }
      case 'sell': {
        if (!isInt(c.e, 0, 2)) return 'Bad product';
        const n = p.store.findIndex(s => s.k === 4 + c.e);
        if (n < 0) return 'None in the warehouse';
        const [crate] = p.store.splice(n, 1);
        this.addTruck(i, crate.k, crate.by, i, HUB, { sale: true });
        return null;
      }
      case 'get': {
        if (!isInt(c.e, 0, 2)) return 'Bad product';
        const x = this.ex[c.e];
        if (!x.stock.length) return 'The Exchange is sold out';
        if (this.contested(HUB)) return 'The Exchange is under fire';
        const cost = this.eqAsk(c.e);
        if (typeof c.max === 'number' && cost > c.max) return 'Price just rose';
        if (p.cash < cost) return 'Not enough cash';
        p.cash -= cost; p.stats.spent += cost;
        x.price *= R.eqBuyStep;
        this.addTruck(i, 4 + c.e, x.stock.shift(), HUB, i);
        return null;
      }
      case 'scrap': {
        if (!isInt(c.slot, 0, p.store.length - 1)) return 'Empty slot';
        p.store.splice(c.slot, 1);
        return null;
      }
      case 'pay': {
        if (!isInt(c.p, 0, 3) || c.p === i || !isInt(c.v, 1, 1000)) return 'Bad payment';
        if (p.cash < c.v) return 'Not enough cash';
        p.cash -= c.v; this.players[c.p].cash += c.v;
        this.emit('pay', { p: i, q: c.p, v: c.v });
        return null;
      }
      case 'disband': { // frees army capacity; the province stays yours, unguarded
        if (!isInt(c.node, 4, HUB)) return 'Bad province';
        const n = this.regs.findIndex(g => g.owner === i && !g.path && g.node === c.node);
        if (n < 0) return 'No regiment of yours there';
        if (this.contested(c.node)) return 'They cannot leave a battle';
        this.regs.splice(n, 1);
        return null;
      }
      case 'march': {
        if (!isInt(c.node, 4, HUB)) return 'Factories are protected by the Accord';
        const eq = Array.isArray(c.eq) ? c.eq : [];
        const path = this.marchPath(i, c.node);
        if (!path) return 'Out of reach: take a province next to yours first';
        if (this.regs.filter(g => g.owner === i).length >= R.regMax) return 'Army at full strength';
        if (this.stackAt(i, c.node) >= R.stackMax) return 'No room for more troops there';
        if (p.cash < R.musterCost) return 'Not enough cash';
        for (let e = 0; e < 3; e++) if (eq[e] && !p.store.some(s => s.k === 4 + e)) return 'You have no ' + ['weapons', 'armor', 'medicine'][e] + ' ready';
        p.cash -= R.musterCost; p.stats.spent += R.musterCost;
        const g = this.addReg(i, i);
        g.path = path;
        for (let e = 0; e < 3; e++) if (eq[e]) {
          const [crate] = p.store.splice(p.store.findIndex(s => s.k === 4 + e), 1);
          if (e === 0) { g.ammo = R.weaponAmmo; g.by = crate.by; } else if (e === 1) g.armor = R.armorPool; else g.med = R.medPool;
        }
        this.emit('march', { p: i, n: c.node });
        return null;
      }
    }
    return 'Unknown command';
  }
  refund(n) { const [o] = this.orders.splice(n, 1); this.players[o.buyer].cash += o.price; }

  step(dt = TICK) {
    if (this.over) return;
    this.t += dt;
    this.left -= dt;
    this.stepMarket(dt);
    for (const p of this.players) this.stepFactory(p, dt);
    this.stepOrders();
    this.stepTrucks(dt);
    this.stepWar(dt);
    if (this.left <= 0) {
      while (this.orders.length) this.refund(0); // money held in open orders still counts
      this.left = 0; this.over = true; this.emit('over');
    }
  }

  stepMarket(dt) {
    this.nextShock -= dt;
    if (this.shock && (this.shock.left -= dt) <= 0) this.shock = null;
    if (this.nextShock <= 0 && this.left > 45) {
      this.nextShock = R.eventEvery;
      const e = Math.floor(this.rnd() * 3), up = this.rnd() < 0.7;
      this.shock = { e, mult: up ? 2 : 0.55, left: R.eventLen };
      this.emit('shock', { k: e, up });
    }
    this.ex.forEach((x, e) => {
      const target = R.eqBase[e] * (this.shock?.e === e ? this.shock.mult : 1);
      x.price += (target - x.price) * (this.shock?.e === e ? 0.12 : 0.03) * dt;
      if ((x.eat -= dt) <= 0) { x.eat = 14; if (x.stock.length > 1) x.stock.shift(); }
    });
    for (let k = 0; k < 4; k++) this.smug[k] += (R.smuggleBase - this.smug[k]) * 0.04 * dt;
  }

  stepFactory(p, dt) {
    if (p.dock < R.dockCap) { p.mill += dt / R.millTime; if (p.mill >= 1) { p.mill = 0; p.dock++; } }
    if (p.prog < 0) { // idle: start when every input is on site
      const need = RECIPES[p.line];
      if (need.every((n, k) => this.have(p, k) >= n)) {
        need.forEach((n, k) => { for (; n > 0; n--) if (k === p.i) p.dock--; else p.store.splice(p.store.findIndex(s => s.k === k), 1); });
        p.prog = 0; p.making = p.line;
      }
    } else {
      p.prog = Math.min(1, p.prog + dt / R.lineTime);
      if (p.prog >= 1 && p.store.length < R.slots) { // a full warehouse jams the line
        p.store.push({ k: 4 + p.making, by: p.i });
        p.stats.made++; p.prog = -1;
        this.emit('made', { p: p.i, k: p.making });
      }
    }
  }

  stepOrders() {
    for (let n = 0; n < this.orders.length; n++) {
      const o = this.orders[n], s = this.players[o.seller];
      if (s.dock > 0) {
        s.dock--;
        this.orders.splice(n--, 1);
        this.pay(o.seller, o.price, 'parts');
        this.players[o.buyer].stats.spent += o.price;
        this.addTruck(o.buyer, o.k, o.seller, o.seller, o.buyer);
        this.emit('ship', { p: o.seller, q: o.buyer, v: o.price });
      } else if (this.t - o.t > R.orderExpire) this.refund(n--);
    }
  }

  stepTrucks(dt) {
    for (const v of this.trucks) {
      if (v.st === 2) { // waiting at the gate for a free slot
        const p = this.players[v.owner];
        if (p.store.length < R.slots) { p.store.push({ k: v.k, by: v.by }); v.dead = true; this.emit('in', { p: v.owner, k: v.k }); }
        else if ((v.wait += dt) >= R.gateWait) { v.dead = true; p.stats.spoiled++; this.emit('dump', { p: v.owner, k: v.k }); }
        continue;
      }
      if (v.air) {
        const h = NODES[v.owner], dx = h.x - v.x, dz = h.z - v.z, l = Math.hypot(dx, dz), s = R.airSpeed * dt;
        if (l <= s) { v.x = h.x; v.z = h.z; v.st = 2; } else { v.x += dx / l * s; v.z += dz / l * s; }
        continue;
      }
      const a = v.path[v.leg], b = v.path[v.leg + 1], len = roadLen(a, b);
      if (this.contested(b) && v.d >= len - 7) { // no civilian traffic into a battle
        if (v.st !== 1) { v.st = 1; this.emit('held', { p: v.owner, n: b }); }
        v.wait += dt;
        continue;
      }
      v.st = 0;
      v.d += R.truckSpeed * dt;
      if (v.d >= len) {
        v.d -= len; v.leg++;
        const last = v.leg === v.path.length - 1, o = this.nodes[b].owner;
        if (!last && o >= 0 && o !== v.owner) {
          const toll = Math.min(R.toll, Math.max(0, this.players[v.owner].cash));
          if (toll > 0) { this.players[v.owner].cash -= toll; this.pay(o, toll, 'tolls'); this.emit('toll', { p: o, q: v.owner, n: b }); }
        }
        if (last) {
          v.x = NODES[b].x; v.z = NODES[b].z;
          if (v.sale) this.settleSale(v); else { v.st = 2; v.wait = 0; }
          continue;
        }
      }
      this.place(v);
    }
    this.trucks = this.trucks.filter(v => !v.dead);
  }
  place(v) {
    const a = NODES[v.path[v.leg]], b = NODES[v.path[v.leg + 1]], f = v.d / roadLen(v.path[v.leg], v.path[v.leg + 1]);
    v.x = a.x + (b.x - a.x) * f; v.z = a.z + (b.z - a.z) * f;
  }
  settleSale(v) {
    const e = v.k - 4, x = this.ex[e], bid = this.eqBid(e);
    this.pay(v.owner, bid, 'arms');
    x.price *= R.eqSellStep;
    x.stock.push(v.by);
    if (x.stock.length > R.eqStockMax) x.stock.shift();
    v.dead = true;
    this.emit('sale', { p: v.owner, k: e, v: bid });
  }

  stepWar(dt) {
    for (const g of this.regs) if (g.path) {
      const b = g.path[g.leg + 1], len = roadLen(g.path[g.leg], b);
      g.d += R.regSpeed * dt;
      if (g.d >= len) {
        g.d -= len; g.leg++;
        const foe = this.regs.some(o => !o.path && o.node === b && o.owner !== g.owner);
        if (g.leg === g.path.length - 1 || this.nodes[b].owner !== g.owner || foe) {
          g.path = null; g.node = b; g.d = 0; g.x = NODES[b].x; g.z = NODES[b].z;
          if (foe) this.emit('clash', { p: g.owner, n: b });
          continue;
        }
      }
      this.place(g);
    }
    for (let n = 4; n < NODES.length; n++) {
      const node = this.nodes[n], here = this.regs.filter(g => !g.path && g.node === n);
      const sides = new Set(here.map(g => g.owner));
      node.contested = sides.size > 1;
      if (node.contested) this.fight(node, n, here, dt);
      else if (sides.size === 1) {
        const o = here[0].owner;
        if (o >= 0 && node.owner !== o) {
          // The theme in one line: whose guns took this ground?
          const maker = here.find(g => g.by >= 0 && g.by !== o)?.by ?? -1;
          this.emit('take', { p: o, q: node.owner, n, maker });
          node.owner = o;
        }
        for (const g of here) if (g.med > 0 && g.hp < g.max) this.heal(g, dt);
      }
      if (node.owner >= 0) this.pay(node.owner, (n === HUB ? R.exchangeIncome : R.provinceIncome) * dt * (node.contested ? 0 : 1), 'land');
    }
    this.regs = this.regs.filter(g => g.hp > 0);
  }
  heal(g, dt) { const h = Math.min(R.medRate * dt, g.med, g.max - g.hp); g.hp += h; g.med -= h; }
  fight(node, n, here, dt) {
    const hits = [];
    for (const g of here) {
      const foes = here.filter(o => o.owner !== g.owner);
      const f = foes.reduce((a, b) => (b.hp < a.hp ? b : a));   // focus the weakest
      let dmg = g.dps * dt;
      if (g.ammo > 0) { dmg = R.weaponDps * dt; g.ammo -= dt; if (g.by >= 0 && g.by === f.owner) this.players[f.owner].stats.own += dmg; }
      hits.push([f, dmg]);
    }
    for (let [f, dmg] of hits) {
      if (f.owner === node.owner) dmg *= R.dugIn;
      if (f.armor > 0) { const soak = Math.min(f.armor, dmg * (1 - R.armorFactor)); f.armor -= soak; dmg -= soak; }
      f.hp -= dmg;
    }
    for (const g of here) {
      if (g.hp > 0) { if (g.med > 0) this.heal(g, dt); } else {
        if (g.owner >= 0) this.players[g.owner].stats.lost++;
        this.emit('rout', { p: g.owner, n });
      }
    }
  }

  // View for one seat. Rival warehouses stay hidden; everything else is on the table.
  view(i) {
    return {
      t: r2(this.t), left: r2(this.left), over: this.over,
      players: this.players.map(p => ({ cash: Math.floor(p.cash), price: p.price, dock: p.dock, queue: this.orders.filter(o => o.seller === p.i).length,
        embargo: p.embargo, making: p.prog >= 0 ? p.making : -1, stats: this.over ? p.stats : undefined })),
      you: i >= 0 ? this.privateView(this.players[i]) : null,
      trucks: this.trucks.map(v => ({ id: v.id, o: v.owner, k: v.k, x: r2(v.x), z: r2(v.z), st: v.st, air: v.air ? 1 : 0, sale: v.sale ? 1 : 0 })),
      regs: this.regs.map(g => ({ id: g.id, o: g.owner, x: r2(g.x), z: r2(g.z), n: g.path ? -1 : g.node, hp: r2(Math.max(0, g.hp) / g.max), w: g.ammo > 0 ? 1 : 0, a: g.armor > 0 ? 1 : 0, m: g.med > 0 ? 1 : 0 })),
      nodes: this.nodes.map(n => [n.owner, n.contested ? 1 : 0]),
      ex: this.ex.map((x, e) => ({ bid: this.eqBid(e), ask: this.eqAsk(e), stock: x.stock.length })),
      smug: this.smug.map(Math.ceil),
      shock: this.shock ? { e: this.shock.e, up: this.shock.mult > 1, left: Math.ceil(this.shock.left) } : null,
    };
  }
  privateView(p) {
    return { store: p.store.map(s => s.k), mill: r2(p.mill), line: p.line, prog: r2(p.prog), jam: p.prog >= 1,
      orders: [0, 1, 2, 3].map(k => this.orders.filter(o => o.buyer === p.i && o.k === k).length),
      coming: [0, 1, 2, 3, 4, 5, 6].map(k => this.trucks.filter(v => v.owner === p.i && v.k === k && !v.sale).length),
      regs: this.regs.filter(g => g.owner === p.i).length };
  }
}
