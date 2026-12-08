/**
 * Hybrid Audio Controller:
 * 1) Attempts to play `/music.mp3` (or configured URL) if present in `public/`.
 * 2) Automatically falls back to a warm, romantic acoustic-guitar & soft-lead
 *    Web Audio API arrangement inspired by South Asian acoustic wedding ballads.
 */
export class WeddingAudioPlayer {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private isPlayingState = false;
  private stepIndex = 0;

  // Romantic acoustic progression (G -> Em -> C -> D) with warm lead notes
  private readonly chords: Array<{ bass: number; arp: number[]; lead: number }> = [
    { bass: 98.0, arp: [196.0, 246.94, 293.66, 392.0], lead: 392.0 },   // G
    { bass: 98.0, arp: [196.0, 246.94, 293.66, 392.0], lead: 440.0 },   // G
    { bass: 82.41, arp: [164.81, 196.0, 246.94, 329.63], lead: 493.88 }, // Em
    { bass: 82.41, arp: [164.81, 196.0, 246.94, 329.63], lead: 440.0 },  // Em
    { bass: 130.81, arp: [261.63, 329.63, 392.0, 523.25], lead: 392.0 }, // C
    { bass: 130.81, arp: [261.63, 329.63, 392.0, 523.25], lead: 329.63 },// C
    { bass: 146.83, arp: [293.66, 369.99, 440.0, 587.33], lead: 369.99 },// D
    { bass: 146.83, arp: [293.66, 369.99, 440.0, 587.33], lead: 293.66 },// D
  ];

  public get isPlaying(): boolean {
    return this.isPlayingState;
  }

  public async start(audioUrl: string): Promise<void> {
    if (this.isPlayingState) return;
    this.isPlayingState = true;

    const hasExternalFile = await this.checkAudioFileExists(audioUrl);
    if (!this.isPlayingState) return;

    if (hasExternalFile) {
      try {
        const audio = new Audio(audioUrl);
        audio.loop = true;
        audio.volume = 0.6;
        await audio.play();
        this.audioEl = audio;
        return;
      } catch {
        // Fall through to built-in acoustic arrangement
      }
    }

    this.startAcousticArrangement();
  }

  public stop(): void {
    this.isPlayingState = false;

    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }

    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }

    if (this.masterGain && this.audioCtx) {
      try {
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + 0.18);
      } catch {
        // ignore
      }
    }

    if (this.audioCtx) {
      const ctx = this.audioCtx;
      this.audioCtx = null;
      this.masterGain = null;
      window.setTimeout(() => {
        ctx.close().catch(() => {});
      }, 200);
    }
  }

  private async checkAudioFileExists(audioUrl: string): Promise<boolean> {
    if (!audioUrl) return false;
    try {
      const response = await fetch(audioUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      return response.ok && contentType.startsWith('audio/');
    } catch {
      return false;
    }
  }

  private startAcousticArrangement(): void {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    this.audioCtx = ctx;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + 0.4);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(2100, ctx.currentTime);

    const delay = ctx.createDelay();
    delay.delayTime.setValueAtTime(0.32, ctx.currentTime);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.24, ctx.currentTime);
    delay.connect(feedback);
    feedback.connect(delay);

    lowpass.connect(master);
    lowpass.connect(delay);
    delay.connect(master);
    master.connect(ctx.destination);
    this.masterGain = master;

    this.stepIndex = 0;
    this.triggerBeat(ctx, lowpass);

    this.loopTimer = window.setInterval(() => {
      if (!this.isPlayingState || !this.audioCtx) return;
      this.triggerBeat(ctx, lowpass);
    }, 340);
  }

  private triggerBeat(ctx: AudioContext, destination: AudioNode): void {
    const barStep = this.stepIndex % 4;
    const chord = this.chords[Math.floor(this.stepIndex / 4) % this.chords.length];
    this.stepIndex += 1;

    const now = ctx.currentTime;

    // Warm acoustic bass note on beat 0
    if (barStep === 0) {
      this.pluckString(ctx, destination, chord.bass, now, 1.4, 0.22);
      this.pluckString(ctx, destination, chord.lead, now + 0.04, 1.2, 0.14);
    }

    // Gentle acoustic guitar fingerpicking arpeggio
    const arpFreq = chord.arp[barStep];
    this.pluckString(ctx, destination, arpFreq, now, 0.85, 0.14);
  }

  private pluckString(
    ctx: AudioContext,
    destination: AudioNode,
    freq: number,
    startTime: number,
    duration: number,
    volume: number
  ): void {
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 4.5, startTime);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.4, startTime + duration);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    overtone.connect(filter);
    filter.connect(env);
    env.connect(destination);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.05);
    overtone.stop(startTime + duration + 0.05);
  }
}
