// The low 32 bits are part of Expedition's original map generation.
export function nextSeed(seed: number) {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
}

export function scenarioSeed(query: string) {
  const raw = new URLSearchParams(query).get('seed');
  if (!raw || !/^\d+$/.test(raw)) return;
  const seed = Number(raw);
  if (Number.isInteger(seed) && seed >= 1 && seed <= 0xffffffff) return seed;
}
