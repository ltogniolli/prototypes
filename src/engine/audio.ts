type Note = [hz: number, delay: number, glide?: boolean];
type Cue = Note[] | { wave: OscillatorType; volume: number; duration: number; notes: Note[] };

// One context per mounted game. Chords use separate voices, glides share one envelope.
export class SoundBank {
  private context?: AudioContext;
  private output?: GainNode;
  private on = true;
  constructor(
    private key: string,
    private cues: Record<string, Cue>,
  ) {
    try {
      this.on = localStorage.getItem(key) !== 'off';
    } catch {
      /* Session only */
    }
  }
  get enabled() {
    return this.on;
  }
  set enabled(value: boolean) {
    this.on = value;
    if (this.output) this.output.gain.value = Number(value);
    try {
      localStorage.setItem(this.key, value ? 'on' : 'off');
    } catch {
      /* Session only */
    }
  }
  init() {
    if (!this.enabled) return;
    try {
      if (!this.context) {
        this.context = new AudioContext();
        this.output = this.context.createGain();
        this.output.connect(this.context.destination);
      }
      if (this.context.state === 'suspended') void this.context.resume().catch(() => {});
    } catch {
      /* Audio may be unavailable */
    }
  }
  play(key: string) {
    const cue = this.cues[key];
    if (!cue || !this.enabled) return;
    this.init();
    if (!this.context || !this.output) return;
    const now = this.context.currentTime;
    if (Array.isArray(cue)) {
      for (const [hz, delay] of cue) this.voice(now + delay, 'triangle', 0.05, 0.22, [[hz, 0]]);
    } else this.voice(now, cue.wave, cue.volume, cue.duration, cue.notes);
  }
  private voice(start: number, wave: OscillatorType, volume: number, duration: number, notes: Note[]) {
    const ctx = this.context!;
    const source = ctx.createOscillator(),
      gain = ctx.createGain();
    source.type = wave;
    for (const [hz, delay, glide] of notes) {
      if (glide) source.frequency.exponentialRampToValueAtTime(hz, start + delay);
      else source.frequency.setValueAtTime(hz, start + delay);
    }
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    source.connect(gain).connect(this.output!);
    source.start(start);
    source.stop(start + duration + 0.01);
  }
  dispose() {
    void this.context?.close().catch(() => {});
    this.context = undefined;
    this.output = undefined;
  }
}
