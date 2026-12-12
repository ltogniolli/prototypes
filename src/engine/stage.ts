import { CanvasLayer } from './canvas-layer';
import { easeOut } from './animation';
import type { Effects } from './effects';
import { DialogLayer, type Sheet } from './dialog';
import type { Theme } from './widgets';
import { Mesh, InstancedMesh, OrthographicCamera, Scene, WebGLRenderer, type Camera } from 'three';
import { Hud } from './hud';
import { GameInterface, type UiItem } from './interface';

export type Surface = {
  scene: Scene;
  camera: Camera;
  paintLabels?: (context: CanvasRenderingContext2D, area: DOMRect) => void;
} & ({ element: Element; viewport?: () => DOMRect } | { element?: undefined; viewport: () => DOMRect });
export interface Presentation {
  effects?: Effects;
  paused?(): boolean;
  widgets?(): readonly UiItem[];
  layout?: HTMLElement;
  modalSelector?: string;
  dialogs?: { theme: Theme; read: (id: string) => Sheet | undefined };
  surfaces(): Surface[];
  holes?(): ReadonlySet<Element>;
  foreground?(): Surface[];
  paintEffects?(context: CanvasRenderingContext2D, now: number): boolean;
  // Called before the first update at a new viewport size, independent of event delivery.
  resize?(width: number, height: number, ratio: number): void;
  update?(now: number): void;
  // Visual time since the latest interval tick, capped at one step. Never fed back to simulation.
  animate?(now: number, sinceTickMs: number): boolean;
  dispose?(): void;
}
export type Driver = ({ onFrame: (now: number) => void } | { interval: number; tick: () => void }) & {
  resetClock?: () => void;
};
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
    labelPaints: 0,
    animationPaints: 0,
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
  let sceneDirty = false;
  const invalidateScene = () => {
    sceneDirty = true;
  };
  let uiDirty = true;
  const invalidateUI = () => {
    uiDirty = true;
  };
  const invalidate = () => {
    dirty = true;
  };
  let lastTick = 0;
  function startTimer() {
    if (!driver || !('tick' in driver)) return;
    lastTick = performance.now();
    return window.setInterval(() => {
      lastTick = performance.now();
      driver.tick();
    }, driver.interval);
  }
  let timer = startTimer();
  const listeners = new AbortController();
  const hud = new Hud();
  const ui = presentation.widgets ? new GameInterface(invalidate) : undefined;
  const labels: {
    layer: CanvasLayer;
    scene: Scene;
    camera: Camera;
    draw: Surface['paintLabels'];
    area: DOMRect;
  }[] = [];
  const overlay = new Scene();
  const screen = new OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  screen.position.z = 1;
  const basePlane = new CanvasLayer(hud.canvas);
  basePlane.visible = !!presentation.layout || !!presentation.paintEffects;
  overlay.add(basePlane);
  let animatedPanel: CanvasLayer | undefined;
  const fx = presentation.effects;
  fx?.prepare(renderer);
  const modalPlane = new CanvasLayer();
  const dialogMaterial = modalPlane.material;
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
    modalPlane.paint(new DOMRect(0, 0, width, height), ratio, (ctx) => {
      if (!dialog) ui?.draw(ctx, items);
      sheet?.paint(ctx);
    });
  }
  const blocked = new Set<HTMLElement>();
  function unblock() {
    for (const el of blocked) el.inert = false;
    blocked.clear();
  }
  let sheet: DialogLayer | undefined;
  let focusBeforeDialog: HTMLElement | null = null;
  let dialogKey = '',
    revision = '';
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
    const same = visible === dialog && key === dialogKey;
    const nextRev = visible?.dataset.revision ?? '';
    if (same && revision === nextRev) return;
    revision = nextRev;
    const restore = same ? sheet?.scroll : undefined;
    const activeKey = (document.activeElement as HTMLElement | null)?.dataset.choice;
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
    if (restore != null) sheet?.restore(restore, activeKey);
    if (sheet && !same)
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
        (r) =>
          r.target !== canvas &&
          !(
            r.target instanceof Element &&
            r.target.closest('#engine-input,[data-board],[data-surface-input],[role=scrollbar]')
          ),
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
      presentation.resize?.(width, height, ratio);
      dirty = true;
    }
    const delta = Math.min(100, Math.max(0, now - previous));
    previous = now;
    const paused = presentation.paused?.() ?? false;
    if (!dirty && !sceneDirty && !uiDirty && !moving && !fx?.timeline.canAdvance(paused)) return;
    const animating = fx?.timeline.advance(delta, paused, fx.reduced) ?? false;
    const start = performance.now();
    renderer.info.reset();
    const repaint = dirty;
    const refreshScene = sceneDirty || repaint;
    sceneDirty = dirty = false;
    if (refreshScene) presentation.update?.(now);
    const sinceTickMs =
      driver && 'tick' in driver && !paused && !fx?.reduced
        ? Math.max(0, Math.min(driver.interval, now - lastTick))
        : 0;
    moving = (presentation.animate?.(now, sinceTickMs) ?? false) || animating;
    const surfaces = presentation.surfaces();
    renderer.setScissorTest(false);
    renderer.setClearColor(0x142027, 1);
    renderer.clear();
    renderer.setScissorTest(true);
    let slot = 0;
    for (const { element, scene, camera, viewport, paintLabels } of surfaces) {
      const r = viewport?.() ?? element!.getBoundingClientRect();
      if (!r.width || !r.height || r.bottom < 0 || r.top > height) continue;
      renderer.setViewport(r.x, height - r.bottom, r.width, r.height);
      renderer.setScissor(r.x, height - r.bottom, r.width, r.height);
      renderer.clearDepth();
      renderer.render(scene, camera);
      if (paintLabels) {
        // Visible surfaces may change order while only the 3D scene animates.
        const cached = labels[slot];
        const layer = cached?.layer ?? new CanvasLayer();
        if (
          refreshScene ||
          !cached ||
          cached.scene !== scene ||
          cached.camera !== camera ||
          cached.draw !== paintLabels ||
          cached.area.x !== r.x ||
          cached.area.y !== r.y ||
          cached.area.width !== r.width ||
          cached.area.height !== r.height
        ) {
          layer.paint(r, dpr, paintLabels);
          labels[slot] = { layer, scene, camera, draw: paintLabels, area: DOMRect.fromRect(r) };
          metrics.labelPaints++;
        }
        renderer.render(layer, screen);
        slot++;
      }
    }
    while (labels.length > slot) labels.pop()!.layer.dispose();
    if (repaint && basePlane.visible) {
      metrics.hudPaints++;
      hud.paint(
        presentation.layout,
        presentation.holes?.() ?? new Set(surfaces.flatMap((s) => (s.element ? [s.element] : []))),
        dpr,
        sheet?.root,
      );
      if (presentation.paintEffects?.(hud.context, now)) dirty = true;
      basePlane.upload();
    }
    if (hud.animation) {
      if (!animatedPanel) {
        animatedPanel = new CanvasLayer();
        animatedPanel.renderOrder = 1;
        overlay.add(animatedPanel);
      }
      const { area, paint } = hud.animation;
      animatedPanel.paint(area, dpr, paint);
      animatedPanel.scale.set(area.width / width, area.height / height, 1);
      animatedPanel.position.set(
        (area.x * 2 + area.width) / width - 1,
        1 - (area.y * 2 + area.height) / height,
        0,
      );
      metrics.animationPaints++;
    } else if (animatedPanel) {
      animatedPanel.removeFromParent();
      animatedPanel.dispose();
      animatedPanel = undefined;
    }
    if (repaint || uiDirty || (!sheet && ui)) {
      uiDirty = false;
      paintInterface();
    }
    renderer.setViewport(0, 0, width, height);
    renderer.setScissorTest(false);
    renderer.render(overlay, screen);
    const preview = sheet?.preview((-modalPlane.position.y * height) / 2);
    if (preview) {
      const { view, viewport, clip } = preview;
      renderer.setViewport(viewport.x, height - viewport.bottom, viewport.width, viewport.height);
      renderer.setScissor(clip.x, height - clip.bottom, clip.width, clip.height);
      renderer.setScissorTest(true);
      renderer.clearDepth();
      renderer.render(view.scene, view.camera);
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, width, height);
    }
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
      canvas.dataset.animationPaints = String(metrics.animationPaints);
      canvas.dataset.labelPaints = String(metrics.labelPaints);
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
      if (!active) return;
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
      if (active) return;
      warning?.close();
      warning?.remove();
      warning = undefined;
      previous = performance.now();
      driver?.resetClock?.();
      fx?.prepare(renderer);
      active = true;
      dirty = true;
      uiDirty = true;
      timer = startTimer();
      frame = requestAnimationFrame(draw);
    },
    { signal: listeners.signal },
  );
  function dispose() {
    if (listeners.signal.aborted) return;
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
    const layers = [...presentation.surfaces(), ...(presentation.foreground?.() ?? [])];
    // Finish transfer callbacks before their objects disappear. Owners detach their own
    // batches first, then the stage releases the remaining shared meshes exactly once.
    fx?.dispose();
    presentation.dispose?.();
    const resources = new Set<{ dispose: () => void }>();
    for (const layer of layers) {
      layer.scene.traverse((object) => {
        if (object instanceof InstancedMesh) resources.add(object);
        if (object instanceof Mesh) {
          resources.add(object.geometry);
          for (const material of [object.material].flat()) resources.add(material);
        }
      });
    }
    for (const item of resources) item.dispose();
    for (const { layer } of labels) layer.dispose();
    animatedPanel?.dispose();
    basePlane.dispose();
    modalPlane.dispose();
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
  return { invalidate, invalidateScene, invalidateUI, showDialog, closeDialog, dispose, metrics };
}
function recovery(message: string) {
  const dialog = document.createElement('dialog');
  const description = document.createElement('p');
  description.textContent = message;
  description.tabIndex = -1;
  description.autofocus = true;
  dialog.setAttribute('aria-label', 'Gráficos 3D indisponíveis');
  dialog.style.cssText =
    'margin:auto;max-width:min(400px,90vw);padding:20px;border:1px solid #bf9c61;border-radius:12px;background:#16242a;color:#fff1cf;font:16px/1.5 system-ui';
  dialog.addEventListener('cancel', (event) => event.preventDefault());
  dialog.addEventListener('keydown', (event) => event.stopPropagation());
  const button = document.createElement('button');
  button.textContent = 'Recarregar e reiniciar';
  button.style.cssText =
    'margin-top:14px;padding:10px 16px;border:1px solid #bf9c61;border-radius:7px;color:#fff1cf;background:#26483f;font:inherit;cursor:pointer';
  button.onclick = () => location.reload();
  dialog.append(description, button);
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}
