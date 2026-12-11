import {
  CanvasTexture,
  LinearFilter,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
  type Camera,
} from 'three';
import { Hud } from './hud';
import { GameInterface, type UiItem } from './interface';

export type Surface = { element: Element; scene: Scene; camera: Camera; viewport?: () => DOMRect };
export interface Presentation {
  widgets?(): readonly UiItem[];
  layout?: HTMLElement;
  modalSelector?: string;
  slots?(): ReadonlyMap<Element, UiItem[]>;
  surfaces(): Surface[];
  holes?(): ReadonlySet<Element>;
  foreground?(): Surface[];
  paintEffects?(context: CanvasRenderingContext2D, now: number): boolean;
  update?(now: number): void;
}
export type Driver = { onFrame: (now: number) => void } | { interval: number; tick: () => void };
export function mount(presentation: Presentation, driver?: Driver) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    recovery('A aceleração 3D está indisponível. Ative-a no navegador e recarregue o jogo.');
    return;
  }
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.id = 'game-canvas';
  canvas.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483600';
  document.body.append(canvas);
  renderer.autoClear = false;
  let dirty = true,
    frame = 0,
    active = true,
    width = 0,
    height = 0,
    ratio = 0;
  const invalidate = () => {
    dirty = true;
  };
  const startTimer = () =>
    driver && 'tick' in driver ? window.setInterval(driver.tick, driver.interval) : undefined;
  let timer = startTimer();
  const listeners = new AbortController();
  const hud = new Hud(invalidate);
  const ui = presentation.widgets ? new GameInterface() : undefined;
  function hudTexture() {
    const map = new CanvasTexture(hud.canvas);
    map.colorSpace = SRGBColorSpace;
    map.minFilter = LinearFilter;
    map.generateMipmaps = false;
    return map;
  }
  const material = new MeshBasicMaterial({
    map: hudTexture(),
    transparent: true,
    depthTest: false,
    toneMapped: false,
  });
  const overlay = new Scene();
  const screen = new OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  screen.position.z = 1;
  overlay.add(new Mesh(new PlaneGeometry(2, 2), material));
  const blocked = new Set<HTMLElement>();
  function unblock() {
    for (const el of blocked) el.inert = false;
    blocked.clear();
  }
  let dialog: HTMLElement | null = null;
  function syncDialog() {
    const root = presentation.layout;
    if (!root || !presentation.modalSelector) return;
    const next = root.querySelectorAll<HTMLElement>(presentation.modalSelector);
    const visible = next.item(next.length - 1);
    if (visible === dialog) return;
    unblock();
    dialog = visible;
    if (!dialog) return;
    for (const child of root.children) {
      if (child instanceof HTMLElement && child !== canvas && !child.contains(dialog) && !child.inert) {
        child.inert = true;
        blocked.add(child);
      }
    }
    if (!dialog.contains(document.activeElement)) {
      dialog
        .querySelector<HTMLElement>('button:not(:disabled),[tabindex="0"]')
        ?.focus({ preventScroll: true });
    }
  }
  syncDialog();
  const mutations = new MutationObserver((records) => {
    if (records.some((r) => r.target !== canvas)) {
      syncDialog();
      invalidate();
    }
  });
  mutations.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
  for (const event of [
    'input',
    'change',
    'focusin',
    'focusout',
    'scroll',
    'pointerover',
    'pointerout',
    'resize',
  ])
    window.addEventListener(event, invalidate, { capture: true, signal: listeners.signal });
  document.fonts.ready.then(invalidate);
  function draw(now: number) {
    if (!active) return;
    frame = requestAnimationFrame(draw);
    if (driver && 'onFrame' in driver) driver.onFrame(now);
    if (!presentation.layout) dirty = true;
    const dpr = Math.min(devicePixelRatio, 2);
    if (width !== innerWidth || height !== innerHeight || ratio !== dpr) {
      width = innerWidth;
      height = innerHeight;
      ratio = dpr;
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    presentation.update?.(now);
    const surfaces = presentation.surfaces();
    renderer.setScissorTest(false);
    renderer.setClearColor(0x142027, 1);
    renderer.clear();
    renderer.setScissorTest(true);
    for (const { element, scene, camera, viewport } of surfaces) {
      const r = viewport?.() ?? element.getBoundingClientRect();
      if (!r.width || !r.height || r.bottom < 0 || r.top > height) continue;
      renderer.setViewport(r.x, height - r.bottom, r.width, r.height);
      renderer.setScissor(r.x, height - r.bottom, r.width, r.height);
      renderer.clearDepth();
      renderer.render(scene, camera);
    }
    const previousWidth = hud.canvas.width,
      previousHeight = hud.canvas.height;
    hud.paint(
      presentation.layout,
      presentation.holes?.() ?? new Set(surfaces.map((s) => s.element)),
      dpr,
      presentation.slots?.(),
    );
    if (previousWidth !== hud.canvas.width || previousHeight !== hud.canvas.height) {
      material.map!.dispose();
      material.map = hudTexture();
    }
    if (presentation.paintEffects?.(hud.context, now)) dirty = true;
    if (ui) ui.draw(hud.context, dialog ? [] : presentation.widgets!());
    material.map!.needsUpdate = true;
    renderer.setViewport(0, 0, width, height);
    renderer.setScissorTest(false);
    renderer.render(overlay, screen);
    for (const layer of presentation.foreground?.() ?? []) {
      renderer.clearDepth();
      renderer.render(layer.scene, layer.camera);
    }
  }
  let warning: HTMLDialogElement | undefined;
  canvas.addEventListener(
    'webglcontextlost',
    (ev) => {
      ev.preventDefault();
      active = false;
      cancelAnimationFrame(frame);
      clearInterval(timer);
      warning = recovery(
        'O navegador interrompeu os gráficos. A partida está pausada enquanto a imagem é recuperada.',
      );
    },
    { signal: listeners.signal },
  );
  canvas.addEventListener(
    'webglcontextrestored',
    () => {
      warning?.close();
      warning?.remove();
      active = true;
      dirty = true;
      timer = startTimer();
      frame = requestAnimationFrame(draw);
    },
    { signal: listeners.signal },
  );
  function dispose() {
    active = false;
    clearInterval(timer);
    cancelAnimationFrame(frame);
    listeners.abort();
    mutations.disconnect();
    unblock();
    ui?.dispose();
    warning?.remove();
    const resources = new Set<{ dispose: () => void }>();
    for (const layer of [...presentation.surfaces(), ...(presentation.foreground?.() ?? [])]) {
      layer.scene.traverse((object) => {
        if (object instanceof Mesh) {
          resources.add(object.geometry);
          for (const material of [object.material].flat()) resources.add(material);
        }
      });
    }
    overlay.traverse((object) => {
      if (object instanceof Mesh) resources.add(object.geometry);
    });
    for (const item of resources) item.dispose();
    material.map!.dispose();
    material.dispose();
    renderer.dispose();
    canvas.remove();
  }
  window.addEventListener(
    'pagehide',
    (event) => {
      if (!event.persisted) dispose();
    },
    { signal: listeners.signal },
  );
  frame = requestAnimationFrame(draw);
  return { invalidate, dispose };
}
function recovery(message: string) {
  const dialog = document.createElement('dialog');
  const description = document.createElement('p');
  description.textContent = message;
  const button = document.createElement('button');
  button.textContent = 'Recarregar';
  button.onclick = () => location.reload();
  dialog.append(description, button);
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}
