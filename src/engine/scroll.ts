import { panel, type Rect } from './widgets';

export type ScrollSpec = {
  label: string;
  color: string;
  horizontal?: boolean;
};

let sequence = 0;
const gutter = 12;
const inset = 10;

// The host remains the single source for gesture physics, focus scrolling and position.
// The fixed target is inside the viewport's focus group, out of the content's layout.
export class ScrollRail {
  private target = document.createElement('div');
  private drag?: { pointer: number; offset: number };
  private horizontal: boolean;
  constructor(
    private host: HTMLElement,
    private spec: ScrollSpec,
  ) {
    const rail = this.target;
    this.horizontal = !!spec.horizontal;
    if (!host.id) host.id = 'scrollport-' + ++sequence;
    host.style.scrollbarWidth = 'none';
    rail.style.cssText =
      'position:fixed;z-index:1;touch-action:none;cursor:pointer;user-select:none;opacity:0';
    rail.hidden = true;
    rail.tabIndex = 0;
    rail.role = 'scrollbar';
    rail.ariaLabel = spec.label;
    rail.setAttribute('aria-controls', host.id);
    rail.ariaOrientation = this.horizontal ? 'horizontal' : 'vertical';
    rail.ariaValueMin = '0';
    rail.ariaValueMax = '100';
    host.append(rail);
    rail.onkeydown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // Keep Tab navigation and Space on the rail independent of the game's hotkeys.
      if (e.key === 'Tab') {
        e.stopPropagation();
        return;
      }
      const { start, size, max } = this.metrics();
      const step = Math.max(1, Math.floor(size * 0.85));
      let next: number;
      switch (e.key) {
        case 'Home':
          next = 0;
          break;
        case 'End':
          next = max;
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          next = start - 40;
          break;
        case 'ArrowRight':
        case 'ArrowDown':
          next = start + 40;
          break;
        case ' ':
          next = start + (e.shiftKey ? -step : step);
          break;
        case 'PageUp':
          next = start - step;
          break;
        case 'PageDown':
          next = start + step;
          break;
        default:
          return;
      }
      e.stopPropagation();
      e.preventDefault();
      this.move(next);
    };
    rail.onpointerdown = (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      e.preventDefault();
      rail.focus({ preventScroll: true });
      rail.setPointerCapture(e.pointerId);
      const { position, thumb } = this.metrics();
      const offset = this.local(e) - position;
      this.drag = { pointer: e.pointerId, offset: offset >= 0 && offset <= thumb ? offset : thumb / 2 };
      this.seek(e);
    };
    rail.onpointermove = (e) => this.seek(e);
    rail.onlostpointercapture = () => (this.drag = undefined);
    if (this.horizontal) host.addEventListener('wheel', this.wheel, { passive: false });
  }
  private wheel = (e: WheelEvent) => {
    if (this.host.scrollHeight > this.host.clientHeight + 1) return;
    if (e.defaultPrevented || e.ctrlKey || e.shiftKey || e.deltaX || !e.deltaY) return;
    const { max, start, size } = this.metrics();
    if (max <= 0 || (e.deltaY < 0 ? start <= 0 : start >= max)) return;
    e.preventDefault();
    this.move(start + e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? size : 1));
  };
  private metrics() {
    const h = this.host;
    const [start, size, total] = this.horizontal
      ? [h.scrollLeft, h.clientWidth, h.scrollWidth]
      : [h.scrollTop, h.clientHeight, h.scrollHeight];
    const max = total - size,
      length = Math.max(0, size - 2 * inset);
    const thumb = Math.min(length * 0.9, Math.max(28, (length * size) / Math.max(1, total)));
    const travel = length - thumb;
    const fraction = max > 0 ? Math.max(0, Math.min(1, start / max)) : 0;
    return { start, size, max, length, thumb, travel, fraction, position: travel * fraction };
  }
  private move(value: number) {
    if (this.horizontal) this.host.scrollLeft = value;
    else this.host.scrollTop = value;
  }
  private local(e: PointerEvent) {
    const r = this.target.getBoundingClientRect();
    return this.horizontal ? e.clientX - r.left : e.clientY - r.top;
  }
  private seek(e: PointerEvent) {
    if (this.drag?.pointer !== e.pointerId) return;
    const { travel, max } = this.metrics();
    if (travel > 0) this.move(((this.local(e) - this.drag.offset) * max) / travel);
  }
  draw(ctx: CanvasRenderingContext2D, r: Rect) {
    const { length, thumb, position, max, fraction } = this.metrics();
    const rail = this.target;
    const hidden = max <= 1 || length < 12;
    if (rail.hidden !== hidden) rail.hidden = hidden;
    if (hidden) return;
    const horizontal = this.horizontal;
    const x = r.x + this.host.clientLeft + (horizontal ? inset : this.host.clientWidth - gutter);
    const y = r.y + this.host.clientTop + (horizontal ? this.host.clientHeight - gutter : inset);
    const rect = (start: number, size: number, thickness: number) => {
      const pad = (gutter - thickness) / 2;
      return horizontal
        ? { x: x + start, y: y + pad, width: size, height: thickness }
        : { x: x + pad, y: y + start, width: thickness, height: size };
    };
    const hit = rect(0, length, gutter);
    const percent = String(Math.round(fraction * 100));
    if (rail.ariaValueNow !== percent) rail.ariaValueNow = percent;
    const style = rail.style;
    style.left = hit.x + 'px';
    style.top = hit.y + 'px';
    style.width = hit.width + 'px';
    style.height = hit.height + 'px';
    const active = rail.matches(':hover,:focus-visible');
    ctx.save();
    panel(ctx, rect(0, length, 6), '#070e15cf', 3);
    panel(ctx, rect(position, thumb, active ? 6 : 4), active ? '#fff1c2' : this.spec.color, 3);
    ctx.restore();
  }
  hide() {
    this.target.hidden = true;
    this.drag = undefined;
  }
  dispose() {
    this.host.removeEventListener('wheel', this.wheel);
    this.target.remove();
  }
}
