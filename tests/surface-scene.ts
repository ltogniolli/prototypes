import { OrthographicCamera, Scene } from 'three';
import { mount, type Surface } from '../src/engine/stage';

// Read the drawing buffer in the same rAF as WebGLRenderer.render.
export async function sampleLabels() {
  await document.fonts.ready;
  const camera = new OrthographicCamera();
  const make = (x: number, color: string): Surface => ({
    scene: new Scene(),
    camera,
    viewport: () => new DOMRect(x, 20, 100, 80),
    paintLabels(ctx, area) {
      ctx.fillStyle = color;
      ctx.fillRect(area.x + 15, area.y + 30, 20, 20);
    },
  });
  const a = make(20, '#ff0000'),
    b = make(150, '#00ff00');
  let surfaces = [a, b];
  const stage = mount({
    surfaces: () => surfaces,
    animate: () => true,
    paintEffects(ctx) {
      ctx.fillStyle = '#0000ff';
      ctx.fillRect(45, 50, 10, 20);
      return false;
    },
  })!;
  const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas')!;
  const gl = canvas.getContext('webgl2')!;
  const pixel = (x: number) => {
    const rgb = new Uint8Array(4);
    gl.readPixels(
      Math.round(x * devicePixelRatio),
      Math.round((innerHeight - 60) * devicePixelRatio),
      1,
      1,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      rgb,
    );
    return Array.from(rgb);
  };
  const sample = () =>
    new Promise((resolve) =>
      requestAnimationFrame(() =>
        resolve({
          first: pixel(40),
          second: pixel(175),
          hud: pixel(50),
          paints: stage.metrics.labelPaints,
        }),
      ),
    );
  try {
    await sample();
    const before = await sample();
    const cached = await sample();
    surfaces = [b];
    const after = await sample();
    surfaces = [a, b];
    const restored = await sample();
    return { before, cached, after, restored };
  } finally {
    stage.dispose();
  }
}
