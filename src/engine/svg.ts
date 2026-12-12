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
