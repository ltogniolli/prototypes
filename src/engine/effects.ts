import {
  CanvasTexture,
  CircleGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  Scene,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
} from 'three';
import { Timeline, easeOut } from './animation';

// Transient geometry lives in screen space, independently of the static HUD.
export class Effects {
  readonly scene = new Scene();
  readonly camera = new OrthographicCamera(0, 1, 1, 0, 0.1, 200);
  readonly timeline = new Timeline();
  private dot = new CircleGeometry(1, 8);
  private sequence = 0;
  private motion = matchMedia('(prefers-reduced-motion: reduce)');
  get reduced() {
    return this.motion.matches;
  }
  constructor() {
    this.camera.position.z = 100;
  }
  resize() {
    this.camera.right = innerWidth;
    this.camera.top = innerHeight;
    this.camera.updateProjectionMatrix();
  }
  burst(x: number, y: number, color: string, text?: string) {
    if (this.reduced) return;
    const group = new Group();
    const paint = new MeshBasicMaterial({ color, transparent: true, depthTest: false });
    const stars = Array.from({ length: 12 }, () => {
      const star = new Mesh(this.dot, paint);
      group.add(star);
      return star;
    });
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
      group.add(caption);
    }
    group.position.set(x, innerHeight - y, 0);
    this.scene.add(group);
    // Use a fixed budget and deterministic directions. Visuals never draw from game RNG.
    this.timeline.play(
      'burst-' + (this.sequence++ % 12),
      [
        {
          ms: text ? 850 : 440,
          apply: (p) => {
            const travel = easeOut(p);
            paint.opacity = 1 - p * p;
            stars.forEach((star, i) => {
              const a = i * 2.4,
                r = (22 + i * 3) * travel;
              star.position.set(r * Math.cos(a), r * Math.sin(a) + travel * 18 - 25 * p * p, 0);
              star.scale.setScalar(((i % 3) + 1) * (1 - p));
            });
            if (caption) {
              caption.position.set(0, 18 + travel * 42, 1);
              caption.material.opacity = Math.min(1, (1 - p) * 4);
            }
          },
        },
      ],
      'ui',
      () => {
        group.removeFromParent();
        paint.dispose();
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
    this.dot.dispose();
  }
}
