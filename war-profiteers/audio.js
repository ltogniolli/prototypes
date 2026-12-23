// Synthesized sound. Nothing is loaded; everything is oscillators and one noise buffer.
let ctx, out, noise, muted = false, ambient;
const last = {};

export function wake() { // browsers only allow audio after a user gesture
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  ctx = new AudioContext();
  const comp = ctx.createDynamicsCompressor();
  out = ctx.createGain(); out.gain.value = muted ? 0 : 0.5; out.connect(comp).connect(ctx.destination);
  noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(); ambient = ctx.createGain();
  src.buffer = noise; src.loop = true; f.type = 'lowpass'; f.frequency.value = 170; ambient.gain.value = 0.10;
  src.connect(f).connect(ambient).connect(out); src.start();
}
export function mute(v) { muted = v; if (out) out.gain.setTargetAtTime(v ? 0 : 0.5, ctx.currentTime, 0.03); }

function tone(f, t, dur, vol, type = 'triangle', to = f) {
  const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(to, s + dur);
  g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol, s + 0.006); g.gain.exponentialRampToValueAtTime(0.0008, s + dur);
  o.connect(g).connect(out); o.start(s); o.stop(s + dur + 0.02);
}
function hiss(t, dur, vol, freq, type = 'bandpass', to = freq) {
  const b = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), s = ctx.currentTime + t;
  b.buffer = noise; f.type = type; f.frequency.setValueAtTime(freq, s); f.frequency.exponentialRampToValueAtTime(to, s + dur);
  g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(0.0008, s + dur);
  b.connect(f).connect(g).connect(out); b.start(s, Math.random()); b.stop(s + dur + 0.02);
}
const SOUNDS = {
  click: () => { hiss(0, 0.04, 0.3, 2400); tone(210, 0, 0.05, 0.16, 'square'); },
  coin: () => { tone(1320, 0, 0.1, 0.13); tone(1980, 0.06, 0.24, 0.12); },
  cash: () => { hiss(0, 0.07, 0.25, 4200); for (const [i, f] of [1050, 1400, 1760, 2100].entries()) tone(f, 0.05 + i * 0.05, 0.28, 0.12); },
  arrive: () => { tone(150, 0, 0.12, 0.3, 'sine', 80); hiss(0, 0.1, 0.22, 700); },
  made: () => { tone(620, 0, 0.35, 0.11, 'square', 600); hiss(0, 0.3, 0.18, 5200, 'highpass'); tone(110, 0, 0.12, 0.3, 'sine', 60); },
  no: () => { tone(165, 0, 0.11, 0.2, 'sawtooth'); tone(120, 0.1, 0.18, 0.2, 'sawtooth'); },
  march: () => { for (let i = 0; i < 6; i++) hiss(i * 0.11, 0.07, i % 3 ? 0.2 : 0.4, 1500); },
  boom: () => { hiss(0, 0.9, 0.7, 900, 'lowpass', 50); tone(90, 0, 0.6, 0.55, 'sine', 28); },
  gun: () => { for (let i = 0; i < 4; i++) hiss(i * 0.085 + Math.random() * 0.03, 0.06, 0.16, 1900); },
  take: () => { for (const [i, f] of [392, 494, 587, 784].entries()) tone(f, i * 0.11, 0.34, 0.13, 'sawtooth'); },
  lose: () => { for (const [i, f] of [440, 370, 294].entries()) tone(f, i * 0.16, 0.4, 0.14, 'sawtooth'); },
  alarm: () => { for (const t of [0, 0.32]) tone(520, t, 0.28, 0.16, 'sawtooth', 780); },
  bell: () => { for (const f of [523, 1046, 1569, 2210]) tone(f, 0, 2.6, 0.11, 'sine'); },
};
export function play(name, gap = 60) { // gap: minimum milliseconds between repeats of one sound
  if (!ctx || muted || ctx.state !== 'running') return;
  const now = performance.now();
  if (now - (last[name] || -1e9) < gap) return;
  last[name] = now; SOUNDS[name]();
}
