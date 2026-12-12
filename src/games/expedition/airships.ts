import { BoxGeometry, Group, Mesh, MeshLambertMaterial, SphereGeometry, type Vector3 } from 'three';
import { SolidInstances } from '../../engine/instances';

// Flight direction is local +Z. Only visible missions receive a model.
export class Airships extends SolidInstances {
  private hull = new SphereGeometry(0.5, 10, 8);
  private block = new BoxGeometry();
  private colors = new Map<string, MeshLambertMaterial>();
  private teams = new Map<number, { model: Group; color: string }>();
  private active = new Set<number>();
  constructor() {
    // Match the terrain's instanced shader so launch needs no new program.
    super({ flatShading: true });
  }
  begin() {
    this.active.clear();
  }
  private build(color: string) {
    const model = new Group();
    const part = (
      shape: BoxGeometry | SphereGeometry,
      tone: string,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
    ) => {
      if (!this.colors.has(tone))
        this.colors.set(tone, new MeshLambertMaterial({ color: tone, flatShading: true }));
      const piece = new Mesh(shape, this.colors.get(tone));
      piece.position.set(x, y, z);
      piece.scale.set(w, h, d);
      model.add(piece);
      return piece;
    };
    const brass = '#d39242',
      ivory = '#fff2c5';
    part(this.hull, color, 0, 0, 0, 18, 18, 36);
    part(this.hull, ivory, 0, 0, 14, 10, 10, 9);
    for (const z of [-6, 6]) {
      part(this.hull, brass, 0, 0, z, 17.7, 17.7, 4);
      part(this.block, brass, 0, -10, z, 1.3, 7, 1.3);
    }
    part(this.block, '#6d472e', 0, -14, 0, 8, 5, 15);
    part(this.block, ivory, 0, -12, 0, 9, 1.6, 16);
    part(this.block, color, 0, 4, -15, 2, 11, 9);
    part(this.block, brass, 0, 0, -15, 20, 2, 7);
    this.source.add(model);
    return model;
  }
  positionTeam(id: number, color: string, from: Vector3, to: Vector3, progress: number, reduced: boolean) {
    this.active.add(id);
    let team = this.teams.get(id);
    if (team?.color !== color) {
      team?.model.removeFromParent();
      team = { model: this.build(color), color };
      this.teams.set(id, team);
    }
    const { model } = team;
    model.position.lerpVectors(from, to, progress);
    // Clear the relief between launch and arrival without changing horizontal progress.
    model.position.y += 32 + (reduced ? 17 : 38 * Math.sin(Math.PI * progress));
    model.rotation.y = Math.atan2(to.x - from.x, to.z - from.z);
    return model;
  }
  finish() {
    for (const [id, team] of this.teams) {
      if (this.active.has(id)) continue;
      team.model.removeFromParent();
      this.teams.delete(id);
    }
    this.sync();
  }
  override dispose() {
    super.dispose();
    this.teams.clear();
    this.hull.dispose();
    this.block.dispose();
    for (const color of this.colors.values()) color.dispose();
    this.colors.clear();
  }
}
