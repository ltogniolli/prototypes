import { test, expect } from '@playwright/test';
import { cameraOrder, frameStats, peakFrames } from '../tools/profile-stats.ts';

test('a comparação intercala as câmeras e troca a ordem a cada par', () => {
  expect(cameraOrder(true, false)).toEqual([false, true, true, false, false, true]);
  expect(cameraOrder(false, false)).toEqual([false, false, false]);
  expect(cameraOrder(false, true)).toEqual([true, true, true]);
});

test('o perfil classifica cada quadro uma vez a partir dos contadores iniciais', () => {
  const report = frameStats(
    [100, 20, 2, 4],
    [
      [101, 21, 2, 4, 4],
      [102, 21, 3, 4, 2],
      [103, 22, 4, 4, 6],
      [104, 22, 4, 4, 1],
      [105, 22, 4, 4, 0.5],
      [106, 22, 4, 5, 1.5],
    ],
  );
  expect(report).toMatchObject({
    frames: 6,
    animationPaints: 1,
    hudPaints: 2,
    labelPaints: 2,
    p50: 2,
    p95: 6,
    byFrame: {
      hud: { frames: 1, p95: 4 },
      labels: { frames: 1, p95: 2 },
      animation: { frames: 1, p95: 1.5 },
      mixed: { frames: 1, p95: 6 },
      scene: { frames: 2, p95: 1 },
    },
  });
  expect(frameStats([1, 1, 0, 0], [[2, 2, 0, 0, 1]]).byFrame.labels.p95).toBeNull();
  expect(() => frameStats([1, 0, 0, 0], [[3, 0, 0, 0, 1]])).toThrow(/amostra/i);
});

test('os picos retêm o instante, as camadas e o comando anterior ao quadro', () => {
  const trace = [
    { atMs: 20, command: 'send' },
    { atMs: 53, command: 'speed' },
    { atMs: 83, command: 'speed' },
  ];
  const result = peakFrames(
    [33, 7, 2, 8],
    [
      [34, 8, 2, 9, 18],
      [35, 8, 2, 9, 23],
      [36, 9, 3, 9, 22],
    ],
    trace,
  );
  expect(result.firstByCommand).toMatchObject({
    send: { frame: 34, ms: 18 },
    speed: { frame: 35, ms: 23 },
  });
  expect(result.slowest).toMatchObject({ frame: 35, ms: 23, layers: ['scene'], atMs: 53, command: 'speed' });
  expect(result.mixed).toMatchObject({ frame: 36, ms: 22, layers: ['hud', 'labels'], atMs: 83 });
  expect(peakFrames([0, 0, 0, 0], [[1, 1, 0, 0, 5]], [trace[0]]).mixed).toBeNull();
  expect(() => peakFrames([0, 0, 0, 0], [[1, 1, 0, 0, 5]], [])).toThrow(/incompleto/i);
});
