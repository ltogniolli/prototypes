import { fitOrbit } from '../src/engine/orbit';
import { watchInstances } from './disposal';
import { Preview } from '../src/engine/preview';
import { pickObject } from '../src/engine/widgets';
import {
  Vector3,
  InstancedMesh,
  Group,
  Mesh,
  BoxGeometry,
  PerspectiveCamera,
  OrthographicCamera,
} from 'three';
import { Airships } from '../src/games/expedition/airships';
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

test('dirigíveis seguem o mesmo trajeto com movimento reduzido e compartilham as peças', () => {
  const fleet = new Airships();
  const from = new Vector3(10, 0, 10),
    to = new Vector3(110, 12, -40);
  const pose = (id: number, progress: number, reduced = false) =>
    fleet.positionTeam(id, '#8fe3b9', from, to, progress, reduced);
  fleet.begin();
  const first = pose(7, 0.5);
  fleet.finish();
  expect(first.position.x).toBeCloseTo(60);
  expect(first.position.z).toBeCloseTo(-15);
  expect(first.position.y).toBeGreaterThan(40);
  const batches = () => fleet.children.filter((c) => c instanceof InstancedMesh && c.visible);
  const calls = batches().length;
  expect(calls).toBeGreaterThan(0);
  expect(calls).toBeLessThanOrEqual(3);
  fleet.begin();
  expect(pose(7, 0.5, true)).toBe(first);
  for (let i = 10; i < 30; i++) pose(i, 0.25);
  fleet.finish();
  expect(batches()).toHaveLength(calls);
  expect(first.position.x).toBeCloseTo(60);
  expect(first.position.z).toBeCloseTo(-15);
  fleet.begin();
  pose(7, 1);
  fleet.finish();
  expect(first.position.x).toBeCloseTo(to.x);
  expect(first.position.z).toBeCloseTo(to.z);
  expect(fleet.source.children).toHaveLength(1);
  fleet.begin();
  fleet.finish();
  expect(batches()).toHaveLength(0);
  fleet.dispose();
});

test('efeitos reutilizam um único desenho, removem legendas antigas e liberam a cena', async ({ page }) => {
  await page.goto('/');
  const result = await page.evaluate(async () => {
    const path = '/src/engine/effects.ts';
    const { Effects } = await import(path);
    const fx = new Effects();
    for (let i = 0; i < 30; i++) fx.burst(40, 40, '#ffaa55', i < 18 ? 'Valor' : undefined);
    fx.timeline.advance(120, false);
    const active = fx.scene.children.length;
    const captions = fx.scene.children[0].children.length;
    const count = fx.scene.children[0].geometry.attributes.position.count;
    fx.timeline.clear();
    const empty = fx.scene.children.length;
    fx.burst(10, 10, '#f7a435', 'Bônus');
    fx.timeline.advance(100, false, true);
    const reduced = fx.scene.children.length;
    fx.dispose();
    return { active, captions, count, empty, reduced };
  });
  expect(result).toEqual({ active: 1, captions: 0, count: 12 * 12 * 9, empty: 0, reduced: 0 });
});

test('a abertura libera uma única vez o material compartilhado pelas formas', () => {
  const preview = new Preview('#ffffff', '#000000');
  preview.part('box', '#000000', 0, 0, 0, 1, 1, 1);
  preview.part('cone', '#ffffff', 1, 0, 0, 1, 1, 1);
  preview.build();
  const counts = watchInstances(preview.scene);
  preview.dispose();
  expect(counts()).toEqual({ total: 5, unique: 5, count: 5 });
});

test('seleção em 3D ignora peças ocultas e a profundidade fora da câmera', () => {
  const clip = { x: 5, y: 5, width: 100, height: 100 };
  const pointer = { clientX: 55, clientY: 55 };
  for (const camera of [new PerspectiveCamera(60, 1, 1, 10), new OrthographicCamera(-2, 2, 2, -2, 1, 10)]) {
    const group = new Group();
    const shape = new BoxGeometry(0.2, 0.2, 0.2);
    const items = [0.5, 2, 4, 12].map((distance) => {
      const mesh = new Mesh(shape);
      mesh.position.z = -distance;
      group.add(mesh);
      return mesh;
    });
    group.updateMatrixWorld();
    const pick = () => pickObject(pointer, camera, clip, [group])?.object;
    expect(pick() === items[1]).toBe(true);
    items[1].visible = false;
    expect(pick() === items[2]).toBe(true);
    items[2].visible = false;
    expect(pick()).toBeUndefined();
    items[1].visible = true;
    group.visible = false;
    expect(pick()).toBeUndefined();
  }
});

test('a órbita enquadra o volume inteiro sem cortar os cantos entre vistas', () => {
  const camera = new OrthographicCamera(-1, 1, 1, -1, 1, 5000);
  const size = new Vector3(1062, 50, 618);
  for (let i = 0; i <= 16; i++) {
    const p = i / 16;
    const scale = fitOrbit(camera, { width: 820, height: 490 }, size, {
      bearing: ((1 - p) * Math.PI) / 4,
      elevation: (1 - p) * Math.atan(1 / Math.sqrt(2)) + (p * Math.PI) / 2,
      distance: 1500,
      width: 1210 - 120 * p,
      height: 745 - 90 * p,
    });
    if (!i || i === 16) expect(scale).toBeCloseTo(Math.min(820 / (1210 - 120 * p), 490 / (745 - 90 * p)));
    expect(camera.position.length()).toBeCloseTo(1500);
    for (const x of [-531, 531])
      for (const y of [-25, 25])
        for (const z of [-309, 309]) {
          const v = new Vector3(x, y, z).project(camera);
          expect(Math.max(Math.abs(v.x), Math.abs(v.y), Math.abs(v.z))).toBeLessThan(1);
        }
  }
});
