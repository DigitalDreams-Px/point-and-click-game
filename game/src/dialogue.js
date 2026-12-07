// The Lantern Keeper's Last Night — dialogue: the box under the scene, and the
// lines Captain Beak remembers. One clear job: show a line, hide it again.

const DIALOGUE_HOLD_MS = 5200;

let hideTimer = null;

export function showDialogue(state, speaker, text) {
  state.dialogue = { speaker, text };
  const box = document.getElementById('dialogue');
  const speakerEl = document.getElementById('speaker');
  const lineEl = document.getElementById('line');
  speakerEl.textContent = speaker;
  lineEl.textContent = text;
  box.classList.remove('hidden');
  if (hideTimer !== null) clearTimeout(hideTimer);
  hideTimer = setTimeout(() => hideDialogue(state), DIALOGUE_HOLD_MS);
}

export function hideDialogue(state) {
  state.dialogue = null;
  document.getElementById('dialogue').classList.add('hidden');
  if (hideTimer !== null) {
    clearTimeout(hideTimer);
    hideTimer = null;
  }
}

// The gull's line depends on what Mira has already done: he remembers.
export function gullLine(state, lines) {
  if (state.won || state.doorOpen) return lines.gullAfterWin;
  if (state.lanternLit) return lines.gullAfterOil;
  return lines.gullFirst;
}
