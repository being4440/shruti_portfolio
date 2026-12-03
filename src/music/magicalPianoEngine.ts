import {
  CompositionNote,
  MAGIC_PERFORMANCES,
} from './magicalComposition';

interface ScheduledVoice {
  oscillators: OscillatorNode[];
  voiceGain: GainNode;
  endTime: number;
}

export interface TimelineSnapshot {
  isPlaying: boolean;
  isMuted: boolean;
  isCompleted: boolean;
  currentTime: number;
  duration: number;
  activeNotes: Map<string, number>;
  lastNoteTime: number;
  energy: number;
}

/**
 * Generates a soft, exponential hall impulse response buffer for lightweight
 * Web Audio ConvolverNode reverb without external audio files.
 */
function createWarmReverbImpulse(ctx: AudioContext): AudioBuffer {
  const seconds = 2.1;
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      // Exponential tail + early reflection shimmer + gentle high-frequency damping
      const env = Math.pow(1 - t, 2.8) * (i < sampleRate * 0.04 ? 0.55 : 1);
      const white = Math.random() * 2 - 1;
      lp = lp * 0.72 + white * 0.28;
      channelData[i] = lp * env;
    }
  }
  return impulse;
}

/**
 * Managed single-AudioContext polyphonic piano performance scheduler.
 * Keeps the musical timeline decoupled from Mute/Unmute so muting silences
 * audio instantaneously without halting visual choreography or time progress.
 */
export class MagicalPianoEngine {
  private ctx: AudioContext | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;

  private notes: CompositionNote[] = MAGIC_PERFORMANCES[0].notes;
  private duration: number = MAGIC_PERFORMANCES[0].duration;

  private activeVoices = new Set<ScheduledVoice>();
  private nextNoteIndex = 0;
  private lookaheadTimer = 0;
  private rafId = 0;

  private isPlaying = false;
  private isMuted = false;
  private isCompleted = false;
  private timelineTime = 0;
  private lastWallMs = 0;

  // Timeline tracks AudioContext anchor only for accurate lookahead offset calculation
  private audioOffsetBase = 0;

  private onFrameCallback: ((snap: TimelineSnapshot) => void) | null = null;
  private onStateChangeCallback: ((snap: TimelineSnapshot) => void) | null =
    null;

  public setPiece(piece: {notes: CompositionNote[]; duration: number}): void {
    this.isPlaying = false;
    this.isCompleted = false;
    this.clearTimers();
    this.stopScheduledVoices(0.025);
    this.notes = piece.notes;
    this.duration = piece.duration;
    this.timelineTime = 0;
    this.nextNoteIndex = 0;

    const snap = this.getSnapshot();
    this.onStateChangeCallback?.(snap);
    this.onFrameCallback?.(snap);
  }

  public subscribe(
    onFrame: (snap: TimelineSnapshot) => void,
    onStateChange: (snap: TimelineSnapshot) => void,
  ): void {
    this.onFrameCallback = onFrame;
    this.onStateChangeCallback = onStateChange;
  }

  public getSnapshot(): TimelineSnapshot {
    const activeNotes = new Map<string, number>();
    let energy = 0;
    let lastNoteTime = -1;

    for (const n of this.notes) {
      if (n.time <= this.timelineTime && n.time + Math.min(n.duration, 1.35) >= this.timelineTime) {
        const localProgress =
          (this.timelineTime - n.time) / Math.min(n.duration, 1.35);
        const strength = n.velocity * Math.max(0.12, 1 - localProgress * 0.85);
        const prev = activeNotes.get(n.note) ?? 0;
        activeNotes.set(n.note, Math.max(prev, strength));
        energy += strength;
        if (n.time > lastNoteTime) lastNoteTime = n.time;
      }
    }

    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      isCompleted: this.isCompleted,
      currentTime: this.timelineTime,
      duration: this.duration,
      activeNotes,
      lastNoteTime,
      energy: Math.min(1, energy * 0.55),
    };
  }

  private ensureAudioContext(): AudioContext | null {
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
      compressor.ratio.value = 3.5;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.25;

      const dryGain = ctx.createGain();
      dryGain.gain.value = 0.86;

      const convolver = ctx.createConvolver();
      convolver.buffer = createWarmReverbImpulse(ctx);

      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.28;

      const masterGain = ctx.createGain();
      masterGain.gain.value = this.isMuted ? 0 : 0.72;

      dryGain.connect(compressor);
      convolver.connect(wetGain);
      wetGain.connect(compressor);
      compressor.connect(masterGain);
      masterGain.connect(ctx.destination);

      this.ctx = ctx;
      this.dryGain = dryGain;
      this.convolver = convolver;
      this.wetGain = wetGain;
      this.compressor = compressor;
      this.masterGain = masterGain;
    }
    return this.ctx;
  }

  private updateMasterMuteRamp(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const target = this.isMuted ? 0 : 0.72;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(target, now, 0.018);
  }

  public setMuted(muted: boolean): void {
    if (this.isMuted === muted) return;
    this.isMuted = muted;
    this.updateMasterMuteRamp();
    const snap = this.getSnapshot();
    this.onStateChangeCallback?.(snap);
    this.onFrameCallback?.(snap);
  }

  public async play(): Promise<void> {
    if (this.isPlaying) return;

    if (this.isCompleted || this.timelineTime >= this.duration) {
      this.timelineTime = 0;
      this.nextNoteIndex = 0;
      this.isCompleted = false;
    }

    const ctx = this.ensureAudioContext();
    if (ctx && ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Continue timeline cleanly if audio context is blocked
      }
    }
    this.updateMasterMuteRamp();

    // Sync note cursor cleanly to current timelineTime (zero duplicate notes)
    this.nextNoteIndex = this.findNextIndexAtOrAfter(this.timelineTime);
    this.isPlaying = true;
    this.isCompleted = false;
    this.lastWallMs = performance.now();
    if (ctx) {
      this.audioOffsetBase = ctx.currentTime - this.timelineTime;
    }

    this.scheduleAhead();
    this.lookaheadTimer = window.setInterval(() => this.scheduleAhead(), 25);
    this.startFrameLoop();

    const snap = this.getSnapshot();
    this.onStateChangeCallback?.(snap);
    this.onFrameCallback?.(snap);
  }

  public pause(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    this.clearTimers();
    this.stopScheduledVoices(0.06);

    const snap = this.getSnapshot();
    this.onStateChangeCallback?.(snap);
    this.onFrameCallback?.(snap);
  }

  public stopAndReset(): void {
    this.isPlaying = false;
    this.isCompleted = false;
    this.clearTimers();
    this.stopScheduledVoices(0.025);
    this.timelineTime = 0;
    this.nextNoteIndex = 0;

    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend().catch(() => {});
    }

    const snap = this.getSnapshot();
    this.onStateChangeCallback?.(snap);
    this.onFrameCallback?.(snap);
  }

  public async replay(): Promise<void> {
    this.isPlaying = false;
    this.clearTimers();
    this.stopScheduledVoices(0.03);
    this.timelineTime = 0;
    this.nextNoteIndex = 0;
    this.isCompleted = false;
    await this.play();
  }

  public seek(targetTime: number): void {
    const clamped = Math.max(0, Math.min(this.duration, targetTime));
    const wasPlaying = this.isPlaying;

    this.clearTimers();
    this.stopScheduledVoices(0.05);

    this.timelineTime = clamped;
    this.isCompleted = clamped >= this.duration;
    this.nextNoteIndex = this.findNextIndexAtOrAfter(clamped);

    if (wasPlaying && !this.isCompleted) {
      this.lastWallMs = performance.now();
      if (this.ctx) {
        this.audioOffsetBase = this.ctx.currentTime - this.timelineTime;
      }
      this.scheduleAhead();
      this.lookaheadTimer = window.setInterval(() => this.scheduleAhead(), 25);
      this.startFrameLoop();
    } else if (this.isCompleted) {
      this.isPlaying = false;
    }

    const snap = this.getSnapshot();
    this.onStateChangeCallback?.(snap);
    this.onFrameCallback?.(snap);
  }

  private findNextIndexAtOrAfter(timeSec: number): number {
    // At t=0 include initial notes; when resuming mid-piece strictly skip past already-passed notes
    const threshold = timeSec <= 0.001 ? -0.001 : timeSec;
    for (let i = 0; i < this.notes.length; i++) {
      if (this.notes[i].time >= threshold) {
        return i;
      }
    }
    return this.notes.length;
  }

  private scheduleAhead(): void {
    if (!this.isPlaying || !this.ctx) return;

    const horizonSec = 0.16;
    const nowCtx = this.ctx.currentTime;
    const currentMusicalPos = this.timelineTime;

    // Keep audioOffsetBase calibrated in case of minor RAF drift
    this.audioOffsetBase = nowCtx - currentMusicalPos;

    while (this.nextNoteIndex < this.notes.length) {
      const note = this.notes[this.nextNoteIndex];
      if (note.time > currentMusicalPos + horizonSec) break;

      const scheduleAt = Math.max(
        nowCtx + 0.005,
        this.audioOffsetBase + note.time,
      );
      this.schedulePianoVoice(note, scheduleAt);
      this.nextNoteIndex += 1;
    }
  }

  private schedulePianoVoice(note: CompositionNote, startAt: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.dryGain || !this.convolver) return;

    const freq = note.frequency;
    const peakGain = 0.24 * note.velocity;
    const dur = note.duration;

    // Velocity-sensitive warm lowpass filter (brighter on strong melody, velvety on left hand)
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const brightCap =
      note.hand === 'right' ? 3200 + note.velocity * 1800 : 1900 + note.velocity * 900;
    filter.frequency.setValueAtTime(Math.min(5400, brightCap), startAt);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(420, freq * 2.1),
      startAt + Math.min(dur, 1.4),
    );
    filter.Q.value = 0.65;

    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0.0001, startAt);
    voiceGain.gain.linearRampToValueAtTime(peakGain, startAt + 0.014);
    voiceGain.gain.exponentialRampToValueAtTime(
      peakGain * 0.42,
      startAt + Math.min(0.45, dur * 0.35),
    );
    voiceGain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur + 0.28);

    // 1. Fundamental triangle string body
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startAt);

    // 2. Warm 2nd harmonic sine overtone
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startAt);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.28 * note.velocity, startAt);
    g2.gain.exponentialRampToValueAtTime(0.02, startAt + Math.min(0.9, dur * 0.65));

    // 3. Soft 3rd harmonic strike bloom
    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, startAt);
    const g3 = ctx.createGain();
    g3.gain.setValueAtTime(0.09 * note.velocity, startAt);
    g3.gain.exponentialRampToValueAtTime(0.001, startAt + 0.28);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    osc3.connect(g3);
    g3.connect(filter);

    filter.connect(voiceGain);
    voiceGain.connect(this.dryGain);
    voiceGain.connect(this.convolver);

    const stopAt = startAt + dur + 0.34;
    osc1.start(startAt);
    osc2.start(startAt);
    osc3.start(startAt);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);

    const voice: ScheduledVoice = {
      oscillators: [osc1, osc2, osc3],
      voiceGain,
      endTime: stopAt,
    };
    this.activeVoices.add(voice);

    osc1.onended = () => {
      this.activeVoices.delete(voice);
      try {
        filter.disconnect();
        voiceGain.disconnect();
        g2.disconnect();
        g3.disconnect();
      } catch {
        // Ignore already disconnected nodes
      }
    };
  }

  private stopScheduledVoices(fadeSeconds: number): void {
    const ctx = this.ctx;
    if (!ctx) {
      this.activeVoices.clear();
      return;
    }

    const now = ctx.currentTime;
    for (const voice of Array.from(this.activeVoices)) {
      try {
        voice.voiceGain.gain.cancelScheduledValues(now);
        const cur = Math.max(0.0001, voice.voiceGain.gain.value);
        voice.voiceGain.gain.setValueAtTime(cur, now);
        voice.voiceGain.gain.exponentialRampToValueAtTime(
          0.0001,
          now + fadeSeconds,
        );
        const stopAt = now + fadeSeconds + 0.03;
        for (const osc of voice.oscillators) {
          osc.stop(stopAt);
        }
      } catch {
        // Ignore stopped oscillators
      }
      this.activeVoices.delete(voice);
    }
  }

  private startFrameLoop(): void {
    if (this.rafId) return;

    const tick = () => {
      this.rafId = 0;
      if (!this.isPlaying) return;

      const nowMs = performance.now();
      const dt = Math.min(0.1, Math.max(0, (nowMs - this.lastWallMs) / 1000));
      this.lastWallMs = nowMs;

      this.timelineTime = Math.min(this.duration, this.timelineTime + dt);

      if (this.timelineTime >= this.duration) {
        this.isPlaying = false;
        this.isCompleted = true;
        this.clearTimers();
        const snap = this.getSnapshot();
        this.onFrameCallback?.(snap);
        this.onStateChangeCallback?.(snap);
        return;
      }

      this.onFrameCallback?.(this.getSnapshot());
      this.rafId = window.requestAnimationFrame(tick);
    };

    this.rafId = window.requestAnimationFrame(tick);
  }

  private clearTimers(): void {
    if (this.lookaheadTimer) {
      window.clearInterval(this.lookaheadTimer);
      this.lookaheadTimer = 0;
    }
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  public dispose(): void {
    this.isPlaying = false;
    this.clearTimers();
    this.stopScheduledVoices(0.02);

    try {
      this.dryGain?.disconnect();
      this.convolver?.disconnect();
      this.wetGain?.disconnect();
      this.compressor?.disconnect();
      this.masterGain?.disconnect();
    } catch {
      // Ignore cleanup errors
    }

    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.onFrameCallback = null;
    this.onStateChangeCallback = null;
  }
}
