import { ScrollRail, type ScrollSpec } from './scroll';
type Paint = (context: CanvasRenderingContext2D, area: DOMRect, lift?: () => boolean) => void;
const regions = new WeakMap<Element, Paint>();
export function bindRegion(host: Element, paint: Paint) {
  regions.set(host, paint);
}
export interface Frame {
  fill?: string | readonly [string, string];
  border?: string;
  thickness?: number;
  radius?: number;
  clip?: boolean;
  scroll?: ScrollSpec | ScrollSpec[];
  layer?: number;
  pin?: 'top' | 'bottom';
}
const frames = new WeakMap<Element, Frame>();
const rails = new WeakMap<Element, ScrollRail[]>();
// Share the layer with the browser so native controls follow the same stacking order.
export function bindFrame(host: HTMLElement, frame: Frame) {
  frames.set(host, frame);
  for (const rail of rails.get(host) ?? []) rail.dispose();
  if (frame.scroll)
    rails.set(
      host,
      [frame.scroll].flat().map((spec) => new ScrollRail(host, spec)),
    );
  else rails.delete(host);
  host.style.zIndex = host.dataset.uiRaised ?? String(frame.layer ?? '');
  if (frame.pin) {
    host.style.position = 'sticky';
    host.style[frame.pin] = '0';
  }
  if (frame.border) host.style.border = (frame.thickness ?? 1) + 'px solid transparent';
  if (frame.radius) host.style.borderRadius = frame.radius + 'px';
}

// Promote a nested panel above a tutorial backdrop without moving the focused element.
export function raiseFrame(host: HTMLElement, layer?: number) {
  if (layer === undefined) delete host.dataset.uiRaised;
  else host.dataset.uiRaised = String(layer);
  host.style.zIndex = String(layer ?? frames.get(host)?.layer ?? '');
}

export class Hud {
  // One unobstructed region can animate above the cached panels, below the modal plane.
  animation?: { area: DOMRect; paint: Paint };
  readonly canvas = document.createElement('canvas');
  readonly context = this.canvas.getContext('2d')!;
  private dialog?: Element;
  private raised = new Set<Element>();
  private drawnRails = new Set<ScrollRail>();
  paint(root: HTMLElement | undefined, holes: ReadonlySet<Element>, scale: number, dialog?: Element) {
    this.animation = undefined;
    this.dialog = dialog;
    const w = Math.round(innerWidth * scale),
      h = Math.round(innerHeight * scale);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    const ctx = this.context;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const previous = this.drawnRails;
    this.drawnRails = new Set();
    if (root) {
      this.raised = new Set(root.querySelectorAll('[data-ui-raised]'));
      this.element(root, holes, true);
    }
    // A fixed input target must retire even when its entire panel was culled.
    for (const rail of previous) if (!this.drawnRails.has(rail)) rail.hide();
  }
  private element(el: Element, holes: ReadonlySet<Element>, root = false) {
    if (el.role === 'scrollbar' || el === this.dialog || el.id === 'game-canvas' || el.id === 'engine-input')
      return;
    if (['STYLE', 'TEMPLATE', 'SCRIPT', 'LINK'].includes(el.tagName)) return;
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height || box.top >= innerHeight || box.bottom <= 0) return;
    const ctx = this.context,
      region = regions.get(el),
      frame = frames.get(el);
    ctx.save();
    if (frame || region) {
      ctx.beginPath();
      ctx.roundRect(box.x, box.y, box.width, box.height, frame?.radius ?? 0);
      const fill = frame?.fill;
      if (fill && !holes.has(el)) {
        if (typeof fill === 'string') ctx.fillStyle = fill;
        else {
          const gradient = ctx.createLinearGradient(0, box.top, 0, box.bottom);
          gradient.addColorStop(0, fill[0]);
          gradient.addColorStop(1, fill[1]);
          ctx.fillStyle = gradient;
        }
        ctx.fill();
      }
      if (frame?.border) {
        ctx.lineWidth = frame.thickness ?? 1;
        ctx.strokeStyle = frame.border;
        ctx.stroke();
      }
      if (region || frame?.clip || frame?.scroll) ctx.clip();
    }
    if (holes.has(el)) ctx.clearRect(box.x, box.y, box.width, box.height);
    if (region)
      region(ctx, box, () => {
        if (this.animation) return false;
        this.animation = { area: box, paint: region };
        return true;
      });
    else if (!holes.has(el)) {
      const nodes = Array.from(el.children).filter((n) => !this.raised.has(n));
      if (root) nodes.push(...this.raised);
      if (nodes.length > 1) nodes.sort((a, b) => this.layer(a) - this.layer(b));
      for (const child of nodes) this.element(child, holes);
    }
    for (const rail of rails.get(el) ?? []) {
      rail.draw(ctx, box);
      this.drawnRails.add(rail);
    }
    if (this.raised.has(el) || el.matches(':focus-visible,.tut-target')) {
      ctx.strokeStyle = '#edc879';
      ctx.lineWidth = 2;
      ctx.strokeRect(box.x + 1, box.y + 1, box.width - 2, box.height - 2);
    }
    ctx.restore();
  }
  private layer(el: Element) {
    return this.raised.has(el) ? Number(el.getAttribute('data-ui-raised')) : (frames.get(el)?.layer ?? 0);
  }
}
