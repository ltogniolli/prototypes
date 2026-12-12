import { nextSeed } from '../../engine/random';
import {
  BASE_MODULES,
  ADV_MODULES,
  RELICS,
  MUTATIONS,
  EVENTS,
  RIVALS,
  CLIENTS,
  SEASON,
  RENTS,
  DRAIN_BASE,
  FERM_T,
  GAS_T,
  HOT_T,
  FREEZE_T,
  FERRO_BOOST,
  GELO_SPEED,
} from './catalog.ts';
import { simulateLine } from './production.ts';

export type Plan = ReturnType<typeof simulateLine>;
export type Product = Pick<Plan, 'temp' | 'press' | 'conc' | 'instab' | 'tags' | 'isRaw'> & {
  spoiled?: boolean;
};
export type Bottle = Product & {
  id: number;
  name: string;
  spoiled: boolean;
  fermStage: number;
  fermProg: number;
  gasProg: number;
};
export type Line = {
  id: number;
  name: string;
  base: Bottle | null;
  queue: string[];
  status: 'idle' | 'armed' | 'draining' | 'ready' | 'running';
  prog: number;
  dur: number;
  drainLeft: number;
  drainMax: number;
  locked: string[];
  plan: Plan | null;
  readyBatch: Bottle | null;
};
type Equipment = (typeof BASE_MODULES | typeof ADV_MODULES)[number];
export type Module = Equipment & {
  lockedBy: number | null;
  cdLeft: number;
  cdMax: number;
  hotLeft: number;
  consec: number;
  frozenLeft: number;
  hasResidue: boolean;
  storedTag: string | null;
};
type Relic = (typeof RELICS)[number];
type Option =
  | { kind: 'mod'; d: Equipment }
  | { kind: 'relic'; d: Relic }
  | { kind: 'cash'; d: { name: string; ic: string; desc: string } };
type Draft = { opts: Option[]; second: boolean; picksLeft: number; rerollCost: number };
export type Order = (typeof CLIENTS)[number] & {
  id: number;
  timeLeft: number;
  maxTime: number;
  rival: (typeof RIVALS)[number] | null;
  rivProg: number;
  rivMax: number;
  rivBoost?: boolean;
  tutSteal?: boolean;
};
type Stats = {
  deliveries: number;
  vesper: number;
  best: { name: string; val: number } | null;
  lost: Record<string, number>;
  expired: number;
  muts: string[];
};
type Offer = { id: number; price: number; left: number; max: number };
type Pointer = { clientX?: number; clientY?: number };
type WorkshopEffects = {
  sound: (name: string) => void;
  transfer: (line: number, slot: number) => void;
  toast: (message: string, kind: string) => void;
  floatCash: (label: string, ev?: Pointer) => void;
  afterTransfer: (done: () => void) => void;
  enterTutStep: (step: number) => void;
  draftVisible: (visible: boolean) => void;
} & Record<
  | 'renderAll'
  | 'renderHUD'
  | 'renderDraft'
  | 'renderFast'
  | 'saveRecord'
  | 'practiceStarted'
  | 'marketOpened'
  | 'gameOver'
  | 'victory'
  | 'victoryClosed',
  () => void
>;
type Dependencies = {
  seed?: number;
  random?: () => number;
  effects?: Partial<WorkshopEffects>;
};

export function createWorkshop({ seed, random: source = Math.random, effects = {} }: Dependencies = {}) {
  const record = { bestDay: 0, bestRevenue: 0, wins: 0, muts: [] as string[] };
  const state = {
    mode: 'menu' as 'menu' | 'tutorial' | 'practice' | 'real',
    paused: true,
    tutStep: 0,
    tutStealDone: false,
    tutTaskDeliver: false,
    tutTaskStore: false,
    practiceDone: 0,
    day: 1,
    endless: false,
    timeLeft: 90,
    elapsedTurn: 0,
    spawnSchedule: [2.5, 6.0, 10.0],
    nextAutoSpawn: 15,
    cash: 0, // excedentes acumulados (faturamento − aluguel)
    turnCash: 0, // faturamento do turno
    totalRevenue: 0,
    goal: RENTS[0], // aluguel do turno
    goalHit: false,
    event: EVENTS[0],
    nextEvent: EVENTS[1],
    relics: [] as Relic[],
    modules: [] as Module[],
    discovered: {} as Record<string, boolean>,
    orders: [] as Order[],
    activeLine: 0,
    lines: [
      {
        id: 0,
        name: 'LINHA A',
        base: null,
        queue: [],
        status: 'idle',
        prog: 0,
        dur: 0,
        drainLeft: 0,
        drainMax: DRAIN_BASE,
        locked: [],
        plan: null,
        readyBatch: null,
      },
      {
        id: 1,
        name: 'LINHA B',
        base: null,
        queue: [],
        status: 'idle',
        prog: 0,
        dur: 0,
        drainLeft: 0,
        drainMax: DRAIN_BASE,
        locked: [],
        plan: null,
        readyBatch: null,
      },
    ] as Line[],
    shelf: [null, null, null, null] as (Bottle | null)[],
    selectedShelfIdx: null as number | null,
    feed: [] as { icon: string; text: string }[],
    draft: null as Draft | null,
    secondBought: 0,
    stats: null as Stats | null,
    vesper: { next: 20, offer: null as Offer | null },
    uid: 1,
    randomState: seed == null ? null : seed >>> 0,
  };
  function random() {
    if (state.randomState === null) return source();
    state.randomState = nextSeed(state.randomState);
    return state.randomState / 4294967296;
  }

  function resetModules() {
    state.modules = BASE_MODULES.map((m) => newModuleState(m));
  }

  function hasRelic(id: string) {
    return state.relics.some((r) => r.id === id);
  }

  function simLine(line: Line) {
    return simulateLine(line, state, MUTATIONS);
  }

  function beginRealGame(keepDiscovered: boolean = false) {
    effects.marketOpened?.();
    if (seed !== undefined) {
      state.randomState = seed >>> 0;
      state.uid = 1;
    }
    resetModules();
    state.mode = 'real';
    state.paused = false;
    state.day = 1;
    state.endless = false;
    state.timeLeft = 90;
    state.elapsedTurn = 0;
    state.spawnSchedule = [2.5, 6.0, 10.0];
    state.nextAutoSpawn = 15;
    state.cash = 0;
    state.turnCash = 0;
    state.totalRevenue = 0;
    state.goal = rentFor(1);
    state.goalHit = false;
    state.event = EVENTS[0];
    state.nextEvent = EVENTS[1];
    state.relics = [];
    if (keepDiscovered !== true) state.discovered = {};
    state.orders = [];
    state.shelf = [null, null, null, null];
    state.selectedShelfIdx = null;
    state.feed = [];
    state.draft = null;
    state.secondBought = 0;
    state.stats = newStats();
    state.vesper = { next: 20, offer: null };
    state.activeLine = 0;
    resetLines();
    effects.renderAll?.();
  }

  function isModuleAllowedInTut(mId: string) {
    if (state.mode !== 'tutorial') return true;
    const s = state.tutStep;
    if (s === 2 || s === 6) return mId === 'serpentina' || mId === 'injetor';
    if (s === 5) return mId === 'caldeira' || mId === 'redutor' || mId === 'infusor';
    if (s === 9) return mId === 'serpentina' && !!state.lines[1].base;
    return false;
  }

  function canFireLineInTut(lIdx: number) {
    if (state.mode !== 'tutorial') return true;
    const l = state.lines[lIdx],
      q = l.queue,
      s = state.tutStep;
    const has = (...ids: string[]) => q.length === ids.length && ids.every((id) => q.includes(id));
    if (s === 2) return lIdx === 0 && has('serpentina', 'injetor');
    if (s === 5) return lIdx === 0 && has('caldeira', 'redutor', 'infusor');
    if (s === 6) return lIdx === 1 && has('serpentina', 'injetor');
    if (s === 9) return lIdx === 1 && !!l.base && has('serpentina');
    return false;
  }

  function canStoreLineInTut(lIdx: number) {
    if (state.mode !== 'tutorial') return true;
    return state.tutStep === 8 && lIdx === 1 && !state.tutTaskStore;
  }

  function canDeliverLineInTut(lIdx: number) {
    if (state.mode !== 'tutorial') return true;
    const s = state.tutStep;
    if (s === 4 && lIdx === 0) return true;
    if (s === 8 && lIdx === 0 && !state.tutTaskDeliver) return true;
    if (s === 11 && lIdx === 1) return true;
    return false;
  }

  function canTrashLineInTut() {
    return state.mode !== 'tutorial';
  }

  function spawnOrder(friendly = false, forcedArch: string | null = null) {
    let tpl;
    if (forcedArch) {
      tpl = CLIENTS.find((c) => c.arch === forcedArch);
    } else {
      let pool = CLIENTS;
      // Abertura do Turno 1: nada que exija estoque maturado na prateleira
      if (state.mode === 'real' && state.day === 1 && state.elapsedTurn < 20)
        pool = CLIENTS.filter((c) => c.arch !== 'clandestino');
      tpl = pool[Math.floor(random() * pool.length)];
    }
    if (!tpl) return;
    const maxTime = friendly ? 95 : 38 + Math.floor(random() * 18);
    let rival = null,
      rivMax = 999;

    if (!friendly && random() < 0.65) {
      const pref = RIVALS.find((r) => r.prefs.includes(tpl.arch));
      rival = pref && random() < 0.7 ? pref : RIVALS[Math.floor(random() * RIVALS.length)];
      rivMax = 18 + Math.floor(random() * 14);
      if (rival.id === 'gelo') rivMax = Math.round(rivMax * GELO_SPEED);
    }

    state.orders.push({ id: state.uid++, ...tpl, timeLeft: maxTime, maxTime, rival, rivProg: 0, rivMax });
    effects.sound?.('tube');
  }

  function checkReqPill(batch: Product | null, order: Order, pillId: string) {
    if (!batch || batch.isRaw || batch.spoiled) return false;
    const r = order.reqs;
    if (pillId === 'cold') return batch.temp <= (r.maxTemp ?? -2);
    if (pillId === 'hot') return batch.temp >= (r.minTemp ?? 2);
    if (pillId === 'press') return batch.press >= (r.minPress ?? 3);
    if (pillId === 'conc') return batch.conc >= (r.minConc ?? 2);
    if (pillId === 'safe') {
      if (hasRelic('contrabando') && !order.clandestine) return true;
      return batch.instab <= (r.maxInstab ?? 2);
    }
    if (pillId === 'tag') return r.anyTag ? r.anyTag.some((t) => batch.tags.includes(t)) : false;
    return false;
  }

  function matchesOrder(batch: Product | null, order: Order) {
    if (!batch || batch.isRaw || batch.spoiled) return false;
    return order.pills.every((p) => checkReqPill(batch, order, p.id));
  }

  function calcPrice(batch: Product, order: Order) {
    const urg = order.maxTime > 200 ? 1 : 0.75 + 0.25 * (order.timeLeft / order.maxTime);
    let v = order.price * urg;

    if (batch.tags.includes('Cristalizado')) v *= 1.2;
    if (batch.tags.includes('Caramelizado')) v *= 1.8;
    if (batch.tags.includes('Espuma Densa')) v *= 1.6;
    if (batch.tags.includes('Safra Rara')) v *= 2.0;
    if (batch.tags.includes('Elixir Volátil')) {
      if (order.clandestine) v *= 2.4;
      else if (!hasRelic('contrabando')) v *= 0.6;
    } else {
      // Desconto de risco: −12% por ponto de instabilidade acima de Seguro (clandestinos pagam +10%)
      v *= riskFactor(batch, order);
    }

    if (hasRelic('contrabando') && !order.clandestine && batch.instab > 5) v *= 1 + 0.25 * (batch.instab - 5);
    const hasMut = ['Cristalizado', 'Caramelizado', 'Espuma Densa', 'Elixir Volátil'].some((t) =>
      batch.tags.includes(t),
    );
    if (hasRelic('luxo') && hasMut) v *= 1.3;

    if (state.mode === 'real') {
      if (state.event.id === 'calor' && order.reqs.maxTemp !== undefined && order.reqs.maxTemp <= -2)
        v *= 1.5;
      if (state.event.id === 'blitz') {
        if (batch.instab >= 3 && !hasRelic('contrabando')) v *= 0.6;
        else if (batch.instab <= 2) v *= 1.3;
      }
      if (state.event.id === 'festival' && ['Fermentado', 'Safra Rara'].some((t) => batch.tags.includes(t)))
        v *= 1.8;
    }
    return Math.round(v);
  }

  function selectLine(idx: number) {
    if (state.mode === 'tutorial') {
      const forced = { 2: 0, 5: 0, 6: 1, 9: 1 }[state.tutStep];
      if (forced !== undefined && idx !== forced) return;
    }
    state.activeLine = idx;
    state.selectedShelfIdx = null;
    effects.sound?.('click');
    effects.renderAll?.();
  }

  function addModule(mId: string) {
    if (state.mode === 'menu') return;
    if (state.mode === 'tutorial' && !isModuleAllowedInTut(mId)) return;
    const line = state.lines[state.activeLine];
    if (line.status !== 'idle') return;
    const m = state.modules.find((x) => x.id === mId);
    if (!m || m.lockedBy !== null || m.cdLeft > 0 || m.frozenLeft > 0) return;
    if (line.queue.length >= 4 || line.queue.includes(mId)) return;

    line.queue.push(mId);
    m.lockedBy = state.activeLine;
    effects.sound?.('click');
    effects.renderAll?.();
  }

  function removeMod(lIdx: number, sIdx: number, _ev?: Pointer) {
    const l = state.lines[lIdx];
    if (l.status !== 'idle') return;
    const [mId] = l.queue.splice(sIdx, 1);
    const m = state.modules.find((x) => x.id === mId);
    if (m && m.lockedBy === lIdx) m.lockedBy = null;
    effects.sound?.('click');
    effects.renderAll?.();
  }

  function clearLine(lIdx: number, _ev?: Pointer) {
    const l = state.lines[lIdx];
    if (l.status !== 'idle') return;
    if (l.base) {
      const emp = state.shelf.findIndex((s) => s === null);
      if (emp === -1) {
        effects.toast?.('Prateleira cheia: libere um slot para devolver a garrafa-base.', 'warn');
        return;
      }
      state.shelf[emp] = l.base;
      l.base = null;
    }
    l.queue.forEach((mId) => {
      const m = state.modules.find((x) => x.id === mId);
      if (m && m.lockedBy === lIdx) m.lockedBy = null;
    });
    l.queue = [];
    effects.sound?.('click');
    effects.renderAll?.();
  }

  function fireLine(lIdx: number, _ev?: Pointer) {
    const l = state.lines[lIdx];
    if (l.status !== 'idle') return;
    if (state.mode === 'tutorial' && !canFireLineInTut(lIdx)) return;

    const minM = l.base ? 1 : 2;
    if (l.queue.length < minM) {
      effects.toast?.(`Acople ao menos ${minM} módulos.`, 'warn');
      return;
    }

    const plan = simLine(l);
    l.prog = 0;
    l.dur = plan.dur;
    l.plan = plan;
    l.locked = [...l.queue];
    l.locked.forEach((id) => {
      const m = state.modules.find((x) => x.id === id);
      if (m) m.lockedBy = lIdx;
    });

    effects.sound?.('fire');
    rivalsReactToPlan(plan);

    if (state.mode === 'tutorial') {
      if (state.tutStep === 5) {
        // Linha A fica engatilhada e parte junto com a Linha B
        l.status = 'armed';
        enterTutStep(6);
        return;
      }
      l.status = 'running';
      enterTutStep(state.tutStep + 1); // 2→3, 6→7, 9→10
      return;
    }

    l.status = 'running';
    effects.renderAll?.();
  }

  function finishLine(l: Line) {
    const r = l.plan;
    if (!r) return;
    const inTut = state.mode === 'tutorial';

    state.modules.forEach((m) => {
      if (l.locked.includes(m.id)) {
        m.lockedBy = null;
        let cd = m.cd;
        if (m.id === 'injetor' && state.mode === 'real' && state.event.id === 'gas') cd *= 2;
        m.cdLeft = cd;
        m.cdMax = cd;
        if (m.id === 'caldeira') m.hotLeft = HOT_T;
        if (m.id === 'serpentina') {
          m.consec++;
          if (m.consec >= 2 && !inTut) {
            m.frozenLeft = FREEZE_T;
            m.consec = 0;
            effects.toast?.('❄️ Serpentina congelou por 6s!', 'warn');
          }
        }
        if (m.id === 'redutor') m.hasResidue = !m.hasResidue;
        if (m.id === 'centrifuga') m.consec++;
        if (m.id === 'infusor') {
          if (r.aroma) {
            m.storedTag = null; // aroma gasto neste lote
          } else {
            const a = ['Safra Rara', 'Fermentado'].find((t) => r.tags.includes(t));
            if (a) m.storedTag = a;
          }
        }
      } else {
        if (m.id === 'serpentina' || m.id === 'centrifuga') m.consec = 0;
      }
    });

    r.muts.forEach((k) => {
      if (!state.discovered[k]) {
        state.discovered[k] = true;
        if (state.stats) state.stats.muts.push(MUTATIONS[k].name);
        recordMutation(k);
        effects.sound?.('disc');
        effects.toast?.(`⚡ Nova Mutação: ${MUTATIONS[k].name}!`, 'disc');
      }
    });

    let batch;
    if (r.isRaw) {
      effects.sound?.('burst');
      effects.toast?.('💥 Estouro de Lote! Gerou Essência Bruta.', 'warn');
      batch = {
        id: state.uid++,
        name: 'Essência Bruta',
        temp: 0,
        press: 0,
        conc: 4,
        instab: 0,
        tags: ['Essência Bruta'],
        isRaw: true,
        spoiled: false,
        fermStage: 0,
        fermProg: 0,
        gasProg: 0,
      };
      if (hasRelic('recirc')) {
        const other = state.lines[l.id === 0 ? 1 : 0];
        if (other.status === 'running' && other.plan) {
          other.prog = Math.min(other.dur, other.prog + 1.5);
          other.plan.press += 2;
          other.plan.temp += 1;
          effects.toast?.('🔄 Válvula de Recirculação acelerou a outra linha!', 'good');
        }
      }
    } else {
      effects.sound?.('done');
      const nm =
        r.tags[0] || (r.temp <= -2 ? 'Tônico Gélido' : r.conc >= 4 ? 'Extrato Denso' : 'Tônico Artesanal');
      batch = {
        id: state.uid++,
        name: nm,
        temp: r.temp,
        press: r.press,
        conc: r.conc,
        instab: r.instab,
        tags: r.tags,
        isRaw: false,
        spoiled: false,
        fermStage: 0,
        fermProg: 0,
        gasProg: 0,
      };
    }

    l.status = 'ready';
    l.readyBatch = batch;
    l.prog = l.dur;
    l.base = null;
    l.queue = [];
    l.locked = [];
    l.plan = null;

    // Tutorial: etapas de espera avançam sozinhas
    if (inTut) {
      if (state.tutStep === 3 && l.id === 0) {
        enterTutStep(4);
        return;
      }
      if (state.tutStep === 7 && state.lines.every((x) => x.status === 'ready')) {
        enterTutStep(8);
        return;
      }
      if (state.tutStep === 10 && l.id === 1) {
        enterTutStep(11);
        return;
      }
    }

    effects.renderAll?.();
  }

  function releaseLineWithDrain(l: Line) {
    // Purga: lote Arriscado dobra a drenagem; Perigoso (ou estouro) triplica
    const b = l.readyBatch;
    const mult = !b ? 1 : b.isRaw || b.instab >= 6 ? 3 : b.instab >= 3 ? 2 : 1;
    l.readyBatch = null;
    l.status = 'draining';
    l.drainMax = DRAIN_BASE * mult;
    l.drainLeft = l.drainMax;
    if (b && mult > 1 && state.mode !== 'tutorial') {
      effects.toast?.(
        `⚠️ ${b.isRaw ? 'Estouro' : mult === 3 ? 'Lote Perigoso' : 'Lote Arriscado'}: purga da ${l.name} ${mult}× mais longa.`,
        'warn',
      );
    }
  }

  function storeLineBatch(lIdx: number, _ev?: Pointer) {
    const l = state.lines[lIdx];
    if (l.status !== 'ready' || !l.readyBatch) return;
    if (state.mode === 'tutorial' && !canStoreLineInTut(lIdx)) return;

    const slot = state.shelf.findIndex((s) => s === null);
    if (slot === -1) {
      effects.toast?.('Prateleira cheia! Descarte ou entregue uma garrafa.', 'warn');
      return;
    }

    state.shelf[slot] = l.readyBatch;
    effects.transfer?.(lIdx, slot);
    releaseLineWithDrain(l);
    effects.sound?.('click');

    if (state.mode === 'tutorial' && state.tutStep === 8 && lIdx === 1) {
      state.tutTaskStore = true;
      tutCheckPivotDone();
    }
    effects.renderAll?.();
  }

  function trashLineBatch(lIdx: number, _ev?: Pointer) {
    if (!canTrashLineInTut()) return;
    const l = state.lines[lIdx];
    if (l.status !== 'ready') return;
    releaseLineWithDrain(l);
    effects.sound?.('click');
    effects.renderAll?.();
  }

  function deliverLineToOrder(lIdx: number, oId: number, ev?: Pointer) {
    const l = state.lines[lIdx];
    if (l.status !== 'ready' || !l.readyBatch) return;
    if (state.mode === 'tutorial' && !canDeliverLineInTut(lIdx)) return;
    const oIdx = state.orders.findIndex((o) => o.id === oId);
    if (oIdx === -1) return;
    const o = state.orders[oIdx];
    if (!matchesOrder(l.readyBatch, o)) return;

    const val = calcPrice(l.readyBatch, o);
    earn(val, o.name);
    state.orders.splice(oIdx, 1);
    releaseLineWithDrain(l);

    effects.sound?.('cash');
    effects.floatCash?.(`+₡ ${val}`, ev);

    if (state.mode === 'tutorial') {
      if (state.tutStep === 4) {
        enterTutStep(5);
        return;
      }
      if (state.tutStep === 11) {
        enterTutStep(12);
        return;
      }
      if (state.tutStep === 8) {
        state.tutTaskDeliver = true;
        tutCheckPivotDone();
      }
      effects.renderAll?.();
      return;
    }

    onAfterDeliver();
  }

  function deliverShelfToOrder(bIdx: number, oId: number, ev?: Pointer) {
    if (state.mode === 'tutorial') return;
    const b = state.shelf[bIdx];
    const oIdx = state.orders.findIndex((o) => o.id === oId);
    if (!b || oIdx === -1 || !matchesOrder(b, state.orders[oIdx])) return;

    const val = calcPrice(b, state.orders[oIdx]);
    earn(val, state.orders[oIdx].name);
    state.shelf[bIdx] = null;
    if (state.selectedShelfIdx === bIdx) state.selectedShelfIdx = null;
    state.orders.splice(oIdx, 1);

    effects.sound?.('cash');
    effects.floatCash?.(`+₡ ${val}`, ev);
    onAfterDeliver();
  }

  function onAfterDeliver() {
    if (state.mode === 'practice') {
      state.practiceDone++;
      if (state.practiceDone >= 3) {
        enterTutStep(13);
        return;
      }
      spawnOrder(true);
    } else if (state.mode === 'real') {
      if (state.orders.length < 3) spawnOrder(false);
    }
    effects.renderAll?.();
  }

  function quickDeliverLine(lIdx: number, ev?: Pointer) {
    const l = state.lines[lIdx];
    if (l.status !== 'ready' || !l.readyBatch) return;
    let best = null,
      bestV = -1;
    for (const o of state.orders) {
      if (matchesOrder(l.readyBatch, o)) {
        const v = calcPrice(l.readyBatch, o);
        if (v > bestV) {
          bestV = v;
          best = o;
        }
      }
    }
    if (best) deliverLineToOrder(lIdx, best.id, ev);
    else effects.toast?.('Nenhum pedido atual aceita este lote.', 'warn');
  }

  function quickDeliverShelf(bIdx: number, ev?: Pointer) {
    const b = state.shelf[bIdx];
    if (!b || b.spoiled || b.isRaw) return;
    let best = null,
      bestV = -1;
    for (const o of state.orders) {
      if (matchesOrder(b, o)) {
        const v = calcPrice(b, o);
        if (v > bestV) {
          bestV = v;
          best = o;
        }
      }
    }
    if (best) deliverShelfToOrder(bIdx, best.id, ev);
    else effects.toast?.('Nenhum pedido atual aceita esta garrafa.', 'warn');
  }

  function selectShelfBottle(bIdx: number) {
    if (state.mode === 'tutorial' || !state.shelf[bIdx]) return;
    state.selectedShelfIdx = state.selectedShelfIdx === bIdx ? null : bIdx;
    effects.sound?.('click');
    effects.renderAll?.();
  }

  function pourBottle(bIdx: number, _ev?: Pointer) {
    if (state.mode === 'tutorial' && state.tutStep !== 9) return;
    const b = state.shelf[bIdx];
    if (!b || b.spoiled) return;
    const l = state.lines[state.activeLine];
    if (l.status !== 'idle' || l.base) {
      effects.toast?.('Selecione uma linha livre para injetar.', 'warn');
      return;
    }
    l.base = b;
    state.shelf[bIdx] = null;
    if (state.selectedShelfIdx === bIdx) state.selectedShelfIdx = null;
    effects.sound?.('click');
    effects.renderAll?.();
  }

  function trashBottle(bIdx: number, _ev?: Pointer) {
    if (state.mode === 'tutorial') return;
    state.shelf[bIdx] = null;
    if (state.selectedShelfIdx === bIdx) state.selectedShelfIdx = null;
    effects.sound?.('click');
    effects.renderAll?.();
  }

  function addFeed(icon: string, text: string) {
    state.feed.unshift({ icon, text });
    if (state.feed.length > 3) state.feed.pop();
  }

  function endTurn() {
    state.paused = true;
    state.vesper.offer = null;
    state.totalRevenue += state.turnCash;
    record.bestRevenue = Math.max(record.bestRevenue, state.totalRevenue);

    if (state.turnCash < state.goal) {
      effects.saveRecord?.();
      effects.sound?.('rival');
      effects.gameOver?.();
      return;
    }

    // Aluguel pago: só o excedente entra no caixa
    state.cash += state.turnCash - state.goal;
    record.bestDay = Math.max(record.bestDay, state.day);
    effects.sound?.('disc');

    if (state.day === SEASON && !state.endless) {
      record.wins++;
      effects.saveRecord?.();
      effects.victory?.();
      return;
    }

    effects.saveRecord?.();
    openDraft();
  }

  function pickDraft(i: number) {
    const d = state.draft;
    if (!d || !d.opts[i]) return;
    const opt = d.opts.splice(i, 1)[0];
    if (opt.kind === 'relic') state.relics.push(opt.d);
    else if (opt.kind === 'mod') state.modules.push(newModuleState(opt.d));
    else state.cash += 120;

    d.picksLeft--;
    if (d.picksLeft > 0 && d.opts.length > 0) {
      effects.sound?.('click');
      effects.renderDraft?.();
      effects.renderAll?.();
      return;
    }
    startNextTurn();
  }

  function newModuleState(m: Equipment): Module {
    return {
      ...m,
      lockedBy: null,
      cdLeft: 0,
      cdMax: m.cd,
      hotLeft: 0,
      consec: 0,
      frozenLeft: 0,
      hasResidue: false,
      storedTag: null,
    };
  }

  function resetLines() {
    state.lines.forEach((l) => {
      l.base = null;
      l.queue = [];
      l.status = 'idle';
      l.prog = 0;
      l.dur = 0;
      l.drainLeft = 0;
      l.drainMax = DRAIN_BASE;
      l.locked = [];
      l.plan = null;
      l.readyBatch = null;
    });
  }

  function riskFactor(batch: Product, order: Order) {
    if (batch.instab <= 2) return 1;
    const pts = batch.instab - 2;
    if (order.clandestine) return 1 + 0.1 * pts;
    if (hasRelic('contrabando')) return 1;
    return Math.max(0.4, 1 - 0.12 * pts);
  }

  function isFermenting(b: Bottle) {
    return (
      !b.isRaw &&
      !b.spoiled &&
      !b.tags.includes('Cristalizado') &&
      ((b.conc >= 4 && b.temp >= 0) || b.fermStage > 0)
    );
  }

  function startTutorial() {
    resetModules();
    state.mode = 'tutorial';
    state.paused = true;
    state.tutStep = 1;
    state.tutStealDone = false;
    state.tutTaskDeliver = false;
    state.tutTaskStore = false;
    state.orders = [];
    state.shelf = [null, null, null, null];
    state.selectedShelfIdx = null;
    state.cash = 0;
    state.turnCash = 0;
    state.goalHit = false;
    state.relics = [];
    state.discovered = {};
    state.feed = [];
    state.event = EVENTS[0];
    state.stats = newStats();
    state.vesper = { next: 20, offer: null };
    state.activeLine = 0;
    resetLines();
    enterTutStep(1);
  }

  function enterTutStep(step: number) {
    state.tutStep = step;
    state.paused = ![3, 7, 10].includes(step);
    if (step === 1) {
      state.orders = [tutOrder('clube')];
    }
    if (step === 2) {
      state.activeLine = 0;
    }
    if (step === 5) {
      tutFreshBench();
      state.activeLine = 0;
      state.orders = [
        tutOrder('bar', { rival: RIVALS[0], rivProg: 18, rivMax: 100, tutSteal: true }),
        tutOrder('confeitaria'),
      ];
    }
    if (step === 6) {
      state.activeLine = 1;
    }
    if (step === 7) {
      state.tutStealDone = false;
      state.lines[0].status = 'running';
      state.lines[1].status = 'running';
    }
    if (step === 8) {
      state.orders = state.orders.filter((o) => !o.tutSteal);
      state.tutTaskDeliver = false;
      state.tutTaskStore = false;
    }
    if (step === 9) {
      tutFreshBench();
      state.activeLine = 1;
      state.orders = [tutOrder('expedicao')];
    }
    if (step === 13) {
      state.mode = 'tutorial';
    }
    effects.enterTutStep?.(step);
  }
  function nextTutorial() {
    if (state.mode !== 'tutorial') return;
    if (state.tutStep === 1) enterTutStep(2);
    else if (state.tutStep === 12) startPractice();
    else if (state.tutStep === 13) beginRealGame(true);
  }
  function tutCheckPivotDone() {
    if (!state.tutTaskDeliver || !state.tutTaskStore) return;
    const complete = () => {
      if (state.mode === 'tutorial' && state.tutStep === 8 && state.tutTaskDeliver && state.tutTaskStore)
        enterTutStep(9);
    };
    if (effects.afterTransfer) effects.afterTransfer(complete);
    else complete();
  }
  function startPractice() {
    tutFreshBench();
    state.mode = 'practice';
    state.paused = false;
    state.practiceDone = 0;
    state.activeLine = 0;

    state.orders = [];
    const slot = state.shelf.findIndex((s) => s === null);
    if (slot !== -1) {
      state.shelf[slot] = {
        id: state.uid++,
        name: 'Extrato do Mestre',
        temp: 1,
        press: 0,
        conc: 4,
        instab: 0,
        tags: [],
        isRaw: false,
        spoiled: false,
        fermStage: 0,
        fermProg: 19,
        gasProg: 0,
      };
    }
    spawnOrder(true, 'clandestino');
    spawnOrder(true, 'clube');
    spawnOrder(true, 'doca');
    effects.practiceStarted?.();
  }
  function tutOrder(
    arch: string,
    extra: Partial<Pick<Order, 'rival' | 'rivProg' | 'rivMax' | 'tutSteal'>> = {},
  ): Order {
    return {
      id: state.uid++,
      ...CLIENTS.find((c) => c.arch === arch)!,
      timeLeft: 999,
      maxTime: 999,
      rival: null,
      rivProg: 0,
      rivMax: 999,
      ...(extra || {}),
    };
  }

  function tutFreshBench() {
    state.modules.forEach((m) => {
      m.cdLeft = 0;
      m.frozenLeft = 0;
      m.hotLeft = 0;
      m.consec = 0;
      m.hasResidue = false;
      m.storedTag = null;
    });
    state.lines.forEach((l) => {
      if (l.status === 'draining') {
        l.status = 'idle';
        l.drainLeft = 0;
      }
    });
  }

  function earn(val: number, who: string) {
    state.turnCash += val;
    if (state.mode !== 'real') {
      state.cash += val;
      return;
    }
    const st = state.stats!;
    if (who === 'Madame Vesper') st.vesper++;
    else st.deliveries++;
    if (!st.best || val > st.best.val) st.best = { name: who, val };
    if (!state.goalHit && state.turnCash >= state.goal) {
      state.goalHit = true;
      effects.sound?.('disc');
      effects.toast?.('🏁 Aluguel do turno garantido! O que entrar agora vira caixa.', 'good');
    }
  }

  function draftPool(): Option[] {
    const poolR = RELICS.filter((r) => !hasRelic(r.id)).map((r) => ({ kind: 'relic' as const, d: r }));
    const poolM = ADV_MODULES.filter((m) => !state.modules.some((x) => x.id === m.id)).map((m) => ({
      kind: 'mod' as const,
      d: m,
    }));
    return [...poolR, ...poolM];
  }

  function rollDraftOpts() {
    const opts = draftPool()
      .sort(() => random() - 0.5)
      .slice(0, 3);
    if (opts.length < 3)
      opts.push({
        kind: 'cash',
        d: { name: 'Fundo Portuário', ic: 'coin', desc: 'Bônus imediato de ₡ 120 no caixa.' },
      });
    return opts;
  }

  function shopCosts() {
    // O caixa agora só recebe excedentes, então os preços são menores que na v2
    const extra = state.shelf.length - 4;
    return {
      reroll: state.draft!.rerollCost,
      second: 220 + 150 * state.secondBought,
      shelf: extra >= 2 ? null : 130 + 90 * extra,
    };
  }

  function buyReroll() {
    const d = state.draft;
    if (!d || state.cash < d.rerollCost || draftPool().length <= 3) return;
    state.cash -= d.rerollCost;
    d.rerollCost += 30;
    d.opts = rollDraftOpts();
    effects.sound?.('tube');
    effects.renderDraft?.();
    effects.renderHUD?.();
  }

  function buySecond() {
    const d = state.draft;
    if (!d || d.second || d.opts.length < 2) return;
    const cost = shopCosts().second;
    if (state.cash < cost) return;
    state.cash -= cost;
    d.second = true;
    d.picksLeft++;
    state.secondBought++;
    effects.sound?.('cash');
    effects.renderDraft?.();
    effects.renderHUD?.();
  }

  function buyShelf() {
    const d = state.draft;
    if (!d) return;
    const cost = shopCosts().shelf;
    if (cost === null || state.cash < cost) return;
    state.cash -= cost;
    state.shelf.push(null);
    effects.sound?.('cash');
    effects.renderDraft?.();
    effects.renderAll?.();
  }

  function startNextTurn() {
    state.draft = null;
    state.day++;
    state.timeLeft = 90;
    state.elapsedTurn = 0;
    state.spawnSchedule = [2.5, 6.0, 10.0];
    state.nextAutoSpawn = 15;
    state.turnCash = 0;
    state.goalHit = false;
    state.goal = rentFor(state.day);
    state.orders = [];
    state.stats = newStats();
    state.vesper = { next: 20, offer: null };
    state.event = state.nextEvent;
    const others = EVENTS.filter((e) => e.id !== state.event.id && e.id !== 'comum');
    state.nextEvent = others[Math.floor(random() * others.length)];

    effects.draftVisible?.(false);
    state.paused = false;
    effects.sound?.('fire');
    effects.renderAll?.();
  }

  function quoteBatch(
    q: { kind: 'line'; idx: number } | { kind: 'shelf'; idx: number } | { kind: 'plan'; batch: Plan },
  ) {
    if (q.kind === 'line') return state.lines[q.idx].readyBatch;
    if (q.kind === 'shelf') return state.shelf[q.idx];
    return q.batch;
  }

  function getOrderPreview():
    { kind: 'plan'; batch: Plan; label: string } | { kind: 'ready'; batch: Bottle; label: string } | null {
    // O que as etiquetas dos pedidos comparam: garrafa selecionada > linha ativa (pronta ou em plano) > outra linha
    const sel = state.selectedShelfIdx;
    if (sel !== null && state.shelf[sel])
      return { batch: state.shelf[sel], kind: 'ready', label: `Prateleira #${sel + 1}` };
    const al = state.lines[state.activeLine];
    if (al.status === 'ready' && al.readyBatch)
      return { batch: al.readyBatch, kind: 'ready', label: al.name };
    if ((al.status === 'running' || al.status === 'armed') && al.plan)
      return { batch: al.plan, kind: 'plan', label: al.name };
    if (al.status === 'idle' && (al.queue.length > 0 || al.base))
      return { batch: simLine(al), kind: 'plan', label: al.name };
    const other = state.lines[state.activeLine === 0 ? 1 : 0];
    if (other.status === 'ready' && other.readyBatch)
      return { batch: other.readyBatch, kind: 'ready', label: other.name };
    if (other.status === 'running' && other.plan)
      return { batch: other.plan, kind: 'plan', label: other.name };
    return null;
  }

  type Source = { kind: 'line' | 'shelf'; idx: number };
  function findDeliverSource(o: Order): Source | null {
    const sel = state.selectedShelfIdx;
    if (sel !== null && state.shelf[sel] && matchesOrder(state.shelf[sel], o) && state.mode !== 'tutorial') {
      return { kind: 'shelf', idx: sel };
    }
    let src: Source | null = null,
      bestV = 0;
    state.lines.forEach((l, li) => {
      if (l.status === 'ready' && l.readyBatch && matchesOrder(l.readyBatch, o) && canDeliverLineInTut(li)) {
        const v = calcPrice(l.readyBatch, o);
        if (v > bestV) {
          bestV = v;
          src = { kind: 'line', idx: li };
        }
      }
    });
    if (!src && state.mode !== 'tutorial') {
      state.shelf.forEach((b, bi) => {
        if (b && matchesOrder(b, o)) {
          const v = calcPrice(b, o);
          if (v > bestV) {
            bestV = v;
            src = { kind: 'shelf', idx: bi };
          }
        }
      });
    }
    return src;
  }

  function rentFor(day: number) {
    if (day <= SEASON) return RENTS[day - 1];
    return Math.round((RENTS[SEASON - 1] * Math.pow(1.15, day - SEASON)) / 10) * 10;
  }

  function newStats(): Stats {
    return {
      deliveries: 0,
      vesper: 0,
      best: null,
      lost: { ferro: 0, gelo: 0, vesper: 0 },
      expired: 0,
      muts: [] as string[],
    };
  }

  function rivalsReactToPlan(plan: Plan) {
    // Gelo Seco Co.: rápida, mas recua quando vê um lote seu a caminho que atende o pedido
    if (state.mode !== 'real') return;
    state.orders.forEach((o) => {
      if (o.rival && o.rival.id === 'gelo' && matchesOrder(plan, o)) {
        addFeed('snow', `Gelo Seco Co. recuou de ${o.name}`);
        effects.toast?.(`❄️ Gelo Seco Co. viu seu lote a caminho e desistiu de ${o.name}.`, 'good');
        o.rival = null;
        o.rivProg = 0;
        o.rivMax = 999;
        o.rivBoost = false;
      }
    });
  }

  function vesperPrice(b: Bottle) {
    // Madame Vesper paga pouco — mais por fermentados e voláteis, que ela adora
    let v = 28 + 6 * Math.max(0, b.conc) + 4 * Math.max(0, b.press);
    if (b.tags.includes('Fermentado')) v += 30;
    if (b.tags.includes('Safra Rara')) v += 70;
    if (b.tags.includes('Elixir Volátil')) v += 60;
    if (['Cristalizado', 'Caramelizado', 'Espuma Densa'].some((t) => b.tags.includes(t))) v += 15;
    return Math.round(v);
  }

  function sellToVesper(bIdx: number, ev?: Pointer) {
    const b = state.shelf[bIdx];
    const offer = state.vesper.offer;
    if (state.mode !== 'real' || !b || !offer || offer.id !== b.id) return;
    earn(offer.price, 'Madame Vesper');
    state.shelf[bIdx] = null;
    if (state.selectedShelfIdx === bIdx) state.selectedShelfIdx = null;
    addFeed('candle', `Madame Vesper comprou ${b.name} por ₡ ${offer.price}`);
    state.vesper.offer = null;
    state.vesper.next = 18 + random() * 10;
    effects.sound?.('cash');
    effects.floatCash?.(`+₡ ${offer.price}`, ev);
    effects.renderAll?.();
  }

  function deadlineInfo(o: Order) {
    // Barra única do pedido: prazo do rival, se houver; senão, a paciência do cliente
    if (o.rival) {
      return {
        frac: Math.max(0, 1 - o.rivProg / o.rivMax),
        txt: o.tutSteal ? 'em disputa' : Math.max(0, Math.ceil(o.rivMax - o.rivProg)) + 's',
      };
    }
    if (o.maxTime > 200) return { frac: 1, txt: 'sem pressa' };
    return { frac: Math.max(0, o.timeLeft / o.maxTime), txt: Math.max(0, Math.ceil(o.timeLeft)) + 's' };
  }

  function stepGame(dt: number) {
    if (state.paused || state.mode === 'menu' || (state.mode === 'real' && state.timeLeft <= 0)) return;
    let full = false;

    // Recuperação, calor residual e congelamento dos módulos
    state.modules.forEach((m) => {
      (['cdLeft', 'hotLeft', 'frozenLeft'] as const).forEach((k) => {
        if (m[k] > 0) {
          m[k] = Math.max(0, m[k] - dt);
          if (m[k] === 0) full = true;
        }
      });
    });

    state.lines.forEach((l) => {
      if (l.status === 'draining') {
        l.drainLeft = Math.max(0, l.drainLeft - dt);
        if (l.drainLeft === 0) {
          l.status = 'idle';
          full = true;
        }
      } else if (l.status === 'running') {
        l.prog += dt;
        if (l.prog >= l.dur) {
          finishLine(l);
          full = true;
        }
      }
    });

    // Tutorial (corrida): roubo roteirizado da Ferro & Vapor
    if (state.mode === 'tutorial' && state.tutStep === 7 && !state.tutStealDone) {
      const o = state.orders.find((x) => x.tutSteal);
      if (o) {
        o.rivProg += dt * 45;
        if (o.rivProg >= o.rivMax) {
          state.tutStealDone = true;
          state.orders = state.orders.filter((x) => !x.tutSteal);
          effects.sound?.('rival');
          addFeed('gear', `Ferro & Vapor fechou Bar do Vapor`);
          effects.toast?.('⚠️ Ferro & Vapor levou o pedido do Bar do Vapor!', 'warn');
          full = true;
        }
      }
    }

    // Prateleira Viva (Prática e Jogo Real)
    if (state.mode === 'real' || state.mode === 'practice') {
      const fermSpeed = hasRelic('barril') ? 1.45 : 1.0;
      state.shelf.forEach((b) => {
        if (!b || b.isRaw || b.spoiled || b.tags.includes('Cristalizado')) return;

        if (b.press > 0) {
          b.gasProg += dt;
          if (b.gasProg >= GAS_T) {
            b.gasProg = 0;
            b.press = Math.max(0, b.press - 1);
            full = true;
          }
        }

        // Fermentação: Extrato (conc ≥ 4) não gelado (temp ≥ 0), ou já em fermentação
        if (isFermenting(b)) {
          b.fermProg += dt * fermSpeed;
          if (b.fermStage === 0 && b.fermProg >= FERM_T[0]) {
            b.fermStage = 1;
            b.fermProg = 0;
            if (!b.tags.includes('Fermentado')) b.tags.push('Fermentado');
            b.name = 'Tônico Fermentado';
            effects.toast?.('🍾 Um lote atingiu [Fermentado] na Prateleira!', 'good');
            full = true;
          } else if (b.fermStage === 1 && b.fermProg >= FERM_T[1]) {
            b.fermStage = 2;
            b.fermProg = 0;
            b.tags = b.tags.filter((t) => t !== 'Fermentado');
            if (!b.tags.includes('Safra Rara')) b.tags.push('Safra Rara');
            b.name = 'Safra Rara';
            effects.sound?.('disc');
            effects.toast?.('✨ Um lote maturou para [Safra Rara]!', 'disc');
            full = true;
          } else if (b.fermStage === 2 && b.fermProg >= FERM_T[2]) {
            b.fermStage = 3;
            b.fermProg = 0;
            b.spoiled = true;
            b.tags = ['Azedo'];
            b.name = 'Lote Azedo';
            effects.sound?.('rival');
            effects.toast?.('🤢 Um lote na Prateleira azedou e estragou!', 'warn');
            full = true;
          }
        }
      });
    }

    // Turno Real: relógio, chegada escalonada de pedidos e ofertas da Madame Vesper
    if (state.mode === 'real') {
      state.timeLeft -= dt;
      state.elapsedTurn += dt;

      if (state.spawnSchedule.length > 0 && state.elapsedTurn >= state.spawnSchedule[0]) {
        state.spawnSchedule.shift();
        spawnOrder(false);
        full = true;
      } else if (state.spawnSchedule.length === 0 && state.elapsedTurn >= state.nextAutoSpawn) {
        state.nextAutoSpawn = state.elapsedTurn + 8.5;
        if (state.orders.length < 4) {
          spawnOrder(false);
          full = true;
        }
      }

      const V = state.vesper;
      if (V.offer) {
        const b = state.shelf.find((x) => x && x.id === V.offer!.id);
        V.offer.left -= dt;
        if (!b || b.spoiled || V.offer.left <= 0) {
          V.offer = null;
          V.next = 16 + random() * 10;
          full = true;
        }
      } else {
        V.next -= dt;
        if (V.next <= 0) {
          const elig = state.shelf.filter((b): b is Bottle => !!b && !b.spoiled && !b.isRaw);
          if (elig.length > 0) {
            const b = elig[Math.floor(random() * elig.length)];
            V.offer = { id: b.id, price: vesperPrice(b), left: 12, max: 12 };
            effects.sound?.('tube');
            effects.toast?.(`🕯️ Madame Vesper oferece ₡ ${V.offer.price} por "${b.name}".`, 'disc');
            full = true;
          } else {
            V.next = 6;
          }
        }
      }

      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        endTurn();
        return;
      }
    }

    // Pedidos e Rivais (Real / Prática)
    if (state.mode === 'real' || state.mode === 'practice') {
      const bothBusy = state.lines.every((l) => l.status === 'running');
      for (let i = state.orders.length - 1; i >= 0; i--) {
        const o = state.orders[i];
        o.timeLeft -= dt;
        if (o.rival) {
          // Ferro & Vapor acelera quando as duas linhas do jogador estão produzindo
          const boost = o.rival.id === 'ferro' && bothBusy;
          if (boost !== !!o.rivBoost) {
            o.rivBoost = boost;
            full = true;
          }
          o.rivProg += dt * (boost ? FERRO_BOOST : 1);
          if (o.rivProg >= o.rivMax) {
            effects.sound?.('rival');
            addFeed(o.rival.ic, `${o.rival.name} fechou ${o.name}`);
            effects.toast?.(`⚠️ ${o.rival.name} levou ${o.name}!`, 'warn');
            if (state.mode === 'real') state.stats!.lost[o.rival.id]++;
            state.orders.splice(i, 1);
            if (state.mode === 'practice') spawnOrder(true);
            full = true;
            continue;
          }
        }
        if (o.timeLeft <= 0) {
          if (state.mode === 'real') {
            state.stats!.expired++;
            effects.toast?.(`⌛ ${o.name} desistiu de esperar.`, 'warn');
          }
          state.orders.splice(i, 1);
          if (state.mode === 'practice') spawnOrder(true);
          full = true;
        }
      }
    }

    if (full) effects.renderAll?.();
    else effects.renderFast?.();
  }

  function continueEndless() {
    state.endless = true;
    effects.victoryClosed?.();
    openDraft();
  }

  function openDraft() {
    state.draft = { opts: rollDraftOpts(), picksLeft: 1, rerollCost: 30, second: false };
    effects.renderDraft?.();
    effects.renderHUD?.();
    effects.draftVisible?.(true);
  }

  function recordMutation(k: string) {
    if (!record.muts.includes(k)) {
      record.muts.push(k);
      effects.saveRecord?.();
    }
  }
  return {
    state,
    record,
    resetModules,
    hasRelic,
    simLine,
    beginRealGame,
    isModuleAllowedInTut,
    canFireLineInTut,
    canStoreLineInTut,
    canDeliverLineInTut,
    canTrashLineInTut,
    spawnOrder,
    checkReqPill,
    matchesOrder,
    calcPrice,
    selectLine,
    addModule,
    removeMod,
    clearLine,
    fireLine,
    storeLineBatch,
    trashLineBatch,
    deliverLineToOrder,
    deliverShelfToOrder,
    quickDeliverLine,
    quickDeliverShelf,
    selectShelfBottle,
    pourBottle,
    trashBottle,
    pickDraft,
    resetLines,
    isFermenting,
    startTutorial,
    nextTutorial,
    startPractice,
    tutOrder,
    tutFreshBench,
    draftPool,
    shopCosts,
    buyReroll,
    buySecond,
    buyShelf,
    quoteBatch,
    getOrderPreview,
    findDeliverSource,
    rentFor,
    newStats,
    sellToVesper,
    deadlineInfo,
    stepGame,
    continueEndless,
  };
}
