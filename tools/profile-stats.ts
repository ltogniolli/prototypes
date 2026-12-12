// true keeps the isometric view. Reverse each pair to distribute warm-up and drift.
export function cameraOrder(compare: boolean, fixed: boolean) {
  return compare ? [false, true, true, false, false, true] : [fixed, fixed, fixed];
}
type Counters = [frames: number, hud: number, labels: number, animation: number];
type Sample = [...Counters, ms: number];

function distribution(values: number[]) {
  const frames = values.length;
  values.sort((a, b) => a - b);
  return {
    frames,
    renderMs: Math.round(values.reduce((sum, n) => sum + n, 0)),
    p50: values[Math.floor(frames * 0.5)] ?? null,
    p95: values[Math.floor(frames * 0.95)] ?? null,
  };
}

export function frameStats(initial: Counters, samples: Sample[]) {
  const hud: number[] = [],
    labels: number[] = [],
    mixed: number[] = [],
    animation: number[] = [],
    scene: number[] = [];
  let [frame, paint, layer, animated] = initial;
  for (const [count, h, l, a, ms] of samples) {
    if (
      count !== frame + 1 ||
      h < paint ||
      h > paint + 1 ||
      l < layer ||
      a < animated ||
      a > animated + 1 ||
      !Number.isFinite(ms)
    )
      throw new Error('Amostra de quadro inválida ou incompleta.');
    const changes = Number(h > paint) + Number(l > layer) + Number(a > animated);
    const group =
      changes > 1 ? mixed : h > paint ? hud : l > layer ? labels : a > animated ? animation : scene;
    group.push(ms);
    frame = count;
    paint = h;
    layer = l;
    animated = a;
  }
  return {
    ...distribution(samples.map((s) => s[4])),
    hudPaints: paint - initial[1],
    labelPaints: layer - initial[2],
    animationPaints: animated - initial[3],
    byFrame: {
      hud: distribution(hud),
      labels: distribution(labels),
      mixed: distribution(mixed),
      animation: distribution(animation),
      scene: distribution(scene),
    },
  };
}

type Trace = { atMs: number; command: string; webgl?: Record<string, number> };
export function peakFrames(initial: Counters, samples: Sample[], trace: Trace[]) {
  if (samples.length !== trace.length) throw new Error('Rastreamento incompleto.');
  type Peak = Trace & { frame: number; ms: number; layers: string[] };
  const first = new Map<string, Peak>();
  let slowest: Peak | null = null,
    mixed: Peak | null = null;
  for (let i = 0; i < samples.length; i++) {
    const sample = samples[i],
      previous = i === 0 ? initial : samples[i - 1];
    const layers = ['hud', 'labels', 'animation'].filter((_, j) => sample[j + 1] > previous[j + 1]);
    if (!layers.length) layers.push('scene');
    const entry = { ...trace[i], frame: sample[0], ms: sample[4], layers };
    if (!first.has(entry.command)) first.set(entry.command, entry);
    if (!slowest || entry.ms > slowest.ms) slowest = entry;
    if (layers.length > 1 && (!mixed || entry.ms > mixed.ms)) mixed = entry;
  }
  return { slowest, mixed, firstByCommand: Object.fromEntries(first) };
}
