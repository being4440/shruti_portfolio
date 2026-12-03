interface ActiveVoice {
  oscillators: OscillatorNode[];
  voiceGain: GainNode;
  stopTimer: number;
}

/**
 * Lightweight, zero-dependency Web Audio synthesizer producing warm felt-piano
 * tones with click-free attack/release and clean active-voice disposal.
 */
export class PianoAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private activeVoices = new Map<string, ActiveVoice>();
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public async setEnabled(next: boolean): Promise<boolean> {
    this.enabled = next;
    if (!next) {
      this.stopAll();
      return false;
    }

    const context = this.ensureContext();
    if (!context) {
      this.enabled = false;
      return false;
    }

    if (context.state === 'suspended') {
      try {
        await context.resume();
      } catch {
        // Ignore resume rejection if not inside a direct gesture
      }
    }
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext?: typeof AudioContext})
          .webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.2;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.34;

      compressor.connect(masterGain);
      masterGain.connect(ctx.destination);

      this.ctx = ctx;
      this.compressor = compressor;
      this.masterGain = masterGain;
    }
    return this.ctx;
  }

  public noteOn(noteId: string, frequency: number): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.compressor) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    // Release any previous instance of the exact same note smoothly
    this.noteOff(noteId, 0.04);

    const now = ctx.currentTime;

    // Subtle low-pass filter simulates warm felt hammer strike softening over decay
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(3400, frequency * 7.5), now);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(680, frequency * 2.4),
      now + 0.55,
    );
    filter.Q.value = 0.7;

    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.linearRampToValueAtTime(0.32, now + 0.012);
    voiceGain.gain.exponentialRampToValueAtTime(0.14, now + 0.26);
    voiceGain.gain.exponentialRampToValueAtTime(0.035, now + 1.55);

    const oscFundamental = ctx.createOscillator();
    oscFundamental.type = 'triangle';
    oscFundamental.frequency.setValueAtTime(frequency, now);

    const oscHarmonic = ctx.createOscillator();
    oscHarmonic.type = 'sine';
    oscHarmonic.frequency.setValueAtTime(frequency * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.24, now);
    harmonicGain.gain.exponentialRampToValueAtTime(0.04, now + 0.45);

    oscFundamental.connect(filter);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(filter);

    filter.connect(voiceGain);
    voiceGain.connect(this.compressor);

    oscFundamental.start(now);
    oscHarmonic.start(now);

    // Safety auto-stop if a key stays logically latched for > 3.2s
    const stopTimer = window.setTimeout(() => {
      this.noteOff(noteId, 0.18);
    }, 3200);

    this.activeVoices.set(noteId, {
      oscillators: [oscFundamental, oscHarmonic],
      voiceGain,
      stopTimer,
    });
  }

  public noteOff(noteId: string, releaseSeconds = 0.24): void {
    const voice = this.activeVoices.get(noteId);
    if (!voice || !this.ctx) return;

    this.activeVoices.delete(noteId);
    window.clearTimeout(voice.stopTimer);

    const ctx = this.ctx;
    const now = ctx.currentTime;

    try {
      voice.voiceGain.gain.cancelScheduledValues(now);
      const current = Math.max(0.0001, voice.voiceGain.gain.value);
      voice.voiceGain.gain.setValueAtTime(current, now);
      voice.voiceGain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + releaseSeconds,
      );

      const stopAt = now + releaseSeconds + 0.03;
      for (const osc of voice.oscillators) {
        osc.stop(stopAt);
      }
    } catch {
      // Ignore already-stopped oscillator nodes
    }
  }

  public stopAll(): void {
    for (const noteId of Array.from(this.activeVoices.keys())) {
      this.noteOff(noteId, 0.04);
    }
    this.activeVoices.clear();
  }

  public dispose(): void {
    this.stopAll();
    if (this.masterGain) {
      this.masterGain.disconnect();
      this.masterGain = null;
    }
    if (this.compressor) {
      this.compressor.disconnect();
      this.compressor = null;
    }
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
