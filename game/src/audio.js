// The Lantern Keeper's Last Night — sound: tiny WebAudio blips made in code,
// no audio files, no network. One clear job: play a short cue for each action.

let audioCtx = null;

function context() {
  if (audioCtx === null) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') void audioCtx.resume();
  return audioCtx;
}

function blip(frequency, durationMs, type, gainValue) {
  const ctx = context();
  if (ctx === null) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(gainValue, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + durationMs / 1000);
}

export function playClick() {
  blip(660, 70, 'sine', 0.08);
}

export function playPickup() {
  blip(520, 90, 'triangle', 0.1);
  setTimeout(() => blip(780, 110, 'triangle', 0.1), 90);
}

export function playPour() {
  blip(300, 220, 'sawtooth', 0.05);
  setTimeout(() => blip(420, 200, 'sine', 0.08), 180);
}

export function playUnlock() {
  blip(220, 120, 'square', 0.06);
  setTimeout(() => blip(330, 120, 'square', 0.06), 130);
  setTimeout(() => blip(440, 180, 'square', 0.06), 260);
}

export function playSquawk() {
  blip(900, 90, 'sawtooth', 0.07);
  setTimeout(() => blip(700, 90, 'sawtooth', 0.07), 110);
}

export function playWin() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((note, i) => setTimeout(() => blip(note, 320, 'triangle', 0.12), i * 150));
}
