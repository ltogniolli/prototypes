import { easeOut } from './animation';
import type { Effects } from './effects';
import { DialogLayer, type Sheet } from './dialog';
import type { Theme } from './widgets';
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
  effects?: Effects;
  paused?(): boolean;
  widgets?(): readonly UiItem[];
  layout?: HTMLElement;
  modalSelector?: string;
  dialogs?: { theme: Theme; read: (id: string) => Sheet | undefined };
  slots?(): ReadonlyMap<Element, UiItem[]>;
  surfaces(): Surface[];
  holes?(): ReadonlySet<Element>;
  foreground?(): Surface[];
  paintEffects?(context: CanvasRenderingContext2D, now: number): boolean;
  update?(now: number): void;
  animate?(now: number): boolean;
  dispose?(): void;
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
  renderer.info.autoReset = false;
  const profile = new URLSearchParams(location.search).has('profile');
  const metrics = {
    frames: 0,
    hudPaints: 0,
    drawCalls: 0,
    triangles: 0,
    cpuMs: 0,
    textures: 0,
    geometries: 0,
  };
  let moving = false;
  let dirty = true,
    frame = 0,
    active = true,
    width = 0,
    height = 0,
    ratio = 0;
  let uiDirty = true;
  const invalidateUI = () => {
    uiDirty = true;
  };
  const invalidate = () => {
    dirty = true;
  };
  const startTimer = () =>
    driver && 'tick' in driver ? window.setInterval(driver.tick, driver.interval) : undefined;
  let timer = startTimer();
  const listeners = new AbortController();
  const hud = new Hud(invalidate);
  const ui = presentation.widgets ? new GameInterface(invalidate) : undefined;
  function hudTexture(canvas = hud.canvas) {
    const map = new CanvasTexture(canvas);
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
  const basePlane = new Mesh(new PlaneGeometry(2, 2), material);
  basePlane.visible = !!presentation.layout || !!presentation.paintEffects;
  overlay.add(basePlane);
  const fx = presentation.effects;
  const dialogCanvas = document.createElement('canvas');
  const dialogMaterial = new MeshBasicMaterial({
    transparent: true,
    depthTest: false,
    toneMapped: false,
    map: hudTexture(dialogCanvas),
  });
  const modalPlane = new Mesh(new PlaneGeometry(2, 2), dialogMaterial);
  modalPlane.renderOrder = 2;
  modalPlane.visible = false;
  overlay.add(modalPlane);
  function paintInterface() {
    const items = dialog ? [] : (presentation.widgets?.() ?? []);
    modalPlane.visible = !!sheet || items.length > 0;
    if (!modalPlane.visible) {
      ui?.clear();
      return;
    }
    if (dialogCanvas.width !== canvas.width || dialogCanvas.height !== canvas.height) {
      dialogCanvas.width = canvas.width;
      dialogCanvas.height = canvas.height;
      dialogMaterial.map?.dispose();
      dialogMaterial.map = hudTexture(dialogCanvas);
    }
    const ctx = dialogCanvas.getContext('2d')!;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (!dialog) ui?.draw(ctx, items);
    sheet?.paint(ctx);
    dialogMaterial.map!.needsUpdate = true;
  }
  const blocked = new Set<HTMLElement>();
  function unblock() {
    for (const el of blocked) el.inert = false;
    blocked.clear();
  }
  let sheet: DialogLayer | undefined;
  let focusBeforeDialog: HTMLElement | null = null;
  let dialogKey = '';
  let dialog: HTMLElement | null = null;
  let native: { root: HTMLElement; spec: Sheet; theme: Theme } | undefined;
  function closeDialog() {
    if (!native) return;
    native.root.remove();
    native = undefined;
    syncDialog();
    invalidate();
  }
  function showDialog(spec: Sheet, theme: Theme) {
    native?.root.remove();
    const root = document.createElement('div');
    root.style.cssText = 'position:fixed;inset:0;z-index:2147483598';
    document.body.append(root);
    native = { root, spec, theme };
    syncDialog();
    invalidate();
  }
  function syncDialog() {
    const root = presentation.layout ?? document.body;
    const next = presentation.modalSelector
      ? root.querySelectorAll<HTMLElement>(presentation.modalSelector)
      : undefined;
    const visible = native?.root ?? next?.item(next.length - 1) ?? null;
    const key = visible?.dataset.screen ?? visible?.id ?? '';
    if (visible === dialog && key === dialogKey) return;
    if (
      visible &&
      !dialog &&
      document.activeElement instanceof HTMLElement &&
      !visible.contains(document.activeElement)
    ) {
      focusBeforeDialog = document.activeElement;
    }
    fx?.timeline.cancel('dialog');
    sheet?.dispose();
    sheet = undefined;
    dialogKey = key;
    unblock();
    dialog = visible;
    if (ui) ui.host.hidden = !!dialog;
    dialogMaterial.opacity = 1;
    modalPlane.position.y = 0;
    if (!dialog) {
      if (focusBeforeDialog?.isConnected) focusBeforeDialog.focus({ preventScroll: true });
      focusBeforeDialog = null;
      return;
    }
    for (const child of [...root.children, ...(ui ? [ui.host] : [])]) {
      if (child instanceof HTMLElement && child !== canvas && !child.contains(dialog) && !child.inert) {
        child.inert = true;
        blocked.add(child);
      }
    }
    const spec = native?.spec ?? presentation.dialogs?.read(key);
    const theme = native?.theme ?? presentation.dialogs?.theme;
    if (spec && theme) sheet = new DialogLayer(dialog, spec, theme);
    if (sheet)
      fx?.timeline.play('dialog', [
        {
          ms: 200,
          ease: easeOut,
          apply: (p) => {
            dialogMaterial.opacity = 0.45 + 0.55 * p;
            modalPlane.position.y = (p - 1) * 0.025;
          },
        },
      ]);
    if (!dialog.contains(document.activeElement)) {
      dialog
        .querySelector<HTMLElement>('button:not(:disabled),[tabindex="0"]')
        ?.focus({ preventScroll: true });
    }
  }
  syncDialog();
  const mutations = new MutationObserver((records) => {
    if (
      records.some(
        (r) => r.target !== canvas && !(r.target instanceof Element && r.target.closest('#engine-input')),
      )
    ) {
      syncDialog();
      invalidate();
    }
  });
  if (presentation.layout)
    mutations.observe(presentation.layout, {
      subtree: true,
      childList: true,
      attributes: true,
      characterData: true,
    });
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
    window.addEventListener(
      event,
      (e) => {
        const target = e.target;
        if (target instanceof Element && target.closest('#engine-input,[data-engine-dialog]')) invalidateUI();
        else invalidate();
      },
      { capture: true, signal: listeners.signal },
    );
  document.fonts.ready.then(invalidate);
  let previous = performance.now();
  function draw(now: number) {
    if (!active) return;
    frame = requestAnimationFrame(draw);
    if (driver && 'onFrame' in driver) driver.onFrame(now);

    const dpr = Math.min(devicePixelRatio, 2);
    if (width !== innerWidth || height !== innerHeight || ratio !== dpr) {
      width = innerWidth;
      height = innerHeight;
      ratio = dpr;
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      dirty = true;
    }
    const delta = Math.min(100, Math.max(0, now - previous));
    previous = now;
    const paused = presentation.paused?.() ?? false;
    if (!dirty && !uiDirty && !moving && !fx?.timeline.canAdvance(paused)) return;
    const animating = fx?.timeline.advance(delta, paused, fx.reduced) ?? false;
    const start = performance.now();
    renderer.info.reset();
    const repaint = dirty;
    dirty = false;
    if (repaint) presentation.update?.(now);
    moving = (presentation.animate?.(now) ?? false) || animating;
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
    if (repaint && basePlane.visible) {
      metrics.hudPaints++;
      const previousWidth = hud.canvas.width,
        previousHeight = hud.canvas.height;
      hud.paint(
        presentation.layout,
        presentation.holes?.() ?? new Set(surfaces.map((s) => s.element)),
        dpr,
        presentation.slots?.(),
        sheet?.root,
      );
      if (previousWidth !== hud.canvas.width || previousHeight !== hud.canvas.height) {
        material.map!.dispose();
        material.map = hudTexture();
      }
      if (presentation.paintEffects?.(hud.context, now)) dirty = true;

      material.map!.needsUpdate = true;
    }
    if (repaint || uiDirty || (!sheet && ui)) {
      uiDirty = false;
      paintInterface();
    }
    renderer.setViewport(0, 0, width, height);
    renderer.setScissorTest(false);
    renderer.render(overlay, screen);
    for (const layer of presentation.foreground?.() ?? []) {
      renderer.clearDepth();
      renderer.render(layer.scene, layer.camera);
    }
    if (fx && fx.scene.children.length && !dialog) {
      fx.resize();
      renderer.render(fx.scene, fx.camera);
    }
    metrics.frames++;
    metrics.cpuMs = performance.now() - start;
    metrics.drawCalls = renderer.info.render.calls;
    metrics.triangles = renderer.info.render.triangles;
    metrics.textures = renderer.info.memory.textures;
    metrics.geometries = renderer.info.memory.geometries;
    canvas.dataset.frames = String(metrics.frames);
    canvas.dataset.hudPaints = String(metrics.hudPaints);
    if (profile) {
      canvas.dataset.drawCalls = String(metrics.drawCalls);
      canvas.dataset.cpuMs = metrics.cpuMs.toFixed(2);
      canvas.dataset.triangles = String(metrics.triangles);
      canvas.dataset.textures = String(metrics.textures);
      canvas.dataset.geometries = String(metrics.geometries);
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
    sheet?.dispose();
    native?.root.remove();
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
    fx?.dispose();
    dialogMaterial.map?.dispose();
    dialogMaterial.dispose();
    presentation.dispose?.();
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
  return { invalidate, invalidateUI, showDialog, closeDialog, dispose, metrics };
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
