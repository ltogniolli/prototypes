import { test, expect } from '@playwright/test';
import { advanceExpedition, elapsedSeconds } from '../src/engine/clock';
import { createWorkshop } from '../src/games/factory/simulation';
import * as expedition from '../src/games/expedition/simulation';

test('pausa, retorno de aba e velocidade preservam o limite de tempo', () => {
  expedition.init({ seed: 1729, duration: 120, ops: 4, ai: 'normal', pace: 'normal' });
  expedition.G.phase = 'play';
  expedition.setPaused(true);
  advanceExpedition(8000, 4, expedition.step);
  expect(expedition.G.t).toBe(0);
  expedition.setPaused(false);
  advanceExpedition(8000, 4, (dt) => {
    expect(dt).toBeLessThanOrEqual(0.2);
    expedition.step(dt);
  });
  expect(expedition.G.t).toBeCloseTo(1);
  expect(elapsedSeconds(8000)).toBe(0.25);
});

test('turno completo com produção, venda, aluguel, melhoria e novo turno', () => {
  // The fixed stream supplies the same Confeitaria order without a rival.
  const workshop = createWorkshop({ random: () => 0.99 });
  const { state } = workshop;
  workshop.beginRealGame();
  function advance(seconds: number) {
    for (let tick = 0; tick < seconds * 10 && !state.paused; tick++) workshop.stepGame(0.1);
  }
  for (let second = 0; second < 91 && !state.paused; second++) {
    if (state.lines[0].status === 'idle') {
      workshop.addModule('caldeira');
      workshop.addModule('redutor');
      workshop.addModule('infusor');
      workshop.fireLine(0);
    }
    advance(1);
    if (state.lines[0].status === 'ready') workshop.quickDeliverLine(0);
  }
  expect(state.paused).toBe(true);
  expect(state.stats!.deliveries).toBeGreaterThan(1);
  expect(state.cash).toBe(state.turnCash - state.goal);
  expect(workshop.record.bestDay).toBe(1);
  expect(state.draft?.opts).toHaveLength(3);
  const settled = structuredClone(state);
  workshop.stepGame(0.1);
  expect(state).toEqual(settled);
  workshop.pickDraft(0);
  expect(state.day).toBe(2);
  expect(state.paused).toBe(false);
  expect(state.timeLeft).toBe(90);
  expect(state.turnCash).toBe(0);
  expect(state.modules.length + state.relics.length).toBe(8);
});

test('o trajeto acompanha o prazo reduzido da missão', () => {
  const team = { start: 0, end: 6, duration: 10 };
  expect(expedition.jobProgress(team, 5)).toBeCloseTo(5 / 6);
  expect(expedition.jobProgress(team, 9)).toBe(1);
});

test('a oficina ensina a primeira entrega sem callbacks de tela', () => {
  const w = createWorkshop();
  w.startTutorial();
  expect(w.state.orders).toHaveLength(1);
  w.nextTutorial();
  w.addModule('serpentina');
  w.addModule('injetor');
  w.fireLine(0);
  expect(w.state.tutStep).toBe(3);
  for (let n = 0; n < 50; n++) w.stepGame(0.1);
  expect(w.state.tutStep).toBe(4);
  w.quickDeliverLine(0);
  expect(w.state.tutStep).toBe(5);
  expect(w.state.orders).toHaveLength(2);
});

test('prólogo cria as missões e o rival sem renderizar', () => {
  expedition.beginPrologue({ seed: 77, ops: 4, duration: 120, pace: 'normal', ai: 'normal' });
  expedition.step(1);
  expect(expedition.G.t).toBe(0);
  expedition.selectNode(expedition.G.factions[0].camp);
  expedition.selectNode(21);
  for (const id of ['climber', 'scholar'])
    expedition.toggleUnit(expedition.G.pool.find((u) => u.id === id)!.uid);
  expedition.send();
  expect(expedition.tut?.i).toBe(5);
  expect(expedition.G.jobs.map((j) => j.f)).toEqual([0, 1]);
});

for (const won of [false, true]) {
  test('fim da temporada não se repete após ' + (won ? 'vitória' : 'despejo'), () => {
    let endings = 0;
    const w = createWorkshop({ effects: { gameOver: () => endings++, victory: () => endings++ } });
    w.beginRealGame();
    w.state.day = 8;
    w.state.timeLeft = 0.1;
    w.state.turnCash = won ? w.state.goal : 0;
    w.stepGame(0.1);
    for (let i = 0; i < 3; i++) w.stepGame(0.1);
    expect(endings).toBe(1);
    expect(w.record.wins).toBe(Number(won));
    expect(w.state.totalRevenue).toBe(w.state.turnCash);
  });
}

test('a mesma campanha produz um estado idêntico sem relógio de apresentação', () => {
  function run() {
    expedition.init({ seed: 1729, ops: 4, duration: 120, pace: 'normal', ai: 'normal' });
    expedition.G.phase = 'play';
    const m = expedition.available()[0];
    expedition.selectNode(m.node);
    expedition.toggleUnit(expedition.G.pool[0].uid);
    expedition.send();
    for (let i = 0; i < 250; i++) expedition.step(0.2);
    return JSON.stringify(expedition.G);
  }
  const before = run();
  expect(expedition.G.logs.length).toBeGreaterThan(0);
  expect(JSON.parse(before).logs[0]).not.toHaveProperty('real');
  expect(run()).toBe(before);
});

test('uma semente da oficina reproduz pedidos, rivais e preços após reiniciar', () => {
  const first = createWorkshop({ seed: 1729 });
  const run = (w: ReturnType<typeof createWorkshop>) => {
    w.beginRealGame();
    for (let tick = 0; tick < 230; tick++) w.stepGame(0.1);
    return JSON.parse(JSON.stringify({ orders: w.state.orders, randomState: w.state.randomState }));
  };
  const a = run(first);
  expect(a.orders.length).toBeGreaterThan(0);
  expect(a.randomState).not.toBe(1729);
  expect(run(first)).toEqual(a);
  expect(run(createWorkshop({ seed: 1729 }))).toEqual(a);
  expect(run(createWorkshop({ seed: 123 })).orders).not.toEqual(a.orders);
});
