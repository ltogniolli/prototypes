import { Board } from './board';
import type { Theme } from './widgets';

export function cells(row: DOMRect, weights: number[], gap = 5) {
  const unit = (row.width - gap * (weights.length - 1)) / weights.reduce((a, b) => a + b, 0);
  let x = row.x;
  return weights.map((weight) => {
    const r = new DOMRect(x, row.y, unit * weight, row.height);
    x += r.width + gap;
    return r;
  });
}

type Icon = (name: string) => CanvasImageSource | undefined;

export class Toolbar extends Board {
  constructor(
    host: HTMLElement,
    theme: Theme,
    private icon: Icon,
  ) {
    super(host, theme);
  }
  background(height: number) {
    const t = this.theme;
    this.draw((ctx) => {
      const shade = ctx.createLinearGradient(0, 0, 0, height);
      shade.addColorStop(0, t.panel);
      shade.addColorStop(1, t.card);
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, this.width, height);
      ctx.fillStyle = t.line;
      ctx.fillRect(0, height - 1, this.width, 1);
    });
  }
  brand(r: DOMRect, mark: string, name: string, caption: string) {
    const t = this.theme;
    this.draw((ctx) => {
      const image = this.icon(mark);
      if (image) ctx.drawImage(image, r.x + 3, r.y + r.height / 2 - 16, 32, 32);
    });
    this.text(name, r.x + 44, r.y + 20, r.width - 48, t.title, 'bold 17px Georgia');
    this.text(caption, r.x + 44, r.y + 35, r.width - 48, t.accent, '10px system-ui');
    const title = this.control('brand', r, name, null);
    title.role = 'heading';
    title.setAttribute('aria-level', '1');
    title.ariaDescription = caption;
  }
  metric(
    key: string,
    r: DOMRect,
    label: string,
    value: string,
    opts: {
      color?: string;
      accent?: string;
      progress?: number;
      timer?: string;
      tip?: string;
    } = {},
  ) {
    const t = this.theme;
    this.frame(r, '#00000036', opts.accent ?? t.line, 7);
    const cx = r.x + r.width / 2;
    this.text(label, cx, r.y + 14, r.width - 9, opts.accent ?? t.text, 'bold 10px system-ui', 'center');
    this.text(value, cx, r.y + 32, r.width - 10, opts.color ?? t.title, 'bold 15px monospace', 'center');
    if (opts.progress !== undefined)
      this.widget(new DOMRect(r.x + 5, r.bottom - 6, r.width - 10, 3), {
        kind: 'progress',
        fraction: opts.progress,
        color: opts.color ?? t.accent,
      });
    const node = this.control(key, r, opts.timer ?? label, null);
    if (node.role !== (opts.timer ? 'timer' : 'group')) node.role = opts.timer ? 'timer' : 'group';
    if (node.textContent !== value) node.textContent = value;
    if (opts.tip) {
      if (node.title !== opts.tip) node.title = opts.tip;
      if (node.ariaDescription !== opts.tip) node.ariaDescription = opts.tip;
    }
    return node;
  }
  action(
    key: string,
    r: DOMRect,
    title: string,
    run: () => void,
    opts: {
      icon?: string;
      text?: string;
      pressed?: boolean;
      disabled?: boolean;
      id?: string;
      data?: Record<string, string>;
    } = {},
  ) {
    const t = this.theme;
    const button = this.control(key, r, title, run, opts);
    if (button.title !== title) button.title = title;
    const label = opts.text ?? '';
    if (button.textContent !== label) button.textContent = label;
    this.draw((ctx) => {
      ctx.save();
      if (opts.disabled) ctx.globalAlpha *= 0.45;
      const active = opts.pressed || button.matches(':focus-visible,:hover');
      const radius = label && opts.icon ? 9 : Math.min(r.width, r.height) / 2;
      ctx.beginPath();
      ctx.roundRect(r.x + 2, r.y + 2, r.width - 4, r.height - 4, radius);
      ctx.fillStyle = opts.pressed ? t.primary : active ? t.hover : t.card;
      ctx.fill();
      ctx.lineWidth = button.matches(':focus-visible') ? 2 : 1;
      ctx.strokeStyle = active ? t.accent : t.line;
      ctx.stroke();
      const center = r.y + r.height / 2;
      if (opts.icon) {
        const image = this.icon(opts.icon);
        if (image) ctx.drawImage(image, r.x + (label ? 9 : r.width / 2 - 9), center - 9, 18, 18);
      }
      if (label) {
        const start = opts.icon ? 28 : 2;
        ctx.font = 'bold 12px system-ui';
        ctx.fillStyle = t.title;
        ctx.textAlign = 'center';
        ctx.fillText(
          label,
          r.x + start + (r.width - start - 3) / 2,
          center + 4,
          Math.max(1, r.width - start - 9),
        );
      }
      ctx.restore();
    });
    return button;
  }
}
