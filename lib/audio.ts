import { midiToFreq } from './notes';

// Karplus-Strong plucked-string synthesis. The algorithm is simple:
// fill a delay line of length sampleRate/freq with white noise (the "pluck"),
// then each output sample is the average of the last two samples in the
// delay line, scaled by a decay factor. The average acts as a one-zero
// lowpass that bleeds high frequencies out of the string over time,
// which is exactly what a real plucked string does.
//
// We pre-render the whole note into an AudioBuffer up front and play it
// back with a BufferSource. That's a few ms of work per note and avoids
// AudioWorklet complexity. For a fretboard tool that's plenty.

let sharedCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
const bufferCache = new Map<string, AudioBuffer>();

export function getContext(): AudioContext {
  if (typeof window === 'undefined') {
    throw new Error('Audio context only available in the browser');
  }
  if (!sharedCtx) {
    const W = window as typeof window & { webkitAudioContext?: typeof AudioContext };
    const Ctor = window.AudioContext || W.webkitAudioContext;
    sharedCtx = new Ctor();
    masterGain = sharedCtx.createGain();
    masterGain.gain.value = 0.8;
    masterGain.connect(sharedCtx.destination);
  }
  // iOS suspends the context until a user gesture
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

function buildPluck(ctx: AudioContext, midi: number, durationSec: number): AudioBuffer {
  const key = `${midi}:${durationSec}:${ctx.sampleRate}`;
  const cached = bufferCache.get(key);
  if (cached) return cached;

  const sr = ctx.sampleRate;
  const freq = midiToFreq(midi);
  const N = Math.max(2, Math.floor(sr / freq));
  const totalSamples = Math.floor(sr * durationSec);
  const buffer = ctx.createBuffer(1, totalSamples, sr);
  const out = buffer.getChannelData(0);

  // Seed the delay line. A short attack envelope on the noise reduces the
  // sharp click of pure white noise so it sounds more like a soft pluck.
  const attackSamples = Math.min(N, 12);
  for (let i = 0; i < N; i++) {
    const env = i < attackSamples ? i / attackSamples : 1;
    out[i] = (Math.random() * 2 - 1) * env;
  }

  // Decay slows down for lower notes so bass strings sustain longer.
  // 0.996 at 220Hz, ~0.9985 at 880Hz keeps the timbre balanced.
  const decay = 1 - (0.004 * (220 / freq));

  for (let i = N; i < totalSamples; i++) {
    out[i] = decay * 0.5 * (out[i - N] + out[i - N - 1]);
  }

  bufferCache.set(key, buffer);
  return buffer;
}

interface PlayOpts {
  gain?: number;
  duration?: number;
  when?: number; // absolute audio time
}

export function playNote(midi: number, opts: PlayOpts = {}): void {
  const ctx = getContext();
  if (!masterGain) return;
  const duration = opts.duration ?? 2.0;
  const buffer = buildPluck(ctx, midi, duration);

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const env = ctx.createGain();
  env.gain.value = opts.gain ?? 0.7;

  src.connect(env);
  env.connect(masterGain);

  const start = opts.when ?? ctx.currentTime;
  src.start(start);
  src.stop(start + duration);
}

export function playChord(midis: number[], opts: PlayOpts = {}): void {
  const ctx = getContext();
  const baseWhen = opts.when ?? ctx.currentTime;
  const strumMs = 12; // mild human strum
  midis.forEach((m, i) => {
    playNote(m, {
      ...opts,
      when: baseWhen + (i * strumMs) / 1000,
      gain: (opts.gain ?? 0.55) * (1 - i * 0.04),
    });
  });
}

export function playSequence(midis: number[], bpm = 120, opts: PlayOpts = {}): void {
  const ctx = getContext();
  const stepSec = 60 / bpm / 2; // eighth notes
  const start = opts.when ?? ctx.currentTime;
  midis.forEach((m, i) => {
    playNote(m, {
      ...opts,
      when: start + i * stepSec,
      duration: opts.duration ?? Math.max(0.6, stepSec * 4),
      gain: opts.gain ?? 0.6,
    });
  });
}
