"use client";

export type SoundMode = "sfx" | "ambient" | "off";

const SOUND_MODE_KEY = "subham-sound-mode";
const LEGACY_SOUND_KEY = "subham-sound";
const SOUND_EVENT = "subham-sound-change";

let ctx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

let ambientNodes: {
  master: GainNode;
  timer: number;
  activeOscs: Set<OscillatorNode>;
} | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function getNoiseBuffer(audio: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === audio.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(audio.sampleRate * 0.12);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

export function getSoundMode(): SoundMode {
  if (typeof window === "undefined") return "off";
  try {
    const mode = window.localStorage.getItem(SOUND_MODE_KEY);
    if (mode === "sfx" || mode === "ambient" || mode === "off") return mode;
    const legacy = window.localStorage.getItem(LEGACY_SOUND_KEY);
    if (legacy === "sfx" || legacy === "ambient") return legacy;
    return "off";
  } catch {
    return "off";
  }
}

export function isSoundEnabled(): boolean {
  return getSoundMode() !== "off";
}

export function isAmbientEnabled(): boolean {
  return getSoundMode() === "ambient";
}

export function setSoundMode(mode: SoundMode) {
  try {
    window.localStorage.setItem(SOUND_MODE_KEY, mode);
    window.localStorage.setItem(LEGACY_SOUND_KEY, mode === "off" ? "off" : "on");
  } catch {}
  if (mode === "ambient") {
    startAmbient();
  } else {
    stopAmbient();
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: mode }));
  }
}

export function setSoundEnabled(enabled: boolean) {
  setSoundMode(enabled ? "sfx" : "off");
}

export function subscribeSoundMode(cb: (mode: SoundMode) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = (e: Event) => {
    const detail = (e as CustomEvent<SoundMode>).detail;
    cb(detail ?? getSoundMode());
  };
  window.addEventListener(SOUND_EVENT, handler);
  return () => window.removeEventListener(SOUND_EVENT, handler);
}

/** Mechanical keycap thock: crisp filtered transient + warm damped body */
export function playKeycap(pitch = 310) {
  if (!isSoundEnabled()) return;
  const audio = getCtx();
  if (!audio) return;
  const now = audio.currentTime;

  // 1. Short crisp noise transient (keycap click)
  const noise = audio.createBufferSource();
  noise.buffer = getNoiseBuffer(audio);
  const bp = audio.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(2200, now);
  bp.Q.setValueAtTime(1.8, now);
  const nGain = audio.createGain();
  nGain.gain.setValueAtTime(0.05, now);
  nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.014);
  noise.connect(bp);
  bp.connect(nGain);
  nGain.connect(audio.destination);
  noise.start(now);
  noise.stop(now + 0.016);

  // 2. Warm ceramic/wooden body thock
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(pitch, now);
  osc.frequency.exponentialRampToValueAtTime(115, now + 0.036);
  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.045);
}

/** Backwards-compatible click helper mapped to sculpted tactile keycap */
export function playClick(freq = 340) {
  const pitch = freq > 900 ? 360 : freq;
  playKeycap(pitch);
}

/** Soft micro-detent tick for tabs, chips, and quiet navigation links */
export function playTick() {
  if (!isSoundEnabled()) return;
  const audio = getCtx();
  if (!audio) return;
  const now = audio.currentTime;

  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(1080, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.014);
  gain.gain.setValueAtTime(0.024, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.016);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.018);
}

/** Physical paper/card peel whoosh + soft landing detent for Card-Stack Decks */
export function playCardFlip(direction: 1 | -1 = 1) {
  if (!isSoundEnabled()) return;
  const audio = getCtx();
  if (!audio) return;
  const now = audio.currentTime;

  // Air-brush card slide
  const noise = audio.createBufferSource();
  noise.buffer = getNoiseBuffer(audio);
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(1.4, now);
  if (direction >= 0) {
    filter.frequency.setValueAtTime(680, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.072);
  } else {
    filter.frequency.setValueAtTime(2000, now);
    filter.frequency.exponentialRampToValueAtTime(640, now + 0.072);
  }
  const nGain = audio.createGain();
  nGain.gain.setValueAtTime(0.002, now);
  nGain.gain.linearRampToValueAtTime(0.042, now + 0.018);
  nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
  noise.connect(filter);
  filter.connect(nGain);
  nGain.connect(audio.destination);
  noise.start(now);
  noise.stop(now + 0.09);

  // Soft card settle tap
  const thud = audio.createOscillator();
  const tGain = audio.createGain();
  thud.type = "sine";
  thud.frequency.setValueAtTime(210, now + 0.02);
  thud.frequency.exponentialRampToValueAtTime(88, now + 0.055);
  tGain.gain.setValueAtTime(0.03, now + 0.02);
  tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
  thud.connect(tGain);
  tGain.connect(audio.destination);
  thud.start(now + 0.02);
  thud.stop(now + 0.065);
}

export function playFlip() {
  playCardFlip(1);
}

/** Tiny soft CRT companion chirp on pounce/pet — only plays when sound is unmuted */
export function playPurrHop() {
  if (!isSoundEnabled()) return;
  const audio = getCtx();
  if (!audio) return;
  const now = audio.currentTime;

  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(640, now);
  osc.frequency.exponentialRampToValueAtTime(920, now + 0.045);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.095);

  gain.gain.setValueAtTime(0.0008, now);
  gain.gain.linearRampToValueAtTime(0.022, now + 0.016);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.105);

  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.11);
}

/** Harmonic two-note confirmation chime (C5 -> G5) */
export function playConfirm() {
  if (!isSoundEnabled()) return;
  const audio = getCtx();
  if (!audio) return;
  const now = audio.currentTime;

  const notes = [523.25, 783.99];
  notes.forEach((freq, i) => {
    const start = now + i * 0.058;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.038, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.22);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + 0.24);
  });
}

/** Directional warm filter swell for light/dark theme wipe */
export function playWipe(toLight = false) {
  if (!isSoundEnabled()) return;
  const audio = getCtx();
  if (!audio) return;
  const now = audio.currentTime;

  const osc = audio.createOscillator();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();

  osc.type = "triangle";
  filter.type = "lowpass";
  if (toLight) {
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.16);
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.16);
  } else {
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.18);
    filter.frequency.setValueAtTime(2000, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.18);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.042, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

// Generative warm minimalist ambient pad (Cmaj9 -> Am9 -> Fmaj7 -> G6)
const AMBIENT_CHORDS = [
  [130.81, 196.0, 246.94, 293.66], // Cmaj9
  [110.0, 196.0, 246.94, 329.63],  // Am9
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 329.63]  // G6
];

export function startAmbient() {
  if (typeof window === "undefined" || ambientNodes) return;
  const audio = getCtx();
  if (!audio) return;

  const master = audio.createGain();
  master.gain.setValueAtTime(0.0001, audio.currentTime);
  master.gain.linearRampToValueAtTime(0.032, audio.currentTime + 1.4);

  const lpf = audio.createBiquadFilter();
  lpf.type = "lowpass";
  lpf.frequency.setValueAtTime(540, audio.currentTime);
  lpf.Q.setValueAtTime(0.7, audio.currentTime);

  lpf.connect(master);
  master.connect(audio.destination);

  let step = 0;
  const activeOscs = new Set<OscillatorNode>();

  function triggerChord() {
    if (!audio || !ambientNodes) return;
    if (document.hidden) return;
    const now = audio.currentTime;
    const chord = AMBIENT_CHORDS[step % AMBIENT_CHORDS.length];
    step += 1;

    chord.forEach((freq, idx) => {
      const osc = audio.createOscillator();
      const voiceGain = audio.createGain();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 3.5, now);

      voiceGain.gain.setValueAtTime(0.0001, now);
      voiceGain.gain.linearRampToValueAtTime(idx === 0 ? 0.34 : 0.2, now + 1.6);
      voiceGain.gain.linearRampToValueAtTime(0.0001, now + 5.2);

      osc.connect(voiceGain);
      voiceGain.connect(lpf);
      activeOscs.add(osc);
      osc.onended = () => activeOscs.delete(osc);
      osc.start(now);
      osc.stop(now + 5.3);
    });
  }

  ambientNodes = {
    master,
    timer: 0,
    activeOscs
  };
  triggerChord();
  ambientNodes.timer = window.setInterval(triggerChord, 4400);
}

export function stopAmbient() {
  if (!ambientNodes) return;
  const { master, timer, activeOscs } = ambientNodes;
  ambientNodes = null;
  window.clearInterval(timer);
  const audio = getCtx();
  if (audio) {
    const now = audio.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    window.setTimeout(() => {
      activeOscs.forEach(osc => {
        try { osc.stop(); } catch {}
      });
      activeOscs.clear();
      try { master.disconnect(); } catch {}
    }, 500);
  } else {
    activeOscs.forEach(osc => {
      try { osc.stop(); } catch {}
    });
    activeOscs.clear();
  }
}
