import { Scene, Vector3, OrthographicCamera, InstancedMesh } from 'three';
import { Airships } from '../src/games/expedition/airships';

export async function closeFlight() {
  const { mount } = await import('../src/engine/stage');
  const scene = new Scene(),
    camera = new OrthographicCamera();
  const ships = new Airships();
  ships.begin();
  ships.positionTeam(1, '#44aaff', new Vector3(), new Vector3(10, 0, 0), 0.5, false);
  ships.finish();
  scene.add(ships);
  const counts = watchInstances(scene);
  const stage = mount({
    surfaces: () => [{ scene, camera, viewport: () => new DOMRect(0, 0, 100, 100) }],
    dispose: () => ships.dispose(),
  });
  stage!.dispose();
  stage!.dispose();
  return counts();
}

export function watchInstances(root: Scene) {
  const resources = new Set();
  const released: string[] = [];
  root.traverse((node) => {
    if (!(node instanceof InstancedMesh)) return;
    for (const item of [node, node.geometry, node.material].flat()) {
      if (resources.has(item)) continue;
      resources.add(item);
      item.addEventListener('dispose', () => released.push(item.uuid));
    }
  });
  return () => ({ total: resources.size, unique: new Set(released).size, count: released.length });
}
