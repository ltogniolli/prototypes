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
  workshop.pickDraft(0);
  expect(state.day).toBe(2);
  expect(state.paused).toBe(false);
  expect(state.timeLeft).toBe(90);
  expect(state.turnCash).toBe(0);
  expect(state.modules.length + state.relics.length).toBe(8);
});
