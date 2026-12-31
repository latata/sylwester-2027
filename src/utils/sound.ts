// Retro 8-bit Web Audio API sound effects (zero external assets, instant playback)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  constructor() {
    try {
      const saved = localStorage.getItem('sylwester2027_muted');
      if (saved === 'true') this.muted = true;
    } catch {
      // ignore
    }
  }

  private getCtx(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  isMuted(): boolean {
    return this.muted;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem('sylwester2027_muted', String(this.muted));
    } catch {
      // ignore
    }
    if (!this.muted) {
      this.tap();
    }
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    volume: number = 0.08,
    delay: number = 0
  ) {
    const ctx = this.getCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = ctx.currentTime + delay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  tap() {
    this.playTone(520, 0.055, 'square', 0.05);
  }

  tick() {
    this.playTone(680, 0.04, 'triangle', 0.06);
  }

  urgentTick() {
    this.playTone(980, 0.06, 'square', 0.08);
  }

  success() {
    this.playTone(523.25, 0.08, 'square', 0.07, 0);
    this.playTone(659.25, 0.08, 'square', 0.07, 0.07);
    this.playTone(783.99, 0.14, 'square', 0.08, 0.14);
  }

  skip() {
    this.playTone(392, 0.07, 'triangle', 0.07, 0);
    this.playTone(330, 0.09, 'triangle', 0.06, 0.06);
  }

  buzzer() {
    this.playTone(165, 0.18, 'sawtooth', 0.1, 0);
    this.playTone(130, 0.28, 'sawtooth', 0.1, 0.14);
  }

  timeUp() {
    this.playTone(440, 0.12, 'sawtooth', 0.1, 0);
    this.playTone(349, 0.12, 'sawtooth', 0.1, 0.14);
    this.playTone(261, 0.35, 'sawtooth', 0.11, 0.28);
  }

  reveal() {
    this.playTone(330, 0.07, 'sine', 0.08, 0);
    this.playTone(440, 0.07, 'sine', 0.08, 0.06);
    this.playTone(660, 0.16, 'triangle', 0.09, 0.12);
  }

  fanfare() {
    const notes = [
      { f: 523.25, d: 0.1, t: 0 },
      { f: 659.25, d: 0.1, t: 0.1 },
      { f: 783.99, d: 0.1, t: 0.2 },
      { f: 1046.5, d: 0.3, t: 0.32 },
    ];
    notes.forEach((n) => this.playTone(n.f, n.d, 'square', 0.08, n.t));
  }

  // 8-bit "Sto lat, sto lat, niech żyje, żyje nam!" for Kuba's birthday!
  birthdayStoLat() {
    const notes = [
      // Sto lat!
      { f: 392.0, d: 0.22, t: 0.0 },   // G4
      { f: 329.63, d: 0.35, t: 0.24 }, // E4
      // Sto lat!
      { f: 392.0, d: 0.22, t: 0.65 },  // G4
      { f: 329.63, d: 0.35, t: 0.89 }, // E4
      // Niech ży-je, ży-je nam!
      { f: 392.0, d: 0.16, t: 1.3 },   // G4
      { f: 440.0, d: 0.16, t: 1.48 },  // A4
      { f: 392.0, d: 0.16, t: 1.66 },  // G4
      { f: 349.23, d: 0.16, t: 1.84 }, // F4
      { f: 329.63, d: 0.16, t: 2.02 }, // E4
      { f: 349.23, d: 0.45, t: 2.2 },  // F4
    ];
    notes.forEach((n) => this.playTone(n.f, n.d, 'square', 0.075, n.t));
  }
}

export const sound = new SoundEngine();
