import { ScrollRail } from './scroll';
import type { Preview } from './preview';
import { paintWidget, panel, wrap, type Widget, type Rect, type Theme } from './widgets';

export type Choice = {
  id: string;
  title: string;
  description: string;
  action: () => void;
  disabled?: boolean;
  selected?: boolean;
  group?: string;
};
export type Field = {
  id: string;
  label: string;
  value: string;
  options?: string[][];
  multiline?: boolean;
  change?: (value: string) => void;
};
export type Sheet = {
  preview?: () => Preview;
  choices?: Choice[];
  fields?: Field[];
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
  private rail: ScrollRail;
  private viewport = document.createElement('div');
  private content = document.createElement('div');
  private choices: HTMLButtonElement[] = [];
  private fields: (HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement)[] = [];
  private buttons: HTMLButtonElement[] = [];
  private entries: Entry[] = [];
  private box!: Rect;
  private ctx = document.createElement('canvas').getContext('2d')!;
  private art?: Preview;
  private area?: Rect;
  private size = '';
  constructor(
    public root: HTMLElement,
    private sheet: Sheet,
    private theme: Theme,
  ) {
    const host = this.viewport;
    host.dataset.engineDialog = sheet.title;
    host.setAttribute('role', 'dialog');
    host.tabIndex = -1;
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
    if (sheet.fields?.length) {
      root.style.zIndex = '2147483601';
      root.style.background = 'transparent';
      root.style.backdropFilter = 'none';
      host.style.opacity = '1';
      narration.style.opacity = '0';
    }
    for (const field of sheet.fields ?? []) {
      const input = document.createElement(
        field.options ? 'select' : field.multiline ? 'textarea' : 'input',
      ) as HTMLSelectElement | HTMLTextAreaElement | HTMLInputElement;
      if (input instanceof HTMLSelectElement)
        for (const [value, label] of field.options!) input.add(new Option(label, value));
      if (input instanceof HTMLInputElement) {
        input.type = 'number';
        input.min = '1';
        input.max = '4294967295';
      }
      input.value = field.value;
      input.id = field.id;
      input.ariaLabel = field.label;
      input.style.cssText =
        'position:absolute;box-sizing:border-box;opacity:0;margin:0;font:14px system-ui;background:' +
        theme.card +
        ';color:' +
        theme.text +
        ';padding:6px;border:1px solid ' +
        theme.accent;
      input.onfocus = () => {
        input.style.opacity = '1';
      };
      input.onblur = () => {
        input.style.opacity = '0';
      };
      input.oninput = () => field.change?.(input.value);
      this.content.append(input);
      this.fields.push(input);
    }
    for (const item of sheet.choices ?? []) {
      const b = document.createElement('button');
      b.style.cssText = 'position:absolute;opacity:0;cursor:pointer;margin:0;min-width:0';
      b.disabled = !!item.disabled;
      b.dataset.choice = item.id;
      b.ariaPressed = String(!!item.selected);
      b.textContent = item.title + '. ' + item.description;
      b.onclick = (e) => {
        e.stopPropagation();
        this.choices.forEach((btn, i) => {
          if (sheet.choices![i].group === item.group) btn.ariaPressed = String(btn === b);
        });
        item.action();
      };
      this.choices.push(b);
      this.content.append(b);
    }
    for (const item of sheet.actions) {
      const b = document.createElement('button');
      b.style.cssText =
        'position:absolute;opacity:0;box-sizing:border-box;min-width:0;margin:0;cursor:pointer';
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
    this.rail = new ScrollRail(host, { label: sheet.title, color: theme.accent });
    root.append(host);
    this.art = sheet.preview?.();
    this.layout();
    const first = this.buttons.find((b) => !b.disabled) ?? this.choices.find((b) => !b.disabled);
    // Keep the title in view and don't let Enter activate an action below the fold.
    const target = first && first.offsetTop + first.offsetHeight <= host.clientHeight ? first : host;
    target.focus({ preventScroll: true });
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
    if (this.art) {
      const height = Math.round(body / 4.9);
      this.area = { x: pad, y, width: body, height };
      this.art.fit(body / height);
      y += height + 16;
    }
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
    const place = (el: HTMLElement, x: number, width: number, height: number) =>
      Object.assign(el.style, { left: x + 'px', top: y + 'px', width: width + 'px', height: height + 'px' });
    const fields = sheet.fields ?? [];
    const fieldCols = body >= 530 ? 2 : 1;
    for (let i = 0; i < fields.length;) {
      const count =
        fields[i].multiline || fields[i + 1]?.multiline ? 1 : Math.min(fieldCols, fields.length - i);
      const fw = (body - 12 * (count - 1)) / count,
        fh = fields[i].multiline ? 74 : 36;
      for (let k = 0; k < count; k++) {
        const x = pad + k * (fw + 12),
          field = fields[i + k];
        add(
          { kind: 'deadline', value: field.label, font: 'bold 12px system-ui', color: theme.accent },
          19,
          x,
          fw,
        );
        y += 24;
        place(this.fields[i + k], x, fw, fh);
        y -= 24;
        add({ kind: 'panel', children: [], color: theme.card }, fh, x, fw, y + 24);
      }
      i += count;
      y += fh + 34;
    }
    const choices = sheet.choices ?? [];
    for (let i = 0; i < choices.length;) {
      const group = choices[i].group;
      if (group && (i === 0 || choices[i - 1].group !== group))
        paragraph(group, 'bold 15px system-ui', 20, theme.accent);
      const row = [choices[i]];
      const limit = Math.max(1, Math.min(3, Math.floor((body + 10) / 220)));
      while (row.length < limit && i + row.length < choices.length && choices[i + row.length].group === group)
        row.push(choices[i + row.length]);
      const cw = (body - 10 * (row.length - 1)) / row.length;
      ctx.font = '13px system-ui';
      const h = 48 + 18 * Math.max(...row.map((c) => wrap(ctx, c.description, cw - 24).length));
      row.forEach((c, k) => {
        const x = pad + k * (cw + 10);
        place(this.choices[i + k], x, cw, h);
        add({ kind: 'card', title: c.title, description: c.description, theme }, h, x, cw);
      });
      y += h + 10;
      i += row.length;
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
    ctx.strokeStyle = this.viewport.matches(':focus-visible') ? theme.accent : theme.line;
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
    for (const el of [...this.choices, ...this.fields]) {
      const x = parseFloat(el.style.left),
        y = parseFloat(el.style.top),
        width = parseFloat(el.style.width),
        height = parseFloat(el.style.height);
      if (el instanceof HTMLButtonElement) {
        if (el.disabled) panel(ctx, { x, y, width, height }, '#10121490', 8);
        if (el.ariaPressed === 'true' || el.matches(':enabled:hover,:focus-visible')) {
          ctx.beginPath();
          ctx.roundRect(x + 1, y + 1, width - 2, height - 2, 8);
          ctx.strokeStyle = el.matches(':focus-visible') ? theme.title : theme.accent;
          ctx.lineWidth = el.ariaPressed === 'true' ? 3 : 1.5;
          ctx.stroke();
        }
      } else if (!el.matches(':focus')) {
        const value =
          el instanceof HTMLSelectElement ? (el.selectedOptions[0]?.text ?? '') + '  ▾' : el.value;
        paintWidget(
          ctx,
          { kind: 'text', value, color: theme.text, font: '14px system-ui', lineHeight: 18 },
          { x: x + 8, y: y + 8, width: width - 16, height: height - 12 },
        );
      }
    }
    ctx.restore();
    this.rail.draw(ctx, b);
  }
  preview(offset: number) {
    if (!this.art || !this.area) return;
    const { x, y, width, height } = this.area;
    const top = this.box.y + y - this.scroll + offset;
    const clipTop = Math.max(this.box.y + offset, top);
    const bottom = Math.min(this.box.y + this.box.height + offset, top + height);
    if (bottom <= clipTop) return;
    return {
      view: this.art,
      viewport: new DOMRect(this.box.x + x, top, width, height),
      clip: new DOMRect(this.box.x + x, clipTop, width, bottom - clipTop),
    };
  }
  get scroll() {
    return this.viewport.scrollTop;
  }
  restore(scroll: number, key: string | undefined) {
    this.viewport.scrollTop = scroll;
    if (key)
      this.choices.find((b) => b.dataset.choice === key && !b.disabled)?.focus({ preventScroll: true });
  }
  dispose() {
    this.art?.dispose();
    if (this.fields.length) {
      this.root.style.removeProperty('z-index');
      this.root.style.removeProperty('background');
      this.root.style.removeProperty('backdrop-filter');
    }
    this.rail.dispose();
    this.viewport.remove();
  }
}
