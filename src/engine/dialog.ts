import { paintWidget, panel, wrap, type Widget, type Rect, type Theme } from './widgets';

export type Sheet = {
  title: string;
  eyebrow: string;
  description: string;
  cards?: { title: string; description: string }[];
  footer?: string;
  actions: { label: string; id: string; action: () => void; disabled?: boolean }[];
  width?: number;
};
type Entry = { widget: Widget; box: Rect };

// Canvas layout drives the semantic controls too. The native scroll surface
// handles gestures, wheel, keyboard navigation and scrolling focused controls.
export class DialogLayer {
  private viewport = document.createElement('div');
  private content = document.createElement('div');
  private buttons: HTMLButtonElement[] = [];
  private entries: Entry[] = [];
  private box!: Rect;
  private ctx = document.createElement('canvas').getContext('2d')!;
  private size = '';
  constructor(
    public root: HTMLElement,
    private sheet: Sheet,
    private theme: Theme,
  ) {
    const host = this.viewport;
    host.dataset.engineDialog = sheet.title;
    host.setAttribute('role', 'dialog');
    host.setAttribute('aria-modal', 'true');
    host.setAttribute('aria-label', sheet.title);
    host.style.cssText =
      'position:fixed;opacity:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;z-index:10';
    this.content.style.cssText = 'position:relative;width:100%;overflow:hidden';
    host.append(this.content);
    const narration = document.createElement('span');
    narration.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden';
    narration.textContent = [
      sheet.eyebrow,
      sheet.description,
      ...(sheet.cards ?? []).map((c) => c.title + '. ' + c.description),
      sheet.footer,
    ].join(' ');
    this.content.append(narration);
    for (const item of sheet.actions) {
      const b = document.createElement('button');
      b.style.cssText = 'position:absolute;box-sizing:border-box;min-width:0;margin:0;cursor:pointer';
      b.disabled = !!item.disabled;
      b.textContent = item.label;
      b.dataset.act = item.id;
      b.onclick = (e) => {
        e.stopPropagation();
        item.action();
      };
      this.content.append(b);
      this.buttons.push(b);
    }
    root.append(host);
    this.layout();
    this.buttons.find((b) => !b.disabled)?.focus({ preventScroll: true });
  }
  private layout() {
    const { ctx, sheet, theme } = this;
    const size = innerWidth + 'x' + innerHeight;
    if (this.size === size) return;
    this.size = size;
    this.entries = [];
    const w = Math.min(innerWidth - 20, sheet.width ?? 560);
    const pad = w < 460 ? 16 : 28,
      body = w - pad * 2;
    let y = pad;
    const add = (widget: Widget, height: number, x = pad, width = body, top = y) =>
      this.entries.push({ widget, box: { x, y: top, width, height } });
    const paragraph = (value: string, font: string, lh: number, color: string) => {
      ctx.font = font;
      const height = wrap(ctx, value, body).length * lh;
      add({ kind: 'text', value, font, lineHeight: lh, color }, height);
      y += height + 10;
    };
    paragraph(sheet.eyebrow.toUpperCase(), 'bold 12px system-ui', 17, theme.accent);
    paragraph(
      sheet.title,
      w < 460 ? 'bold 25px Georgia' : 'bold 32px Georgia',
      w < 460 ? 30 : 37,
      theme.title,
    );
    paragraph(sheet.description, '14px system-ui', 21, theme.text);
    const cards = sheet.cards ?? [];
    const cols = Math.max(1, Math.min(cards.length, Math.floor((body + 10) / 200)));
    const cw = (body - 10 * (cols - 1)) / cols;
    for (let i = 0; i < cards.length; i += cols) {
      const row = cards.slice(i, i + cols);
      ctx.font = '13px system-ui';
      const h = 48 + 18 * Math.max(...row.map((c) => wrap(ctx, c.description, cw - 24).length));
      row.forEach((c, k) => add({ kind: 'card', ...c, theme }, h, pad + k * (cw + 10), cw));
      y += h + 10;
    }
    if (sheet.footer) paragraph(sheet.footer, 'bold 12px system-ui', 18, theme.accent);
    y += 6;
    const across = body / sheet.actions.length >= 200;
    const bw = across ? (body - 10 * (sheet.actions.length - 1)) / sheet.actions.length : body;
    sheet.actions.forEach((action, i) => {
      const x = pad + (across ? i * (bw + 10) : 0);
      add({ kind: 'button', ...action, selected: i === 0, theme }, 44, x, bw);
      Object.assign(this.buttons[i].style, {
        left: x + 'px',
        top: y + 'px',
        width: bw + 'px',
        height: '44px',
      });
      if (!across) y += 54;
    });
    y += pad + (across ? 44 : -10);
    const height = Math.min(y, innerHeight - 24);
    this.box = {
      x: Math.floor((innerWidth - w) / 2),
      y: Math.floor((innerHeight - height) / 2),
      width: w,
      height,
    };
    Object.assign(this.viewport.style, {
      left: this.box.x + 'px',
      top: this.box.y + 'px',
      width: w + 'px',
      height: height + 'px',
    });
    this.content.style.height = y + 'px';
  }
  paint(ctx: CanvasRenderingContext2D) {
    this.layout();
    const { box: b, theme } = this;
    ctx.save();
    ctx.fillStyle = theme.scrim;
    ctx.fillRect(0, 0, innerWidth, innerHeight);
    ctx.shadowColor = '#000a';
    ctx.shadowBlur = 32;
    panel(ctx, b, theme.panel, 15);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = theme.line;
    ctx.stroke();
    ctx.clip();
    ctx.translate(b.x, b.y - this.viewport.scrollTop);
    let index = 0;
    for (const { widget, box } of this.entries) {
      if (widget.kind === 'button') {
        const button = this.buttons[index++];
        widget.focused = button.matches(':focus-visible');
        widget.hovered = button.matches(':hover');
      }
      paintWidget(ctx, widget, box);
    }
    ctx.restore();
    const total = this.content.offsetHeight;
    if (total > b.height)
      panel(
        ctx,
        {
          x: b.x + b.width - 7,
          y: b.y + (b.height * this.viewport.scrollTop) / total,
          width: 4,
          height: (b.height * b.height) / total,
        },
        theme.accent,
        2,
      );
  }
  dispose() {
    this.viewport.remove();
  }
}
