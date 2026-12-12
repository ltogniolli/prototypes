import { label, panel, paintWidget } from './widgets';
import { boundWidget, bounds, type UiItem } from './interface';
import { VectorImages } from './svg';

const transparent = (s: string) => !s || s === 'transparent' || s === 'rgba(0, 0, 0, 0)';
const font = (s: CSSStyleDeclaration) => [s.fontStyle, s.fontWeight, s.fontSize, s.fontFamily].join(' ');

// Existing games supply their measured layout through the semantic tree. Pointer,
// keyboard, native text editing and screen readers share those same hit targets.
export class Hud {
  readonly canvas = document.createElement('canvas');
  readonly context = this.canvas.getContext('2d')!;
  private vectors: VectorImages;
  private range = document.createRange();
  private slots: ReadonlyMap<Element, UiItem[]> = new Map();
  private dialog?: Element;
  private raised = new Set<Element>();
  constructor(invalidate: () => void) {
    this.vectors = new VectorImages(invalidate);
  }
  paint(
    root: HTMLElement | undefined,
    holes: ReadonlySet<Element>,
    scale: number,
    slots: ReadonlyMap<Element, UiItem[]> = new Map(),
    dialog?: Element,
  ) {
    this.dialog = dialog;
    this.slots = slots;
    const w = Math.round(innerWidth * scale),
      h = Math.round(innerHeight * scale);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    const ctx = this.context;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    if (!root) return;
    ctx.fillStyle = getComputedStyle(document.body).backgroundColor;
    ctx.fillRect(0, 0, innerWidth, innerHeight);
    this.raised = new Set(root.querySelectorAll('[data-ui-raised]'));
    this.element(root, holes);
  }
  private element(el: Element, holes: ReadonlySet<Element>) {
    if (el === this.dialog || el.id === 'game-canvas' || el.id === 'engine-input') return;
    if (['STYLE', 'TEMPLATE', 'SCRIPT', 'LINK'].includes(el.tagName)) return;
    const widget = boundWidget(el);
    if (widget) {
      const box = el.getBoundingClientRect();
      if (!box.width || !box.height || box.top > innerHeight || box.bottom < 0) return;
      const ctx = this.context;
      ctx.save();
      paintWidget(ctx, widget, box);
      if (el.matches(':focus-visible,:hover,.tut-target')) {
        ctx.strokeStyle = '#f4d18b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(box.x + 1, box.y + 1, box.width - 2, box.height - 2, 9);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }
    const s = getComputedStyle(el),
      box = el.getBoundingClientRect(),
      ctx = this.context;
    if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') return;
    if (box.width <= 0 || box.height <= 0 || box.bottom < 0 || box.top > innerHeight) {
      if (el.id !== 'game-layout') return;
    }
    ctx.save();
    ctx.globalAlpha *= Number(s.opacity);
    if (holes.has(el)) ctx.clearRect(box.x, box.y, box.width, box.height);
    else if (!transparent(s.backgroundColor))
      panel(ctx, box, s.backgroundColor, parseFloat(s.borderRadius) || 0);
    const gradientColors = s.backgroundImage.match(/rgba?\([^)]+\)/g);
    if (gradientColors?.length && !holes.has(el)) {
      const g = ctx.createLinearGradient(0, box.top, 0, box.bottom || 1);
      gradientColors.forEach((c, i) => g.addColorStop(i / Math.max(1, gradientColors.length - 1), c));
      ctx.fillStyle = g;
      ctx.fillRect(box.x, box.y, box.width, box.height);
    }
    const border = parseFloat(s.borderTopWidth);
    if (border && !transparent(s.borderTopColor)) {
      ctx.lineWidth = border;
      ctx.strokeStyle = s.borderTopColor;
      ctx.beginPath();
      ctx.roundRect(box.x, box.y, box.width, box.height, parseFloat(s.borderRadius) || 0);
      ctx.stroke();
    }
    if (el.matches(':focus-visible')) {
      ctx.strokeStyle = '#efce82';
      ctx.lineWidth = 2;
      ctx.strokeRect(box.x, box.y, box.width, box.height);
    }
    if (this.slots.has(el) && !(el instanceof SVGSVGElement)) {
      this.drawSlot(el);
    } else if (el.getAttribute('data-ui') === 'deadline') {
      paintWidget(ctx, { kind: 'deadline', value: el.textContent ?? '', font: font(s), color: s.color }, box);
    } else if (el.getAttribute('data-ui') === 'progress' && el.firstElementChild instanceof HTMLElement) {
      const fill = el.firstElementChild;
      paintWidget(
        ctx,
        {
          kind: 'progress',
          fraction: fill.getBoundingClientRect().width / Math.max(1, box.width),
          color: getComputedStyle(fill).backgroundColor,
        },
        box,
      );
    } else if (el instanceof SVGSVGElement) {
      if (!holes.has(el) || el.hasAttribute('data-ui-overlay')) {
        const im = this.vectors.get(el);
        if (im) ctx.drawImage(im, box.x, box.y, box.width, box.height);
      }
      this.drawSlot(el);
    } else if (holes.has(el)) {
      // The scene already drew this object into its viewport.
    } else if (
      (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) &&
      el.matches(':focus')
    ) {
      // Expose the native editing surface while typing, including IME, selection and caret.
      ctx.clearRect(box.x, box.y, box.width, box.height);
    } else if (el instanceof HTMLTextAreaElement) {
      paintWidget(
        ctx,
        {
          kind: 'text',
          value: el.value || el.placeholder,
          font: font(s),
          color: s.color,
          lineHeight: parseFloat(s.lineHeight) || 18,
        },
        new DOMRect(box.left + 8, box.top + 8, box.width - 16, box.height - 16),
      );
    } else if (el instanceof HTMLSelectElement || el instanceof HTMLInputElement) {
      const value =
        el instanceof HTMLSelectElement ? (el.selectedOptions[0]?.text ?? '') : el.value || el.placeholder;
      label(ctx, value, box.x + 6, box.y + parseFloat(s.fontSize) + 4, font(s), s.color);
    } else {
      if (
        ['auto', 'hidden', 'scroll', 'clip'].includes(s.overflowY) ||
        ['auto', 'hidden', 'scroll', 'clip'].includes(s.overflowX)
      ) {
        ctx.beginPath();
        ctx.rect(box.x, box.y, box.width, box.height);
        ctx.clip();
      }
      const nodes: Node[] = Array.from(el.childNodes).filter(
        (n) => !(n instanceof Element && this.raised.has(n)),
      );
      if (el === document.body) nodes.push(...this.raised);
      if (nodes.length > 1) {
        const levels = new Map<Node, number>();
        for (const item of nodes) {
          if (!(item instanceof Element)) continue;
          const z = Number(getComputedStyle(item).zIndex);
          if (z) levels.set(item, z);
        }
        if (levels.size) nodes.sort((a, b) => (levels.get(a) ?? 0) - (levels.get(b) ?? 0));
      }
      for (const child of nodes) {
        if (
          el instanceof HTMLDetailsElement &&
          !el.open &&
          !(child instanceof HTMLElement && child.tagName === 'SUMMARY')
        )
          continue;
        if (child instanceof Element) this.element(child, holes);
        else if (child.nodeType === Node.TEXT_NODE && child.textContent?.trim()) this.text(child, s);
      }
    }
    if (this.raised.has(el) || el.classList.contains('tut-target')) {
      ctx.strokeStyle = '#edc879';
      ctx.lineWidth = 2;
      ctx.strokeRect(box.x + 1, box.y + 1, box.width - 2, box.height - 2);
    }
    ctx.restore();
  }
  private drawSlot(el: Element) {
    for (const item of this.slots.get(el) ?? [])
      paintWidget(this.context, item.widget, bounds(item.placement));
  }
  private text(node: Node, s: CSSStyleDeclaration) {
    const value = node.textContent!;
    this.range.selectNodeContents(node);
    const rects = this.range.getClientRects();
    const draw = (str: string, r: DOMRect) => {
      if (s.textTransform === 'uppercase') str = str.toLocaleUpperCase();
      this.context.letterSpacing = s.letterSpacing === 'normal' ? '0px' : s.letterSpacing;
      label(
        this.context,
        str,
        r.left,
        r.top + r.height * 0.5 + parseFloat(s.fontSize) * 0.34,
        font(s),
        s.color,
      );
    };
    if (rects.length === 1) {
      const content = value.replace(/\s+/g, ' ');
      const r = rects[0];
      this.context.font = font(s);
      const trimmed = content.trim();
      const extraWidth = r.width - this.context.measureText(trimmed).width;
      const offset =
        content.startsWith(' ') && extraWidth > 0
          ? Math.min(extraWidth, this.context.measureText(' ').width)
          : 0;
      draw(trimmed, new DOMRect(r.x + offset, r.y, r.width - offset, r.height));
      return;
    }
    for (const match of value.matchAll(/\S+/g)) {
      this.range.setStart(node, match.index!);
      this.range.setEnd(node, match.index! + match[0].length);
      draw(match[0], this.range.getBoundingClientRect());
    }
  }
}
