const NS = 'http://www.w3.org/2000/svg';
const properties = [
  'fill',
  'fill-opacity',
  'stroke',
  'stroke-width',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-opacity',
  'stroke-linejoin',
  'stroke-linecap',
  'color',
  'opacity',
  'font-family',
  'font-size',
  'font-weight',
  'text-anchor',
  'dominant-baseline',
  'visibility',
  'display',
  'paint-order',
  'vector-effect',
];

function styleTree(from: Element, to: Element) {
  const style = getComputedStyle(from);
  if (style.display === 'none') {
    to.setAttribute('display', 'none');
    to.replaceChildren();
    return;
  }
  if (style.transform !== 'none' && from !== from.closest('svg')) {
    to.setAttribute('transform', style.transform);
    if (to instanceof SVGElement) {
      to.style.transform = style.transform;
      to.style.transformOrigin = style.transformOrigin;
    }
  }
  for (const key of properties) {
    let value = style.getPropertyValue(key);
    // Computed paint servers contain the document URL; the exported image has its own origin.
    value = value.replace(/url\(["']?[^)]*?#([^"')]+)["']?\)/g, 'url(#$1)');
    to.setAttribute(key, value);
  }
  for (let i = 0; i < from.children.length; i++) styleTree(from.children[i], to.children[i]);
}

export class VectorImages {
  private cache = new WeakMap<Element, { key: string; image?: HTMLImageElement }>();
  constructor(private invalidate: () => void) {}
  get(svg: SVGSVGElement): HTMLImageElement | undefined {
    const box = svg.getBoundingClientRect();
    const key =
      svg.outerHTML +
      getComputedStyle(svg).color +
      box.width +
      ':' +
      box.height +
      (svg.querySelector(':focus-visible,:hover')?.getAttribute('data-k') ?? '');
    let record = this.cache.get(svg);
    if (record?.key === key) return record.image;
    const copy = svg.cloneNode(true) as SVGSVGElement;
    styleTree(svg, copy);
    copy.removeAttribute('style');
    copy.setAttribute('xmlns', NS);
    copy.setAttribute('width', String(Math.max(1, box.width)));
    copy.setAttribute('height', String(Math.max(1, box.height)));
    for (const use of copy.querySelectorAll('use')) {
      const id = use.getAttribute('href')?.slice(1);
      const symbol = id && document.getElementById(id);
      if (symbol && !copy.querySelector('#' + CSS.escape(id))) {
        const defs = document.createElementNS(NS, 'defs');
        defs.append(symbol.cloneNode(true));
        copy.prepend(defs);
      }
    }
    record = { key, image: record?.image };
    this.cache.set(svg, record);
    const image = new Image();
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(copy)], { type: 'image/svg+xml' }),
    );
    image.onload = () => {
      URL.revokeObjectURL(url);
      record.image = image;
      this.invalidate();
    };
    image.onerror = () => URL.revokeObjectURL(url);
    image.src = url;
    return record.image;
  }
}

// Standalone glyphs are decoded once per atlas, even if their cards are reordered.
export function glyphs(paths: Record<string, string>, invalidate: () => void) {
  const cache = new Map<string, HTMLImageElement>();
  return (name: string) => {
    const found = cache.get(name);
    if (found) return found.naturalWidth ? found : undefined;
    const image = new Image();
    cache.set(name, image);
    image.onload = invalidate;
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" color="#ece4c9" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
      (paths[name] ?? '') +
      '</svg>';
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    return undefined;
  };
}
