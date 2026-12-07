// The Lantern Keeper's Last Night — game state: what Mira carries, what she has
// done, and where she is. One clear job: hold the facts the other modules read.

import { MIRA_START_X } from './config.js';

export function createInitialState() {
  return {
    // Mira's position on the cliff path, and where she is walking to (null = idle).
    miraX: MIRA_START_X,
    walkTargetX: null,
    // What to do when Mira arrives at her walk target.
    pendingAction: null,
    // The inventory strip: two objects, each usable once in the right place.
    inventory: {
      key: { name: 'Brass key', selected: false, used: false },
      oil: { name: 'Oil can', selected: false, used: false },
    },
    // The puzzle's two beats, in story order: oil the lantern, then unlock the door.
    lanternLit: false,
    doorOpen: false,
    // Captain Beak remembers what Mira has done: his lines change with these flags.
    gullMet: false,
    gullMetAfterOil: false,
    // The end of the game.
    won: false,
    // Dialogue currently on screen (null when the box is hidden).
    dialogue: null,
  };
}

// Reset the state in place so a replay starts clean without rebuilding the page.
export function resetState(state) {
  const fresh = createInitialState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}
