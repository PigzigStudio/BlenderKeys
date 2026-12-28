export const SFX_PROFILES = [
  { id: "thock", label: "Thock", note: "นุ่มลึก แบบ mechanical" },
  { id: "click", label: "Click", note: "คมชัด แบบ blue switch" },
  { id: "soft", label: "Soft", note: "เบา สบายหู" },
  { id: "off", label: "Silent", note: "ปิดเสียง" },
];

export function createSfxEngine(initialProfile = "thock") {
  let ctx = null;
  let profile = SFX_PROFILES.some((p) => p.id === initialProfile) ? initialProfile : "thock";

  function ensureContext() {
    if (typeof window === "undefined") return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function noiseBurst(audio, duration, freq, q, gainPeak) {
    const sampleCount = Math.max(1, Math.floor(audio.sampleRate * duration));
    const buffer = audio.createBuffer(1, sampleCount, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.25));
    }
    const src = audio.createBufferSource();
    src.buffer = buffer;

    const filter = audio.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq;
    filter.Q.value = q;

    const gain = audio.createGain();
    const now = audio.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);
    src.start(now);
    src.stop(now + duration + 0.01);
  }

  function tone(audio, type, startFreq, endFreq, duration, gainPeak) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  return {
    getProfile() {
      return profile;
    },
    setProfile(next) {
      if (SFX_PROFILES.some((p) => p.id === next)) {
        profile = next;
      }
      return profile;
    },
    playKeyDown(intensity = 1) {
      if (profile === "off") return;
      const audio = ensureContext();
      if (!audio) return;
      const v = Math.min(1.2, Math.max(0.4, intensity));
      const jitter = 0.94 + Math.random() * 0.12;
      if (profile === "thock") {
        tone(audio, "triangle", 185 * jitter, 68 * jitter, 0.065, 0.16 * v);
        noiseBurst(audio, 0.04, 1450 * jitter, 1.3, 0.09 * v);
      } else if (profile === "click") {
        tone(audio, "square", 520 * jitter, 140 * jitter, 0.032, 0.06 * v);
        noiseBurst(audio, 0.025, 3600 * jitter, 2.4, 0.14 * v);
      } else {
        tone(audio, "sine", 150 * jitter, 90 * jitter, 0.045, 0.07 * v);
        noiseBurst(audio, 0.028, 950 * jitter, 0.9, 0.04 * v);
      }
    },
    playKeyUp() {
      if (profile === "off") return;
      const audio = ensureContext();
      if (!audio) return;
      const jitter = 0.95 + Math.random() * 0.1;
      if (profile === "thock") {
        noiseBurst(audio, 0.022, 1900 * jitter, 1.6, 0.04);
      } else if (profile === "click") {
        noiseBurst(audio, 0.018, 4200 * jitter, 2.2, 0.06);
      } else {
        noiseBurst(audio, 0.016, 1100 * jitter, 1.0, 0.02);
      }
    },
    playConflict() {
      if (profile === "off") return;
      const audio = ensureContext();
      if (!audio) return;
      tone(audio, "sawtooth", 220, 165, 0.12, 0.07);
      setTimeout(() => tone(audio, "sawtooth", 196, 140, 0.14, 0.06), 90);
    },
    playConfirm() {
      if (profile === "off") return;
      const audio = ensureContext();
      if (!audio) return;
      tone(audio, "sine", 520, 660, 0.08, 0.08);
      setTimeout(() => tone(audio, "sine", 660, 880, 0.11, 0.08), 65);
    },
    playSuccess(streak = 1) {
      if (profile === "off") return;
      const audio = ensureContext();
      if (!audio) return;
      const semitones = Math.min(10, Math.max(0, streak - 1));
      const mult = Math.pow(2, semitones / 12);
      tone(audio, "triangle", 523 * mult, 523 * mult, 0.09, 0.09);
      setTimeout(() => tone(audio, "triangle", 659 * mult, 659 * mult, 0.11, 0.09), 65);
      setTimeout(() => tone(audio, "sine", 784 * mult, 820 * mult, 0.16, 0.1), 130);
    },
    playWrong() {
      if (profile === "off") return;
      const audio = ensureContext();
      if (!audio) return;
      tone(audio, "sawtooth", 175, 130, 0.12, 0.065);
      setTimeout(() => tone(audio, "sawtooth", 140, 105, 0.14, 0.055), 85);
    },
    playCopy() {
      if (profile === "off") return;
      const audio = ensureContext();
      if (!audio) return;
      tone(audio, "triangle", 640, 920, 0.06, 0.07);
    },
  };
}
