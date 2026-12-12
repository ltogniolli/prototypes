import {
  CanvasTexture,
  BufferGeometry,
  BufferAttribute,
  Color,
  DynamicDrawUsage,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  Scene,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  type WebGLRenderer,
} from 'three';
import { Timeline, easeOut } from './animation';

const slots = 12,
  particles = 12,
  sides = 8,
  vertices = slots * particles * (sides + 1);
const circle = Array.from({ length: sides }, (_, i) => [
  Math.cos((i * 2 * Math.PI) / sides),
  Math.sin((i * 2 * Math.PI) / sides),
]);
const rays = Array.from({ length: particles }, (_, i) => [Math.cos(i * 2.4), Math.sin(i * 2.4)]);

// A ring of fixed slots shares one draw, including per-vertex opacity for overlapping bursts.
function sparkMesh() {
  const geometry = new BufferGeometry();
  const indices: number[] = [];
  for (let center = 0; center < vertices; center += sides + 1) {
    for (let i = 0; i < sides; i++) indices.push(center, center + 1 + i, center + 1 + ((i + 1) % sides));
  }
  geometry.setIndex(indices);
  geometry.setAttribute(
    'position',
    new BufferAttribute(new Float32Array(vertices * 3), 3).setUsage(DynamicDrawUsage),
  );
  geometry.setAttribute(
    'color',
    new BufferAttribute(new Float32Array(vertices * 4), 4).setUsage(DynamicDrawUsage),
  );
  const mesh = new Mesh(
    geometry,
    new MeshBasicMaterial({ vertexColors: true, transparent: true, depthTest: false, depthWrite: false }),
  );
  mesh.frustumCulled = false;
  return mesh;
}

// Transient geometry lives in screen space, independently of the static HUD.
export class Effects {
  readonly scene = new Scene();
  readonly camera = new OrthographicCamera(0, 1, 1, 0, 0.1, 200);
  readonly timeline = new Timeline();
  private sparks = sparkMesh();
  private live = 0;
  private sequence = 0;
  private motion = matchMedia('(prefers-reduced-motion: reduce)');
  get reduced() {
    return this.motion.matches;
  }
  constructor() {
    this.camera.position.z = 100;
  }
  prepare(renderer: WebGLRenderer) {
    if (this.reduced || this.live) return;
    // compile() alone defers the program log and uniform queries to the first
    // render. Resolve them before play, without drawing any particles.
    const geometry = this.sparks.geometry;
    geometry.setDrawRange(0, 0);
    try {
      renderer.render(this.sparks, this.camera);
    } finally {
      geometry.setDrawRange(0, Infinity);
    }
  }
  resize() {
    this.sparks.position.y = innerHeight;
    this.camera.right = innerWidth;
    this.camera.top = innerHeight;
    this.camera.updateProjectionMatrix();
  }
  burst(x: number, y: number, color: string, text?: string) {
    if (this.reduced) return;
    const slot = this.sequence++ % slots;
    const key = 'burst-' + slot;
    this.timeline.cancel(key);
    const tint = new Color(color);
    const geometry = this.sparks.geometry;
    const points = geometry.getAttribute('position');
    const colors = geometry.getAttribute('color');
    const first = slot * particles * (sides + 1);
    this.live++;
    if (this.live === 1) this.scene.add(this.sparks);
    let caption: Sprite | undefined;
    if (text) {
      const c = document.createElement('canvas');
      c.width = 384;
      c.height = 72;
      const ctx = c.getContext('2d')!;
      ctx.font = 'bold 36px system-ui';
      ctx.textAlign = 'center';
      ctx.lineWidth = 9;
      ctx.strokeStyle = '#111a1b';
      ctx.strokeText(text, 192, 50, 370);
      ctx.fillStyle = color;
      ctx.fillText(text, 192, 50, 370);
      const map = new CanvasTexture(c);
      map.colorSpace = SRGBColorSpace;
      caption = new Sprite(new SpriteMaterial({ map, depthTest: false }));
      caption.scale.set(192, 36, 1);
      caption.renderOrder = 1;
      this.sparks.add(caption);
    }
    // Use a fixed budget and deterministic directions. Visuals never draw from game RNG.
    this.timeline.play(
      key,
      [
        {
          ms: text ? 850 : 440,
          apply: (p) => {
            const travel = easeOut(p);
            for (let i = 0; i < particles; i++) {
              const r = (22 + i * 3) * travel;
              const px = x + r * rays[i][0],
                py = -y + r * rays[i][1] + travel * 18 - 25 * p * p;
              const radius = ((i % 3) + 1) * (1 - p);
              const center = first + i * (sides + 1);
              points.setXYZ(center, px, py, 0);
              for (let j = 0; j < sides; j++) {
                points.setXYZ(center + 1 + j, px + circle[j][0] * radius, py + circle[j][1] * radius, 0);
              }
              for (let j = 0; j <= sides; j++) colors.setXYZW(center + j, tint.r, tint.g, tint.b, 1 - p * p);
            }
            points.needsUpdate = true;
            colors.needsUpdate = true;
            if (caption) {
              caption.position.set(x, -y + 18 + travel * 42, 1);
              caption.material.opacity = Math.min(1, (1 - p) * 4);
            }
          },
        },
      ],
      'ui',
      () => {
        for (let i = first; i < first + particles * (sides + 1); i++) points.setXYZ(i, 0, 0, 0);
        points.needsUpdate = true;
        this.live--;
        if (this.live === 0) this.sparks.removeFromParent();
        caption?.removeFromParent();
        caption?.material.map?.dispose();
        caption?.material.dispose();
      },
    );
  }
  at(element: Element | null, color: string, text?: string) {
    if (!element) return;
    const box = element.getBoundingClientRect();
    this.burst(box.left + box.width / 2, box.top + box.height / 2, color, text);
  }
  dispose() {
    this.timeline.clear();
    this.sparks.geometry.dispose();
    this.sparks.material.dispose();
  }
}
