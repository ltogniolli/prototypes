import {
  AmbientLight,
  BoxGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshLambertMaterial,
  OrthographicCamera,
  Scene,
  type BufferGeometry,
} from 'three';
import type { UiItem } from '../../engine/interface';
import type { Presentation } from '../../engine/stage';

import type { Bottle } from './simulation';
type Line = { id: number; readyBatch: Bottle | null };
type Workshop = { lines: Line[]; shelf: (Bottle | null)[] };
type Transfer = { id: number; from: DOMRect; start: number };

export function workshopView(
  read: () => Workshop,
): Presentation & { transfer(line: number, slot: number): void } {
  const scene = new Scene(),
    foreground = new Scene();
  const camera = new OrthographicCamera(0, 1, 1, 0, 0.1, 200);
  camera.position.z = 100;
  for (const layer of [scene, foreground]) {
    layer.add(new AmbientLight(0xffecd4, 1.65));
    const light = new DirectionalLight(0xffe2b7, 2);
    light.position.set(-3, 4, 6);
    layer.add(light);
  }
  const box = new BoxGeometry(1, 1, 1);
  const glass = new CylinderGeometry(0.3, 0.36, 0.58, 12);
  const neck = new CylinderGeometry(0.11, 0.24, 0.25, 12);
  const cork = new CylinderGeometry(0.13, 0.13, 0.1, 10);
  const dial = new CylinderGeometry(0.47, 0.44, 0.23, 12);
  const materials = new Map<string, MeshLambertMaterial>();
  function part(shape: BufferGeometry, color: string) {
    return new Mesh(shape, partMaterial(color));
  }
  const objects = new Map<string, Group>();
  const holes = new Set<Element>();
  const used = new Set<string>();
  let motion: Transfer | undefined;
  function entity(key: string, build: () => Group) {
    let model = objects.get(key);
    if (!model) {
      model = build();
      objects.set(key, model);
      scene.add(model);
    }
    used.add(key);
    return model;
  }
  function position(group: Group, rect: DOMRect) {
    group.position.set(rect.x + rect.width / 2, innerHeight - rect.y - rect.height / 2, 0);
    group.scale.set(rect.width, rect.height, Math.min(rect.width, rect.height));
  }
  function bottleModel(batch: Bottle) {
    return entity('batch-' + batch.id, () => {
      const model = new Group();
      const body = part(glass, '#c98442');
      body.position.y = -0.13;
      const lip = part(neck, '#b3a48e');
      lip.position.y = 0.26;
      const cap = part(cork, '#98744c');
      cap.position.y = 0.43;
      model.add(body, lip, cap);
      return model;
    });
  }
  function bottle(batch: Bottle, el: Element) {
    const model = bottleModel(batch),
      rect = el.getBoundingClientRect();
    const body = model.children[0] as Mesh;
    const fill = el.querySelector('path:last-child')?.getAttribute('fill');
    body.material = partMaterial(fill && fill.startsWith('#') ? fill : batch.isRaw ? '#b77cff' : '#d49a5a');
    position(model, rect);
    holes.add(el);
    if (model.parent === foreground && motion?.id !== batch.id) scene.add(model);
    if (motion?.id === batch.id) {
      const p = Math.min(1, (performance.now() - motion.start) / 440);
      if (p >= 1 || document.querySelector('.overlay:not(.hidden)')) {
        scene.add(model);
        motion = undefined;
      } else {
        foreground.add(model);
        const origin = motion.from;
        model.position.x += (origin.x + origin.width / 2 - model.position.x) * (1 - p);
        model.position.y +=
          (innerHeight - origin.y - origin.height / 2 - model.position.y) * (1 - p) +
          38 * Math.sin(Math.PI * p);
      }
    }
  }
  function partMaterial(color: string) {
    if (!materials.has(color)) materials.set(color, new MeshLambertMaterial({ color }));
    return materials.get(color)!;
  }
  function lineModel(el: HTMLElement) {
    const id = el.parentElement!.id;
    const group = entity(id, () => {
      const model = new Group();
      const frame = part(box, '#463d35'),
        fill = part(box, '#d49a5a');
      frame.scale.set(1, 1, 0.04);
      fill.scale.set(1, 0.65, 0.05);
      fill.position.z = 0.04;
      model.add(frame, fill);
      return model;
    });
    position(group, el.getBoundingClientRect());
    holes.add(el);
    const source = el.firstElementChild as HTMLElement;
    const amount = Math.max(0.001, Math.min(1, parseFloat(source.style.width || '0') / 100));
    const fill = group.children[1] as Mesh;
    fill.scale.x = amount;
    fill.position.x = (amount - 1) / 2;
    const rgb = getComputedStyle(source).backgroundColor.match(/[\d.]+/g);
    if (rgb) fill.material = partMaterial(new Color('rgb(' + rgb.slice(0, 3).join(',') + ')').getStyle());
  }
  function moduleModel(el: HTMLElement) {
    const group = entity(el.closest('.mod-card')!.id, () => {
      const model = new Group(),
        base = part(dial, '#b08658'),
        pointer = part(box, '#e8d9b4');
      base.rotation.x = Math.PI / 2;
      pointer.scale.set(0.12, 0.56, 0.18);
      pointer.position.set(0.04, 0.05, 0.16);
      pointer.rotation.z = -0.55;
      model.add(base, pointer);
      return model;
    });
    position(group, el.getBoundingClientRect());
    // The original glyph identifies the module on the face of its knob.
    holes.add(el);
  }
  return {
    layout: document.body,
    modalSelector: '.overlay:not(.hidden)',
    slots() {
      const slots = new Map<Element, UiItem[]>();
      for (const line of read().lines) {
        const text = document.getElementById('lt-' + line.id);
        const model = objects.get('pipe-' + line.id);
        if (!text || !model) continue;
        const box = text.getBoundingClientRect();
        const style = getComputedStyle(text);
        slots.set(text, [
          {
            id: 'line-' + line.id,
            placement: {
              point: model.position,
              camera,
              viewport: new DOMRect(0, 0, innerWidth, innerHeight),
              width: box.width,
              height: box.height,
              offsetX: box.left + box.width / 2 - model.position.x,
              offsetY: box.top + box.height / 2 - (innerHeight - model.position.y),
            },
            widget: {
              kind: 'deadline',
              value: text.textContent ?? '',
              font: style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily,
              color: style.color,
            },
          },
        ]);
      }
      return slots;
    },
    transfer(line, slot) {
      const source = document.getElementById('pipe-' + line);
      const batch = read().shelf[slot];
      if (source && batch)
        motion = { id: batch.id, from: source.getBoundingClientRect(), start: performance.now() };
    },
    update() {
      used.clear();
      holes.clear();
      camera.right = innerWidth;
      camera.top = innerHeight;
      camera.updateProjectionMatrix();
      for (const el of document.querySelectorAll<HTMLElement>('.pipe-tube')) lineModel(el);
      for (const el of document.querySelectorAll<HTMLElement>('.mod-name > svg')) moduleModel(el);
      const state = read();
      for (const line of state.lines) {
        const el = document.querySelector('#line-' + line.id + '-body .ready-name svg');
        if (line.readyBatch && el) bottle(line.readyBatch, el);
      }
      state.shelf.forEach((b, i) => {
        const el = document.querySelector('#slot-' + i + ' > svg');
        if (b && el) bottle(b, el);
      });
      for (const [key, obj] of objects)
        if (!used.has(key)) {
          obj.removeFromParent();
          objects.delete(key);
        }
      if (motion && !objects.has('batch-' + motion.id)) motion = undefined;
    },
    holes: () => holes,
    surfaces: () => [
      { element: document.body, scene, camera, viewport: () => new DOMRect(0, 0, innerWidth, innerHeight) },
    ],
    paintEffects: () => !!motion,
    foreground: () => (motion ? [{ element: document.body, scene: foreground, camera }] : []),
  };
}
