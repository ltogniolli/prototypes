import type { Camera, Vector3 } from 'three';
import { wrap, type Theme, paintWidget, projectAnchor, type Widget, type Rect } from './widgets';

export type WidgetPlacement =
  | { screen: Rect }
  | {
      point: Vector3;
      camera: Camera;
      viewport: Rect;
      width: number;
      height: number;
      offsetX?: number;
      offsetY?: number;
    };

export type UiItem = { id: string; placement: WidgetPlacement; widget: Widget };

export function bounds(placement: WidgetPlacement): Rect | undefined {
  if ('screen' in placement) return placement.screen;
  const { width, height } = placement;
  const { x, y, inDepth } = projectAnchor(placement.point, placement.camera, placement.viewport);
  if (!inDepth) return;
  return {
    x: x - width / 2 + (placement.offsetX ?? 0),
    y: y - height / 2 + (placement.offsetY ?? 0),
    width,
    height,
  };
}

export function intersect(a: Rect, b: Rect): Rect | undefined {
  const x = Math.max(a.x, b.x),
    y = Math.max(a.y, b.y);
  const width = Math.min(a.x + a.width, b.x + b.width) - x,
    height = Math.min(a.y + a.height, b.y + b.height) - y;
  if (width > 0 && height > 0) return { x, y, width, height };
}

// Native widgets use the same rectangles for painting, mouse, touch and keyboard.
// The transparent buttons expose names and browser focus to assistive technology.
export class GameInterface {
  readonly host = document.createElement('div');
  private readonly buttons = new Map<string, HTMLButtonElement>();
  constructor(private invalidate: () => void) {
    this.host.id = 'engine-input';
    this.host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483599';
    document.body.append(this.host);
  }
  draw(ctx: CanvasRenderingContext2D, items: readonly UiItem[]) {
    const seen = new Set<string>();
    const screen = { x: 0, y: 0, width: innerWidth, height: innerHeight };
    for (const item of items) {
      const clip = 'viewport' in item.placement ? intersect(item.placement.viewport, screen) : screen;
      const area = bounds(item.placement);
      if (!clip || !area || !intersect(area, clip)) continue;
      ctx.save();
      ctx.beginPath();
      ctx.rect(clip.x, clip.y, clip.width, clip.height);
      ctx.clip();
      paintWidget(ctx, item.widget, area, (rect, spec) => {
        const box = intersect(rect, clip);
        if (!box) return;
        const key = item.id + '/' + spec.id;
        seen.add(key);
        let button = this.buttons.get(key);
        if (!button) {
          button = document.createElement('button');
          button.style.cssText =
            'position:fixed;cursor:pointer;pointer-events:auto;opacity:0;margin:0;padding:0;border:0';
          this.buttons.set(key, button);
          this.host.append(button);
        }
        if (button.textContent !== spec.label) button.textContent = spec.label;
        if (button.disabled !== !!spec.disabled) button.disabled = !!spec.disabled;
        const pressed = spec.selected === undefined ? null : String(spec.selected);
        if (button.getAttribute('aria-pressed') !== pressed) {
          if (pressed === null) button.removeAttribute('aria-pressed');
          else button.setAttribute('aria-pressed', pressed);
        }
        const position = {
          left: box.x + 'px',
          top: box.y + 'px',
          width: box.width + 'px',
          height: box.height + 'px',
        };
        for (const [prop, value] of Object.entries(position)) {
          if (button.style.getPropertyValue(prop) !== value) button.style.setProperty(prop, value);
        }
        button.onclick = () => {
          spec.action();
          this.invalidate();
        };
        if (!button.disabled && button.matches(':hover')) {
          ctx.fillStyle = '#ffffff15';
          ctx.fillRect(box.x, box.y, box.width, box.height);
        }
        if (button.matches(':focus-visible')) {
          ctx.strokeStyle = '#efd08d';
          ctx.lineWidth = 2;
          ctx.strokeRect(box.x, box.y, box.width, box.height);
        }
      });
      ctx.restore();
    }
    for (const [key, button] of this.buttons)
      if (!seen.has(key)) {
        button.remove();
        this.buttons.delete(key);
      }
  }
  clear() {
    if (!this.buttons.size) return;
    this.host.replaceChildren();
    this.buttons.clear();
  }
  dispose() {
    this.clear();
    this.host.remove();
  }
}

export class Tooltip {
  private measure = document.createElement('canvas').getContext('2d')!;
  private visible?: UiItem;
  constructor(
    private theme: Theme,
    private invalidate: () => void,
  ) {}
  items() {
    return this.visible ? [this.visible] : [];
  }
  hide() {
    if (!this.visible) return;
    this.visible = undefined;
    this.invalidate();
  }
  show(title: string, description: string, x: number, y: number) {
    const width = Math.min(280, innerWidth - 16);
    this.measure.font = '13px system-ui';
    const height = 46 + 18 * wrap(this.measure, description, width - 24).length;
    const left = Math.max(8, Math.min(x + 12, innerWidth - width - 8));
    const top = y + height + 18 < innerHeight ? y + 14 : Math.max(8, y - height - 12);
    this.visible = {
      id: 'tip',
      widget: { kind: 'tooltip', title, description, theme: this.theme },
      placement: { screen: { x: left, y: top, width, height } },
    };
    this.invalidate();
  }
}
