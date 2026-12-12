import { test, expect } from '@playwright/test';
import { Timeline } from '../src/engine/animation';

test('animações separam pausa da partida e interface, inclusive em sequências', () => {
  const motion = new Timeline();
  let x = 0,
    y = 0,
    finished = false;
  motion.play(
    'map',
    [
      { ms: 80, apply: (p) => (x = p) },
      { ms: 20, apply: (p) => (finished = p === 1) },
    ],
    'game',
  );
  motion.play('hud', [{ ms: 100, apply: (p) => (y = p) }]);
  motion.advance(40, false);
  motion.advance(60, true);
  expect([x, y, finished]).toEqual([0.5, 1, false]);
  motion.advance(60, false);
  expect([x, y, finished]).toEqual([1, 1, true]);
  expect(motion.active).toBe(false);
});

test('reduzir movimento conclui os efeitos e limpa uma transferência substituída', () => {
  const timeline = new Timeline();
  const end: string[] = [];
  let value = 0;
  timeline.play('bottle', [{ ms: 440, apply: (p) => (value = p) }], 'game', () => end.push('old'));
  timeline.play('bottle', [{ ms: 440, apply: (p) => (value = p) }], 'game', () => end.push('new'));
  timeline.advance(0, true, true);
  expect(value).toBe(1);
  expect(end).toEqual(['old', 'new']);
  expect(timeline.active).toBe(false);
});
