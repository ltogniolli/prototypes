import { CanvasTexture, LinearFilter, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace } from 'three';

function texture(canvas: HTMLCanvasElement) {
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.minFilter = LinearFilter;
  map.generateMipmaps = false;
  return map;
}

// A screen-aligned plane in the current WebGL viewport. Only a resize needs
// new texture storage. A cached layer can be drawn over multiple 3D frames.
export class CanvasLayer extends Mesh<PlaneGeometry, MeshBasicMaterial> {
  private width: number;
  private height: number;
  constructor(readonly canvas = document.createElement('canvas')) {
    super(
      new PlaneGeometry(2, 2),
      new MeshBasicMaterial({
        map: texture(canvas),
        transparent: true,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    this.width = canvas.width;
    this.height = canvas.height;
  }
  upload() {
    const { canvas, material } = this;
    if (this.width !== canvas.width || this.height !== canvas.height) {
      this.width = canvas.width;
      this.height = canvas.height;
      material.map!.dispose();
      material.map = texture(canvas);
    } else material.map!.needsUpdate = true;
  }
  paint(box: DOMRect, dpr: number, draw: (ctx: CanvasRenderingContext2D, area: DOMRect) => void) {
    const { canvas } = this;
    const w = Math.max(1, Math.round(box.width * dpr)),
      h = Math.max(1, Math.round(box.height * dpr));
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.scale(w / box.width, h / box.height);
    ctx.translate(-box.x, -box.y);
    draw(ctx, box);
    ctx.restore();
    this.upload();
  }
  dispose() {
    this.geometry.dispose();
    this.material.map!.dispose();
    this.material.dispose();
  }
}
