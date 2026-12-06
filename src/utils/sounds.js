let audioCtx = null;

const getCtx = () => {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
};

const tone = (ctx, freq, start, dur, type = "sine", vol = 0.15, endFreq) => {
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
};

const SOUNDS = {
  select:  (c) => tone(c, 520, 0, 0.08, "triangle", 0.12),
  nav:     (c) => tone(c, 380, 0, 0.06, "sine", 0.1),
  flag:    (c) => { tone(c, 620, 0, 0.07, "square", 0.05); tone(c, 820, 0.07, 0.09, "square", 0.05); },
  correct: (c) => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(c, f, i * 0.09, 0.22, "triangle", 0.18)),
  wrong:   (c) => { tone(c, 220, 0, 0.25, "sawtooth", 0.1, 140); tone(c, 165, 0.14, 0.32, "sawtooth", 0.09, 100); },
  finish:  (c) => [523.25, 659.25, 783.99, 659.25, 783.99, 1046.5].forEach((f, i) => tone(c, f, i * 0.11, 0.28, "triangle", 0.18)),
};

export const playSound = (name, enabled = true) => {
  if (!enabled) return;
  const ctx = getCtx();
  if (ctx && SOUNDS[name]) SOUNDS[name](ctx);
};
