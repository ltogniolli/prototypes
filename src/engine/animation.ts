export const easeOut = (p: number) => 1 - (1 - p) ** 3;
export const smooth = (p: number) => p * p * (3 - 2 * p);
export type Tween = { ms: number; apply: (progress: number) => void; ease?: (p: number) => number };
type Track = {
  steps: readonly Tween[];
  index: number;
  elapsed: number;
  clock: 'game' | 'ui';
  cleanup?: () => void;
};

// Times are in milliseconds. A replacement also releases the old track's resources.
export class Timeline {
  private tracks = new Map<string, Track>();
  get active() {
    return this.tracks.size > 0;
  }
  canAdvance(paused: boolean) {
    if (!paused) return this.active;
    for (const track of this.tracks.values()) if (track.clock === 'ui') return true;
    return false;
  }
  play(key: string, steps: readonly Tween[], clock: Track['clock'] = 'ui', cleanup?: () => void) {
    this.cancel(key);
    if (!steps.length) {
      cleanup?.();
      return;
    }
    this.tracks.set(key, { steps, index: 0, elapsed: 0, clock, cleanup });
    steps[0].apply(0);
  }
  cancel(key: string) {
    const track = this.tracks.get(key);
    this.tracks.delete(key);
    track?.cleanup?.();
  }
  advance(delta: number, paused: boolean, reduced = false) {
    let moving = false;
    for (const [key, track] of [...this.tracks]) {
      if (!reduced && paused && track.clock === 'game') continue;
      track.elapsed += Math.max(0, delta);
      while (this.tracks.get(key) === track) {
        const step = track.steps[track.index];
        const p = reduced || step.ms <= 0 ? 1 : Math.min(1, track.elapsed / step.ms);
        step.apply(step.ease ? step.ease(p) : p);
        if (p < 1) {
          moving = true;
          break;
        }
        if (this.tracks.get(key) !== track) break;
        track.elapsed -= Math.max(0, step.ms);
        if (++track.index === track.steps.length) {
          this.cancel(key);
          break;
        }
      }
    }
    return moving;
  }
  clear() {
    for (const key of [...this.tracks.keys()]) this.cancel(key);
  }
}
