// audio.js — tiny WebAudio synth: no audio files, everything is oscillators.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sound = {
  get muted() { return muted; },
  toggleMute() {
    muted = !muted;
    if (!muted) tone(660, 0, 0.12, 'triangle', 0.1);
    return muted;
  },
  unlock() { ensure(); },
  found(streak = 0) {
    const base = 620 + Math.min(streak, 8) * 45;
    tone(base, 0, 0.16, 'triangle', 0.18);
    tone(base * 1.5, 0.07, 0.22, 'triangle', 0.16);
  },
  wrong() {
    tone(170, 0, 0.22, 'sawtooth', 0.07);
    tone(128, 0.05, 0.26, 'sawtooth', 0.06);
  },
  hint() {
    tone(980, 0, 0.14, 'sine', 0.12);
    tone(1318, 0.1, 0.2, 'sine', 0.1);
  },
  tick() { tone(1150, 0, 0.05, 'square', 0.035); },
  levelClear() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.16));
  },
  champion() {
    [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.17));
  },
  gameOver() {
    [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.36, 'triangle', 0.14));
  },
};
