/**
 * Lightweight UI sound engine built on the Web Audio API.
 *
 * - No audio files are downloaded; every effect is a short synthesised tone.
 * - Muted by default; preference persisted to localStorage.
 * - Respects browser autoplay rules — the AudioContext is created/resumed
 *   only after a user gesture, and never plays looping music.
 */

export type SoundName = 'boot' | 'hover' | 'tap' | 'open' | 'close' | 'sweep';

const STORAGE_KEY = 'rohitn.sound.enabled';

interface ToneStep {
  freq: number;
  type: OscillatorType;
  duration: number;
  gain: number;
  delay?: number;
  sweepTo?: number;
}

const RECIPES: Record<SoundName, ToneStep[]> = {
  boot: [
    { freq: 180, type: 'sine', duration: 0.5, gain: 0.05, sweepTo: 520 },
    { freq: 660, type: 'triangle', duration: 0.32, gain: 0.04, delay: 0.18 },
    { freq: 880, type: 'sine', duration: 0.28, gain: 0.03, delay: 0.34 },
  ],
  hover: [{ freq: 880, type: 'sine', duration: 0.07, gain: 0.022 }],
  tap: [{ freq: 540, type: 'triangle', duration: 0.09, gain: 0.05, sweepTo: 760 }],
  open: [
    { freq: 420, type: 'sine', duration: 0.22, gain: 0.04, sweepTo: 720 },
    { freq: 900, type: 'sine', duration: 0.16, gain: 0.025, delay: 0.08 },
  ],
  close: [{ freq: 620, type: 'sine', duration: 0.2, gain: 0.04, sweepTo: 300 }],
  sweep: [{ freq: 300, type: 'sawtooth', duration: 0.34, gain: 0.018, sweepTo: 1200 }],
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private enabled = false;
  private listeners = new Set<(enabled: boolean) => void>();

  constructor() {
    if (typeof window !== 'undefined') {
      this.enabled = window.localStorage.getItem(STORAGE_KEY) === 'true';
    }
  }

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return false;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.7;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return true;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  subscribe(fn: (enabled: boolean) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  setEnabled(value: boolean) {
    this.enabled = value;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    }
    if (value) {
      this.ensureContext();
      this.play('tap');
    }
    this.listeners.forEach((fn) => fn(value));
  }

  toggle() {
    this.setEnabled(!this.enabled);
  }

  play(name: SoundName) {
    if (!this.enabled) return;
    if (!this.ensureContext() || !this.ctx || !this.master) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    for (const step of RECIPES[name]) {
      const start = now + (step.delay ?? 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = step.type;
      osc.frequency.setValueAtTime(step.freq, start);
      if (step.sweepTo) {
        osc.frequency.exponentialRampToValueAtTime(step.sweepTo, start + step.duration);
      }
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(step.gain, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + step.duration);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(start);
      osc.stop(start + step.duration + 0.02);
    }
  }
}

export const soundEngine = new SoundEngine();
