import type { Camera, Vector3 } from 'three';
import { paintWidget, projectAnchor, type Widget, type Rect } from './widgets';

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

export function bounds(placement: WidgetPlacement): Rect {
  if ('screen' in placement) return placement.screen;
  const { width, height } = placement;
  const { x, y } = projectAnchor(placement.point, placement.camera, placement.viewport);
  return {
    x: x - width / 2 + (placement.offsetX ?? 0),
    y: y - height / 2 + (placement.offsetY ?? 0),
    width,
    height,
  };
}

// Native widgets use the same rectangles for painting, mouse, touch and keyboard.
// The transparent buttons expose names and browser focus to assistive technology.
export class GameInterface {
  private readonly host = document.createElement('div');
  private readonly buttons = new Map<string, HTMLButtonElement>();
  constructor() {
    this.host.id = 'engine-input';
    this.host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483599';
    document.body.append(this.host);
  }
  draw(ctx: CanvasRenderingContext2D, items: readonly UiItem[]) {
    const seen = new Set<string>();
    for (const item of items) {
      paintWidget(ctx, item.widget, bounds(item.placement), (box, spec) => {
        const key = item.id + '/' + spec.id;
        seen.add(key);
        let button = this.buttons.get(key);
        if (!button) {
          button = document.createElement('button');
          button.style.cssText = 'position:fixed;pointer-events:auto;opacity:0;margin:0;padding:0;border:0';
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
        button.onclick = spec.action;
        if (button.matches(':focus-visible')) {
          ctx.strokeStyle = '#efd08d';
          ctx.lineWidth = 2;
          ctx.strokeRect(box.x, box.y, box.width, box.height);
        }
      });
    }
    for (const [key, button] of this.buttons)
      if (!seen.has(key)) {
        button.remove();
        this.buttons.delete(key);
      }
  }
  dispose() {
    this.buttons.clear();
    this.host.remove();
  }
}
