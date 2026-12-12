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
  readonly host = document.createElement('div');
  private readonly buttons = new Map<string, HTMLButtonElement>();
  constructor(private invalidate: () => void) {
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

// A semantic target can provide positioning, clipping and keyboard events while
// its pixels come entirely from the same widget renderer as world annotations.
const bindings = new WeakMap<Element, Widget>();
export function bindWidget(element: HTMLElement, widget: Widget) {
  bindings.set(element, widget);
  if (element.dataset.widget !== widget.kind) element.dataset.widget = widget.kind;
}
export function unbindWidget(element: HTMLElement) {
  bindings.delete(element);
  if (element.dataset.widget) delete element.dataset.widget;
}
export function boundWidget(element: Element) {
  return bindings.get(element);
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
