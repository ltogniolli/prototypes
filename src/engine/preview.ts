import {
  AmbientLight,
  BoxGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  Float32BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  SphereGeometry,
} from 'three';
import { SolidInstances } from './instances';

// A small orthographic world for a menu. Static parts are packed only once.
// The dialog owns this scene for as long as it remains open.
export class Preview {
  readonly scene = new Scene();
  readonly camera = new OrthographicCamera(-12, 12, 3, -3, 0.1, 80);
  private parts = new SolidInstances();
  private backdrop: Mesh<PlaneGeometry, MeshBasicMaterial>;
  private shapes = {
    box: new BoxGeometry(),
    cone: new ConeGeometry(0.5, 1, 6),
    cylinder: new CylinderGeometry(0.5, 0.5, 1, 24),
    sphere: new SphereGeometry(0.5, 16, 12),
  };
  private paint = new Map<string, MeshLambertMaterial>();
  constructor(top: string, bottom: string) {
    const sky = new PlaneGeometry(32, 9);
    const a = new Color(top).toArray(),
      b = new Color(bottom).toArray();
    sky.setAttribute('color', new Float32BufferAttribute([...a, ...a, ...b, ...b], 3));
    this.backdrop = new Mesh(sky, new MeshBasicMaterial({ vertexColors: true }));
    this.backdrop.position.set(0, -2, -11);
    this.camera.position.set(0, 3, 20);
    this.camera.lookAt(0, 0, 0);
    const sun = new DirectionalLight(0xffe6bb, 2.45);
    sun.position.set(-6, 9, 5);
    this.scene.add(this.backdrop, this.parts, sun, new AmbientLight(0xd4e7ff, 1.6));
  }
  part(
    shape: keyof Preview['shapes'],
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    if (!this.paint.has(color)) this.paint.set(color, new MeshLambertMaterial({ color, flatShading: true }));
    const mesh = new Mesh(this.shapes[shape], this.paint.get(color));
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    this.parts.source.add(mesh);
    return mesh;
  }
  build() {
    this.parts.sync();
    this.parts.source.clear();
    this.paint.forEach((m) => m.dispose());
    this.paint.clear();
    return this;
  }
  fit(aspect: number) {
    this.camera.top = 12 / aspect;
    this.camera.bottom = -this.camera.top;
    this.camera.updateProjectionMatrix();
  }
  dispose() {
    this.parts.dispose();
    for (const shape of Object.values(this.shapes)) shape.dispose();
    this.paint.forEach((material) => material.dispose());
    this.paint.clear();
    this.backdrop.geometry.dispose();
    this.backdrop.material.dispose();
    this.scene.clear();
  }
}
