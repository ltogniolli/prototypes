import { Group, InstancedMesh, Mesh, MeshLambertMaterial, type BufferGeometry } from 'three';

// Opaque, flat-colored parts can share one draw per geometry. Author models
// as normal groups under source, then pack their local transforms after edits.
export class SolidInstances extends Group {
  readonly source = new Group();
  private batches = new Map<BufferGeometry, InstancedMesh>();
  private paint: MeshLambertMaterial;
  constructor(options: { flatShading?: boolean } = {}) {
    super();
    this.paint = new MeshLambertMaterial(options);
  }
  // Geometry is supplied by the caller and may be shared by several batches.
  dispose() {
    for (const batch of this.batches.values()) batch.dispose();
    this.batches.clear();
    this.paint.dispose();
    this.source.clear();
    this.clear();
  }
  sync() {
    this.source.updateMatrixWorld(true);
    for (const batch of this.batches.values()) batch.count = 0;
    this.source.traverseVisible((part) => {
      if (!(part instanceof Mesh)) return;
      if (!(part.material instanceof MeshLambertMaterial) || part.material.map || part.material.transparent)
        throw new Error('SolidInstances requer peças Lambert opacas de cor sólida.');
      const geometry = part.geometry;
      let batch = this.batches.get(geometry);
      if (!batch || batch.count === batch.instanceMatrix.count) {
        const next = new InstancedMesh(geometry, this.paint, batch ? batch.count * 2 : 16);
        next.count = batch?.count ?? 0;
        next.frustumCulled = false;
        if (batch) {
          next.instanceMatrix.array.set(batch.instanceMatrix.array);
          next.setColorAt(0, part.material.color);
          next.instanceColor!.array.set(batch.instanceColor!.array);
          this.remove(batch);
          batch.dispose();
        }
        this.add(next);
        this.batches.set(geometry, next);
        batch = next;
      }
      batch.setMatrixAt(batch.count, part.matrixWorld);
      batch.setColorAt(batch.count++, part.material.color);
    });
    for (const batch of this.batches.values()) {
      batch.visible = batch.count > 0;
      batch.instanceMatrix.needsUpdate = true;
      if (batch.instanceColor) batch.instanceColor.needsUpdate = true;
    }
  }
}
