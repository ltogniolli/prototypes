import { bindRegion } from './hud';
import { panel, paintWidget, wrap, type Theme, type Widget } from './widgets';

type Draw = (ctx: CanvasRenderingContext2D) => void;
type Command = (event: MouseEvent) => void;
// Positions are local to the board. Only the outer scrolling viewport belongs to the page.
export class Board {
  private commands: Draw[] = [];
  private narration: string[] = [];
  private controls = new Map<string, HTMLElement>();
  private seen = new Set<string>();
  private measure = document.createElement('canvas').getContext('2d')!;
  width = 0;
  constructor(
    readonly host: HTMLElement,
    readonly theme: Theme,
  ) {
    host.style.cssText = 'position:relative;display:block;flex:none;min-width:0';
    host.dataset.board = '';
    bindRegion(host, (ctx, r) => {
      ctx.translate(r.x, r.y);
      for (const command of this.commands) command(ctx);
    });
  }
  begin() {
    this.commands = [];
    this.narration = [];
    this.seen.clear();
    this.width = this.host.clientWidth;
  }
  finish(height: number) {
    if (this.host.getAttribute('role') === 'group' && this.host.hasAttribute('aria-label')) {
      const description = this.narration.join(' · ');
      if (this.host.getAttribute('aria-description') !== description)
        this.host.setAttribute('aria-description', description);
    }
    const value = Math.ceil(height) + 'px';
    if (this.host.style.height !== value) this.host.style.height = value;
    for (const [key, node] of this.controls)
      if (!this.seen.has(key)) {
        node.remove();
        this.controls.delete(key);
      }
  }
  draw(command: Draw) {
    this.commands.push(command);
  }
  frame(r: DOMRect, fill = this.theme.card, line = this.theme.line, radius = 9) {
    this.draw((ctx) => {
      panel(ctx, r, fill, radius);
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      ctx.stroke();
    });
  }
  widget(r: DOMRect, spec: Widget) {
    this.draw((ctx) => paintWidget(ctx, spec, r));
  }
  text(
    value: string,
    x: number,
    y: number,
    width: number,
    color = this.theme.text,
    font = '12px system-ui',
    align: CanvasTextAlign = 'left',
    narrate = true,
  ) {
    if (value && narrate) this.narration.push(value);
    this.draw((ctx) => {
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.fillText(value, x, y, Math.max(1, width));
      ctx.textAlign = 'left';
    });
  }
  paragraph(
    value: string,
    x: number,
    y: number,
    w: number,
    color = this.theme.text,
    font = '12px system-ui',
    line = 16,
  ) {
    if (value) this.narration.push(value);
    this.measure.font = font;
    for (const row of wrap(this.measure, value, w)) {
      this.text(row, x, y + line - 3, w, color, font, 'left', false);
      y += line;
    }
    return y;
  }
  // A window in the HUD reveals the model underneath. Geometry and hit targets use the same coordinates.
  window(r: DOMRect, radius = 0) {
    this.draw((ctx) => {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(r.x, r.y, r.width, r.height, radius);
      ctx.clip();
      ctx.clearRect(r.x, r.y, r.width, r.height);
      ctx.restore();
    });
  }
  control(
    key: string,
    r: DOMRect,
    label: string,
    action: Command | null,
    opts: {
      id?: string;
      cls?: string;
      disabled?: boolean;
      pressed?: boolean;
      data?: Record<string, string>;
      parent?: HTMLElement;
    } = {},
  ) {
    let node = this.controls.get(key);
    if (!node) {
      node = document.createElement(action ? 'button' : 'div');
      node.style.cssText =
        'position:absolute;opacity:0;padding:0;margin:0;border:none;min-height:0;min-width:0;overflow:hidden;box-sizing:border-box';
      this.controls.set(key, node);
    }
    const parent = opts.parent ?? this.host;
    if (node.parentNode !== parent) parent.append(node);
    this.seen.add(key);
    const pos = { left: r.x + 'px', top: r.y + 'px', width: r.width + 'px', height: r.height + 'px' };
    for (const [k, v] of Object.entries(pos))
      if (node.style.getPropertyValue(k) !== v) node.style.setProperty(k, v);
    if (opts.id && node.id !== opts.id) node.id = opts.id;
    if (opts.cls && !node.classList.contains(opts.cls.split(' ')[0])) node.className = opts.cls;
    if (label && node.ariaLabel !== label) node.ariaLabel = label;
    if (action && node.style.cursor !== 'pointer') node.style.cursor = 'pointer';
    for (const [k, v] of Object.entries(opts.data ?? {})) if (node.dataset[k] !== v) node.dataset[k] = v;
    if (node instanceof HTMLButtonElement) {
      if (node.disabled !== !!opts.disabled) node.disabled = !!opts.disabled;
      if (opts.pressed != null && node.ariaPressed !== String(opts.pressed))
        node.ariaPressed = String(opts.pressed);
      node.onclick = action;
      const current = node;
      this.draw((ctx) => {
        if (current.matches(':focus-visible,.tut-target,:enabled:hover')) {
          ctx.lineWidth = 2;
          ctx.strokeStyle = this.theme.accent;
          ctx.beginPath();
          ctx.roundRect(r.x + 1, r.y + 1, r.width - 2, r.height - 2, 6);
          ctx.stroke();
        }
      });
    }
    return node;
  }
  // The value is accessible even when the progress is painted by a 3D model.
  progress(key: string, bounds: DOMRect, label: string, fraction: number, detail: string, color?: string) {
    const level = Math.max(0, Math.min(1, fraction));
    if (color) this.widget(bounds, { kind: 'progress', fraction: level, color });
    const percent = Math.round(100 * level);
    const node = this.range(
      'progressbar',
      key,
      bounds,
      label,
      percent,
      0,
      100,
      percent + '% · ' + detail,
      '',
    );
    node.style.pointerEvents = 'none';
    return node;
  }
  meter(
    key: string,
    bounds: DOMRect,
    label: string,
    value: number,
    min: number,
    max: number,
    text: string,
    description: string,
  ) {
    return this.range('meter', key, bounds, label, value, min, max, text, description);
  }
  private range(
    role: 'meter' | 'progressbar',
    key: string,
    bounds: DOMRect,
    label: string,
    value: number,
    min: number,
    max: number,
    text: string,
    description: string,
  ) {
    const node = this.control(key, bounds, label, null);
    const attrs = {
      role,
      'aria-valuemin': String(min),
      'aria-valuemax': String(max),
      'aria-valuenow': String(Math.max(min, Math.min(value, max))),
      'aria-valuetext': text,
      'aria-description': description,
    };
    for (const [attr, v] of Object.entries(attrs))
      if (node.getAttribute(attr) !== v) node.setAttribute(attr, v);
    return node;
  }
  iconButton(
    key: string,
    r: DOMRect,
    label: string,
    icon: Path2D,
    action: Command,
    opts: {
      disabled?: boolean;
      data?: Record<string, string>;
      iconColor?: string;
      inset?: number;
    } = {},
  ) {
    const control = this.control(key, r, label, action, opts);
    if (control.title !== label) control.title = label;
    const pad = opts.inset ?? 2;
    const face = new DOMRect(r.x + pad, r.y + pad, r.width - 2 * pad, r.height - 2 * pad);
    this.widget(face, {
      kind: 'button',
      id: key,
      label,
      icon,
      iconColor: opts.iconColor,
      disabled: opts.disabled,
      theme: this.theme,
      action: () => {},
    });
    return control;
  }
  button(
    key: string,
    r: DOMRect,
    label: string,
    action: Command,
    disabled = false,
    selected = false,
    cls = '',
  ) {
    this.widget(r, {
      kind: 'button',
      label,
      action: () => {},
      id: key,
      disabled,
      selected,
      theme: this.theme,
      font: 'bold 12px system-ui',
    });
    return this.control(key, r, label, action, { cls, disabled });
  }
}
export type Lesson = {
  title: string;
  body: string;
  step: string;
  hint?: string;
  progress: number;
  skip: string;
  onSkip: () => void;
  next?: string;
  onNext: () => void;
};
export function teach(board: Board, lesson: Lesson, compact = false) {
  const t = board.theme;
  board.begin();
  const w = board.width;
  const inlineTitle = compact && w >= 460;
  board.text(lesson.step, 1, 20, inlineTitle ? 96 : w - 117, t.accent, 'bold 11px system-ui');
  board.button('skip', new DOMRect(w - 110, 0, 109, 30), lesson.skip, lesson.onSkip);
  board.widget(new DOMRect(0, compact ? 33 : 37, w, 3), {
    kind: 'progress',
    fraction: lesson.progress,
    color: t.accent,
  });
  if (inlineTitle) board.text(lesson.title, 102, 21, w - 220, t.title, 'bold 16px Georgia');
  else board.text(lesson.title, 1, compact ? 55 : 63, w - 3, t.title, 'bold 17px Georgia');
  let y = inlineTitle ? 41 : compact ? 60 : 72;
  const instructions = () => {
    if (lesson.hint) y = board.paragraph(lesson.hint, 1, y + 4, w - 3, t.accent, 'bold 12px system-ui', 17);
    if (lesson.next) {
      const next = board.button(
        'next',
        new DOMRect(0, y + 4, w, 37),
        lesson.next,
        lesson.onNext,
        false,
        true,
      );
      if (!next.id) next.id = 'tut-next-btn';
      y += 46;
    }
  };
  if (compact) instructions();
  if (lesson.body)
    y = board.paragraph(
      lesson.body,
      1,
      compact ? y + 5 : y,
      w - 3,
      t.text,
      '13px system-ui',
      compact ? 17 : 18,
    );
  if (!compact) instructions();
  const summary = [lesson.step, lesson.title, lesson.body, lesson.hint].join(' ');
  if (board.host.ariaLabel !== summary) board.host.ariaLabel = summary;
  board.finish(y + 2);
}
