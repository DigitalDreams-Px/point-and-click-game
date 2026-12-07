// The Lantern Keeper's Last Night — the game itself: the loop, the walk-and-use
// flow, the two-beat puzzle (oil the lantern, then unlock the door), the win,
// and the screenshot presets (?shot=start|play|end) the maker used for shots.
// One clear job: wire the modules together and run the game.

import { CANVAS_WIDTH, CANVAS_HEIGHT, GROUND_Y, WALK_SPEED, HOTSPOTS, MIRA_WIN_X, DIALOGUE, WIN_TEXT } from './config.js';
import { createInitialState, resetState } from './state.js';
import { drawScene } from './scene.js';
import { showDialogue, hideDialogue, gullLine } from './dialogue.js';
import { playClick, playPickup, playPour, playUnlock, playSquawk, playWin } from './audio.js';
import { installInput } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const state = createInitialState();

let lastTime = performance.now();
let focusedHotspotIndex = 0;

function selectedItemId() {
  for (const [id, item] of Object.entries(state.inventory)) {
    if (item.selected) return id;
  }
  return null;
}

function selectItem(id) {
  const item = state.inventory[id];
  if (!item || item.used) return;
  const wasSelected = item.selected;
  for (const other of Object.values(state.inventory)) other.selected = false;
  item.selected = !wasSelected;
  refreshInventory();
  if (item.selected) playPickup();
}

function refreshInventory() {
  for (const [id, item] of Object.entries(state.inventory)) {
    const slot = document.getElementById(`slot-${id}`);
    slot.classList.toggle('selected', item.selected);
    slot.classList.toggle('used', item.used);
  }
}

function say(line) {
  showDialogue(state, line.speaker, line.text);
}

function walkTo(x, action) {
  state.walkTargetX = Math.max(60, Math.min(CANVAS_WIDTH - 60, x));
  state.pendingAction = action ?? null;
}

// The verb answers the moment Mira arrives: walking and using are one gesture.
function useHotspot(spot) {
  walkTo(spot.walkToX, () => actOnHotspot(spot));
}

function actOnHotspot(spot) {
  const item = selectedItemId();
  if (spot.id === 'lantern') return actOnLantern(item);
  if (spot.id === 'door') return actOnDoor(item);
  if (spot.id === 'gull') return actOnGull();
  return undefined;
}

function actOnLantern(item) {
  if (state.lanternLit) {
    say(DIALOGUE.lanternAlreadyLit);
    return;
  }
  if (item === 'oil') {
    state.lanternLit = true;
    state.inventory.oil.used = true;
    state.inventory.oil.selected = false;
    refreshInventory();
    playPour();
    say(DIALOGUE.lanternLit);
    return;
  }
  if (item === 'key') {
    say(DIALOGUE.wrongItem);
    return;
  }
  say(DIALOGUE.lanternDry);
}

function actOnDoor(item) {
  if (state.doorOpen) return;
  if (!state.lanternLit) {
    say(DIALOGUE.doorDark);
    return;
  }
  if (item === 'key') {
    state.doorOpen = true;
    state.won = true;
    state.inventory.key.used = true;
    state.inventory.key.selected = false;
    refreshInventory();
    playUnlock();
    say(DIALOGUE.doorUnlocked);
    setTimeout(winGame, 1400);
    return;
  }
  say(DIALOGUE.doorLocked);
}

function actOnGull() {
  playSquawk();
  const line = gullLine(state, DIALOGUE);
  if (!state.lanternLit && !state.gullMet) state.gullMet = true;
  if (state.lanternLit && !state.gullMetAfterOil) state.gullMetAfterOil = true;
  say(line);
}

function winGame() {
  if (!state.won) return;
  playWin();
  document.getElementById('win-title').textContent = WIN_TEXT.title;
  document.getElementById('win-text').textContent = WIN_TEXT.text;
  document.getElementById('win-banner').classList.remove('hidden');
  state.walkTargetX = MIRA_WIN_X;
}

function restart() {
  resetState(state);
  document.getElementById('win-banner').classList.add('hidden');
  hideDialogue(state);
  refreshInventory();
  playClick();
  say(DIALOGUE.intro);
}

function step(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  if (state.walkTargetX !== null) {
    const dx = state.walkTargetX - state.miraX;
    const stepSize = WALK_SPEED * dt;
    if (Math.abs(dx) <= stepSize) {
      state.miraX = state.walkTargetX;
      state.walkTargetX = null;
      const action = state.pendingAction;
      state.pendingAction = null;
      if (action) action();
    } else {
      state.miraX += Math.sign(dx) * stepSize;
    }
  }
  drawScene(ctx, state, now);
  requestAnimationFrame(step);
}

function installInventory() {
  for (const slot of document.querySelectorAll('.inv-slot')) {
    slot.addEventListener('click', () => selectItem(slot.dataset.item));
  }
  document.getElementById('play-again').addEventListener('click', restart);
}

installInventory();
installInput(canvas, {
  onHotspot: (spot) => {
    playClick();
    useHotspot(spot);
  },
  onWalkTo: (x) => {
    walkTo(x, null);
  },
  onCycleHotspot: () => {
    focusedHotspotIndex = (focusedHotspotIndex + 1) % HOTSPOTS.length;
    const spot = HOTSPOTS[focusedHotspotIndex];
    say({ speaker: 'Mira', text: `${spot.label} — ${spot.verb}. Press Enter to go there.` });
  },
  onActivateHotspot: () => {
    const spot = HOTSPOTS[focusedHotspotIndex];
    playClick();
    useHotspot(spot);
  },
  onSelectItem: (id) => selectItem(id),
  onRestart: () => restart(),
  onDismiss: () => hideDialogue(state),
});

// Screenshot presets (?shot=start|play|end) set a fixed game moment so the
// maker's screenshots show the game at its best; a plain visit starts fresh.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  applyShot(state, shot, { say, refreshInventory });
} else {
  say(DIALOGUE.intro);
}

requestAnimationFrame(step);
