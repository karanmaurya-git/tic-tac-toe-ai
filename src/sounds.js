// sounds.js — tiny synthesized chimes using the Web Audio API.
// No external audio files needed; everything is generated on the fly.

let audioCtx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function getContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  return audioCtx;
}

function playTone(freq, startTime, duration, ctx, gainPeak = 0.15) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;

  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration);
}

export function playWinChime() {
  if (muted) return;
  const ctx = getContext();
  const now = ctx.currentTime;
  // A bright ascending little arpeggio
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    playTone(freq, now + i * 0.09, 0.35, ctx, 0.13);
  });
}

export function playLoseChime() {
  if (muted) return;
  const ctx = getContext();
  const now = ctx.currentTime;
  // A descending, gentle "aww" — not harsh
  [392, 329.63, 261.63].forEach((freq, i) => {
    playTone(freq, now + i * 0.11, 0.4, ctx, 0.1);
  });
}

export function playDrawChime() {
  if (muted) return;
  const ctx = getContext();
  const now = ctx.currentTime;
  // Two neutral notes, same pitch feel as a shrug
  [440, 440].forEach((freq, i) => {
    playTone(freq, now + i * 0.14, 0.3, ctx, 0.09);
  });
}
