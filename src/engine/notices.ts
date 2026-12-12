import { easeOut, type Timeline } from './animation';
import { bindRegion } from './hud';
import { panel, wrap } from './widgets';

type Message = {
  label: HTMLElement;
  text: string;
  color: string;
  key: string;
  timer?: number;
  reveal: number;
  lines: string[];
  width: number;
};
const font = '600 12px system-ui';
let sequence = 0;

// The log exposes plain text to assistive technology. Only the canvas defines the visible layout.
export class Notices {
  private messages: Message[] = [];
  private measure = document.createElement('canvas').getContext('2d')!;
  private resize: ResizeObserver;
  private width = -1;
  private layered = false;
  private pendingFrame?: number;
  constructor(
    private host: HTMLElement,
    private timeline: Timeline,
    private invalidate: () => void,
    private max = 3,
    canLift?: (area: DOMRect) => boolean,
  ) {
    bindRegion(host, (ctx, r, lift) => {
      if (lift) {
        this.layered = this.messages.some((item) => item.reveal < 1) && !!canLift?.(r) && lift();
        if (this.layered) return;
      }
      let y = r.y;
      for (const item of this.messages) {
        const height = 14 + item.lines.length * 16;
        const width = item.width;
        const x = r.x + (r.width - width) / 2;
        ctx.save();
        ctx.translate(0, -6 * (1 - item.reveal));
        ctx.globalAlpha *= item.reveal;
        panel(ctx, new DOMRect(x + 1, y + 1, width - 2, height - 2), '#111b21f5', 8);
        ctx.strokeStyle = item.color + '99';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = item.color;
        ctx.fillRect(x + 7, y + 7, 3, height - 14);
        ctx.fillStyle = '#f6f1e5';
        ctx.font = font;
        item.lines.forEach((line, i) => ctx.fillText(line, x + 16, y + 19 + i * 16, width - 26));
        ctx.restore();
        y += height + 4;
      }
    });
    this.resize = new ResizeObserver(() => {
      // A container can change width independently of the window. Writing its
      // height during observation would notify this same observer recursively.
      if (host.clientWidth === this.width || this.pendingFrame !== undefined) return;
      this.pendingFrame = requestAnimationFrame(() => {
        this.pendingFrame = undefined;
        this.reflow();
      });
    });
    this.resize.observe(host);
  }
  reflow() {
    if (this.host.clientWidth !== this.width) this.layout();
  }
  private layout() {
    this.width = this.host.clientWidth;
    this.measure.font = font;
    let height = 0;
    for (const item of this.messages) {
      item.lines = wrap(this.measure, item.text, Math.max(1, this.width - 30));
      item.width = Math.min(
        this.width,
        Math.ceil(Math.max(...item.lines.map((s) => this.measure.measureText(s).width))) + 30,
      );
      height += 18 + item.lines.length * 16;
    }
    this.host.style.height = Math.max(0, height - 4) + 'px';
    this.invalidate();
  }
  private remove(item: Message) {
    if (item.key) this.timeline.cancel(item.key);
    clearTimeout(item.timer);
    item.label.remove();
    this.messages = this.messages.filter((other) => other !== item);
  }
  push(text: string, color: string, duration: number) {
    if (this.messages.length >= this.max) this.remove(this.messages[0]);
    const label = document.createElement('span');
    label.textContent = text;
    this.host.append(label);
    const item: Message = { key: 'notice-' + sequence++, text, color, label, reveal: 1, lines: [], width: 0 };
    this.messages.push(item);
    this.layout();
    this.timeline.play(item.key, [
      {
        ms: 170,
        ease: easeOut,
        apply: (p) => {
          item.reveal = p;
          if (!this.layered || p === 1) this.invalidate();
        },
      },
    ]);
    item.timer = window.setTimeout(() => {
      this.remove(item);
      this.layout();
    }, duration);
  }
  // Persistent status such as a countdown can change each second without restarting the entry animation.
  status(text: string, color: string) {
    const current = this.messages[0];
    if (!text) {
      if (current) this.clear();
      return;
    }
    if (current?.text === text && current.color === color) return;
    if (current) {
      current.text = text;
      current.color = color;
      current.label.textContent = text;
    } else {
      const label = document.createElement('span');
      label.textContent = text;
      this.host.append(label);
      this.messages.push({ key: '', text, color, label, reveal: 1, lines: [], width: 0 });
    }
    this.layout();
  }
  clear() {
    for (const item of this.messages) this.remove(item);
    this.layout();
  }
  dispose() {
    this.resize.disconnect();
    if (this.pendingFrame !== undefined) cancelAnimationFrame(this.pendingFrame);
    this.clear();
  }
}
