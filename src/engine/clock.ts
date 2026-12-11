export function elapsedSeconds(milliseconds: number) {
  return Math.max(0, Math.min(0.25, milliseconds / 1000));
}
export function advanceExpedition(milliseconds: number, speed: number, advance: (dt: number) => void) {
  for (let remaining = elapsedSeconds(milliseconds) * speed; remaining > 0; remaining -= 0.2) {
    advance(Math.min(0.2, remaining));
  }
}
export function expeditionRandom(seed: number) {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
}
