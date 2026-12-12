import { intersect } from '../../engine/interface';
import type { Rect } from '../../engine/widgets';
import { machine } from './machinery';
import { SolidInstances } from '../../engine/instances';
import { smooth } from '../../engine/animation';
import type { Effects } from '../../engine/effects';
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

import type { Presentation } from '../../engine/stage';

import type { Bottle } from './simulation';
import type { Line } from './simulation';
export function bottleColor(b: Bottle) {
  let c = '#d49a5a';
  if (b.spoiled) c = '#5c4b37';
  else if (b.isRaw) c = '#b77cff';
  else if (b.tags.includes('Cristalizado')) c = '#4fd1c5';
  else if (b.tags.includes('Elixir Volátil')) c = '#e63956';
  else if (b.tags.includes('Caramelizado')) c = '#e67e22';
  else if (b.tags.includes('Safra Rara')) c = '#f5b942';
  else if (b.temp <= -2) c = '#5fd4e3';

  return c;
}
export function lineLevel(line: Line, seconds = 0) {
  const progress =
    line.status === 'running'
      ? (line.prog + seconds) / line.dur
      : line.status === 'draining'
        ? (line.drainLeft - seconds) / line.drainMax
        : line.status === 'ready'
          ? 1
          : Math.max(line.base ? 0.14 : 0, line.queue.length / 4);
  return Math.max(0, Math.min(1, progress));
}
type Workshop = { lines: Line[]; shelf: (Bottle | null)[] };
type Transfer = { line: number; from: DOMRect; target?: DOMRect; progress: number };

export function workshopView(
  read: () => Workshop,
  fx: Effects,
  colorOf: (index: number) => string | undefined,
  benchViewport: () => Rect,
): Presentation & {
  transfer(line: number, slot: number): void;
  layoutParts?: () => void;
  resetLayout: () => void;
  place: (id: string, host: HTMLElement, local: DOMRect) => void;
} {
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
  const hardware = new SolidInstances(),
    movingBottles = new SolidInstances();
  foreground.add(movingBottles);
  let hardwareDirty = false;
  scene.add(hardware);
  const pipe = new CylinderGeometry(0.5, 0.5, 1, 20);
  const box = new BoxGeometry(1, 1, 1);
  const glass = new CylinderGeometry(0.3, 0.36, 0.58, 12);
  const neck = new CylinderGeometry(0.11, 0.24, 0.25, 12);

  const dial = new CylinderGeometry(0.47, 0.44, 0.23, 12);
  const materials = new Map<string, MeshLambertMaterial>();
  function part(shape: BufferGeometry, color: string) {
    return new Mesh(shape, partMaterial(color));
  }
  const objects = new Map<string, Group>();
  type Part = ReturnType<typeof part>;
  type Valve = { ring: Part; hub: Part; pointer: Part; pin: Part };
  type Apparatus = { valves: Valve[]; fill: Part; bubbles: Part[] };
  const apparatus = new WeakMap<Group, Apparatus>();
  const flowing: { parts: Apparatus; line: Line; aspect: number }[] = [];
  const liquid = new WeakMap<Group, Part>();
  const anchors = new Map<string, { host: HTMLElement; local: DOMRect }>();
  const positions = new Map<string, DOMRect>();
  const used = new Set<string>();
  const transfers = new Map<number, Transfer>();
  const motionKey = (id: number) => 'transfer-' + id;
  function slide(id: number, motion: Transfer) {
    const model = objects.get('batch-' + id);
    if (!model || !motion.target) return;
    const p = motion.progress,
      origin = motion.from;
    position(model, motion.target);
    model.rotation.z = 0.18 * Math.sin(2 * Math.PI * p);
    model.position.x += (origin.x + origin.width / 2 - model.position.x) * (1 - p);
    model.position.y +=
      (innerHeight - origin.y - origin.height / 2 - model.position.y) * (1 - p) + 38 * Math.sin(Math.PI * p);
  }
  function entity(key: string, build: () => Group) {
    let model = objects.get(key);
    if (!model) {
      model = build();
      objects.set(key, model);
      hardware.source.add(model);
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
      liquid.set(model, body);
      const lip = part(neck, '#b3a48e');
      lip.position.y = 0.26;
      const cap = part(pipe, '#ab6735'),
        rim = part(pipe, '#ffce7a');
      cap.position.y = 0.43;
      cap.scale.set(0.26, 0.11, 0.26);
      rim.position.y = 0.365;
      rim.scale.set(0.34, 0.065, 0.34);
      const paper = part(pipe, '#f8dfa5');
      paper.scale.set(0.71, 0.219, 0.71);
      paper.position.y = -0.115;
      const foot = part(pipe, '#66482c');
      foot.position.y = -0.412;
      foot.scale.set(0.73, 0.055, 0.73);
      const stamp = part(dial, '#97372d');
      stamp.rotation.x = Math.PI / 2;
      stamp.position.set(0, -0.1, 0.36);
      stamp.scale.set(0.2, 0.12, 0.17);
      const shine = part(box, '#fff2db');
      shine.position.set(-0.205, 0.058, 0.245);
      shine.scale.set(0.046, 0.13, 0.034);
      const glint = shine.clone();
      glint.position.set(-0.22, -0.29, 0.265);
      glint.scale.y = 0.092;
      model.add(body, lip, cap, rim, paper, foot, stamp, shine, glint);
      return model;
    });
  }
  function bottle(batch: Bottle, rect: DOMRect) {
    const model = bottleModel(batch);
    const body = liquid.get(model)!;
    body.material = partMaterial(bottleColor(batch));
    position(model, rect);

    const transfer = transfers.get(batch.id);
    if (transfer) {
      transfer.target = rect;
      if (model.parent !== movingBottles.source) movingBottles.source.add(model);
      slide(batch.id, transfer);
    }
  }
  function partMaterial(color: string) {
    if (!materials.has(color)) materials.set(color, new MeshLambertMaterial({ color }));
    return materials.get(color)!;
  }
  function lineModel(rect: DOMRect, line: Line, clip: Rect | undefined) {
    const id = 'line-' + line.id;
    const group = entity(id, () => {
      const model = new Group();
      const frame = part(pipe, '#88603f'),
        fill = part(box, '#d49a5a');
      frame.scale.set(0.58, 1, 0.29);
      frame.rotation.z = Math.PI / 2;
      fill.scale.set(1, 0.32, 0.05);
      fill.position.z = 0.14;
      model.add(frame, fill);
      const valves: Valve[] = [];
      const bubbles = Array.from({ length: 6 }, () => {
        const dot = part(dial, '#fff5c9');
        dot.rotation.x = Math.PI / 2;
        model.add(dot);
        return dot;
      });
      apparatus.set(model, { valves, fill, bubbles });
      for (let i = 0; i < 4; i++) {
        const valve = part(dial, '#d49144'),
          hub = part(dial, '#2f3a43'),
          pointer = part(box, '#f9d489');
        valve.rotation.x = hub.rotation.x = Math.PI / 2;
        valve.scale.set(0.13, 1, 0.8);
        hub.scale.set(0.098, 0.9, 0.61);
        pointer.scale.set(0.014, 0.46, 0.18);
        const x = (i + 0.5) / 4 - 0.5;
        valve.position.set(x, 0, 0.2);
        hub.position.set(x, 0, 0.33);
        pointer.position.set(x, 0, 0.49);
        const pin = part(dial, '#ffda92');
        pin.rotation.x = Math.PI / 2;
        pin.position.set(x, 0, 0.59);
        pin.scale.set(0.018, 0.2, 0.12);
        model.add(valve, hub, pointer, pin);
        valves.push({ ring: valve, hub, pointer, pin });
      }
      for (const y of [-0.196, 0.196]) {
        const rib = part(box, y > 0 ? '#f1c081' : '#342629');
        rib.scale.set(0.96, 0.035, 0.03);
        rib.position.set(0, y, 0.145);
        model.add(rib);
      }
      for (const x of [-0.48, 0.48]) {
        const end = part(pipe, '#d89b58');
        end.position.set(x, 0, 0.12);
        end.scale.set(0.67, 0.035, 0.41);
        end.rotation.z = Math.PI / 2;
        const coupling = end.clone();
        coupling.scale.set(0.6, 0.014, 0.43);
        coupling.position.x = x * 0.935;
        coupling.material = partMaterial('#ffc978');
        model.add(end, coupling);
      }
      return model;
    });
    position(group, rect);

    const parts = apparatus.get(group)!;
    const { valves, fill } = parts;
    const aspect = rect.height / rect.width;
    valves.forEach(({ ring, hub, pointer, pin }, i) => {
      const installed = !!line.queue[i];
      pin.scale.x = 0.12 * aspect;
      ring.scale.x = 0.8 * aspect;
      hub.scale.x = 0.61 * aspect;
      ring.material = partMaterial(installed ? '#66c5ab' : '#d49144');
      pointer.material = partMaterial(installed ? '#83ffe0' : '#af9276');
    });
    const rgb = colorOf(line.id)?.match(/[0-9.]+/g);
    fill.material = partMaterial(
      rgb ? new Color('rgb(' + rgb.slice(0, 3).join(',') + ')').getStyle() : '#c98a4b',
    );
    if ((line.status === 'running' || line.status === 'draining') && clip && intersect(rect, clip)) {
      flowing.push({ parts, line, aspect });
    } else flow(parts, line, aspect, 0);
  }
  function flow({ valves, fill, bubbles }: Apparatus, line: Line, aspect: number, seconds: number) {
    const elapsed = line.prog + seconds;
    const amount = Math.max(0.001, lineLevel(line, seconds));
    // Turn each pointer as liquid reaches each valve.
    valves.forEach(({ pointer }, i) => {
      const active = line.status === 'running' || line.status === 'draining' || line.status === 'ready';
      const open = active ? smooth(Math.max(0, Math.min(1, 4 * amount - i))) : line.queue[i] ? 1 : 0;
      const tilt = 0.62 - 1.24 * open;
      pointer.rotation.z = Math.atan(aspect * Math.tan(tilt));
      pointer.scale.set(0.09 * aspect, 0.43 * Math.cos(tilt), 0.18);
    });
    // Rise inside the filled length using production time, including after a pause or resize.
    bubbles.forEach((bubble, i) => {
      bubble.visible = line.status === 'running' && !fx.reduced && amount > 0.06;
      if (!bubble.visible) return;
      const phase = (elapsed * (0.52 + i * 0.025) + i * 0.38) % 1;
      const size = 0.035 + 0.045 * Math.sin(phase * Math.PI);
      const fraction = (i + 0.5 + 0.2 * Math.sin(phase * Math.PI * 2 + i)) / bubbles.length;
      bubble.scale.set(size * aspect, 0.09, size);
      bubble.position.set(-0.5 + fraction * amount, phase * 0.23 - 0.115, 0.184);
    });
    fill.scale.x = amount;
    fill.position.x = (amount - 1) / 2;
  }
  function moduleModel(id: string, rect: DOMRect) {
    const group = entity(id, () =>
      machine(
        id.slice(7),
        (color) => part(box, color),
        (color) => part(pipe, color),
        (color) => part(dial, color),
      ),
    );
    position(group, rect);
  }
  const view: ReturnType<typeof workshopView> = {
    layout: document.body,
    modalSelector: '.overlay:not(.hidden)',
    resetLayout() {
      anchors.clear();
    },
    place(id, host, local) {
      anchors.set(id, { host, local });
    },
    transfer(line, slot) {
      const source = positions.get('line-' + line);
      const batch = read().shelf[slot];
      if (!source || !batch || fx.reduced) return;
      const id = batch.id;
      fx.timeline.cancel(motionKey(id));
      const motion: Transfer = { line, from: source, progress: 0 };
      transfers.set(id, motion);
      fx.timeline.play(
        motionKey(id),
        [
          {
            ms: 440,
            ease: smooth,
            apply: (p) => {
              motion.progress = p;
              slide(id, motion);
            },
          },
        ],
        'ui',
        () => {
          transfers.delete(id);
          const model = objects.get('batch-' + id);
          if (model) {
            model.rotation.z = 0;
            hardware.source.add(model);
            hardwareDirty = true;
          }
        },
      );
    },
    effects: fx,
    update() {
      used.clear();
      flowing.length = 0;
      view.layoutParts?.();
      const bounds = new Map<HTMLElement, DOMRect>();
      positions.clear();
      for (const [id, { host, local }] of anchors) {
        let b = bounds.get(host);
        if (!b) {
          b = host.getBoundingClientRect();
          bounds.set(host, b);
        }
        positions.set(id, new DOMRect(b.x + local.x, b.y + local.y, local.width, local.height));
      }
      for (const motion of transfers.values())
        motion.from = positions.get('line-' + motion.line) ?? motion.from;
      camera.right = innerWidth;
      camera.top = innerHeight;
      camera.updateProjectionMatrix();
      if (document.querySelector('.overlay:not(.hidden)'))
        for (const id of transfers.keys()) fx.timeline.cancel(motionKey(id));
      const state = read();
      const clip = intersect(benchViewport(), { x: 0, y: 0, width: innerWidth, height: innerHeight });
      for (const [id, r] of positions) {
        if (id.startsWith('line-')) lineModel(r, state.lines[Number(id.slice(5))], clip);
        if (id.startsWith('module-')) moduleModel(id, r);
        if (id.startsWith('rack-')) {
          const rack = entity(id, () => {
            const g = new Group();
            const bar = part(box, '#9d6438'),
              trim = part(box, '#e5b477');
            trim.scale.set(1, 0.22, 0.1);
            trim.position.set(0, 0.3, 0.55);
            g.add(bar, trim);
            return g;
          });
          position(rack, r);
        }
      }
      for (const b of [...state.shelf, ...state.lines.flatMap((l) => [l.readyBatch, l.base])]) {
        if (!b) continue;
        const r = positions.get('batch-' + b.id);
        if (r) bottle(b, r);
      }
      for (const [key, obj] of objects)
        if (!used.has(key)) {
          obj.removeFromParent();
          objects.delete(key);
        }
      hardwareDirty = true;
      for (const id of transfers.keys()) if (!objects.has('batch-' + id)) fx.timeline.cancel(motionKey(id));
    },
    animate(_now, sinceTickMs) {
      const moving = flowing.length > 0 && !view.paused?.() && !fx.reduced;
      for (const { parts, line, aspect } of flowing) flow(parts, line, aspect, sinceTickMs / 1000);
      if (hardwareDirty || flowing.length) {
        hardware.sync();
        hardwareDirty = false;
      }
      if (transfers.size) movingBottles.sync();
      return moving;
    },
    dispose() {
      for (const material of materials.values()) material.dispose();
      hardware.dispose();
      movingBottles.dispose();
      for (const shape of [pipe, box, dial, glass, neck]) shape.dispose();
    },
    holes: () => new Set(),
    surfaces: () => [{ scene, camera, viewport: () => new DOMRect(0, 0, innerWidth, innerHeight) }],
    foreground: () =>
      transfers.size
        ? [{ viewport: () => new DOMRect(0, 0, innerWidth, innerHeight), scene: foreground, camera }]
        : [],
  };
  return view;
}
