// Synthétiseur sonore Web Audio API léger et sans dépendance externe

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function playRevealChime(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5];

  notes.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + index * 0.055);

    gain.gain.setValueAtTime(0.0001, now + index * 0.055);
    gain.gain.exponentialRampToValueAtTime(0.042, now + index * 0.055 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.055 + 0.75);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + index * 0.055);
    osc.stop(now + index * 0.055 + 0.8);
  });
}

export function playPortalWarp(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(140, now);
  osc.frequency.exponentialRampToValueAtTime(680, now + 0.65);
  osc.frequency.exponentialRampToValueAtTime(320, now + 1.1);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1100, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 1.2);
}

export function playGrandDoorsOpen(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Résonance grave de grandes portes + accord lumineux majeur
  const chord = [130.81, 196.0, 261.63, 329.63, 392.0, 523.25];
  chord.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx < 2 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now + idx * 0.06);

    gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
    gain.gain.exponentialRampToValueAtTime(
      idx < 2 ? 0.055 : 0.032,
      now + idx * 0.06 + 0.18
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 1.9);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + idx * 0.06);
    osc.stop(now + idx * 0.06 + 2.0);
  });
}

export function playVisionChord(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const chord = [261.63, 329.63, 392.0, 493.88, 587.33];

  chord.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + idx * 0.07);

    gain.gain.setValueAtTime(0.0001, now + idx * 0.07);
    gain.gain.exponentialRampToValueAtTime(0.032, now + idx * 0.07 + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 1.8);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + idx * 0.07);
    osc.stop(now + idx * 0.07 + 1.9);
  });
}
