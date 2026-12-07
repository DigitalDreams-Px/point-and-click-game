// The Lantern Keeper's Last Night — screenshot presets: fixed game moments
// for the maker's screenshots (?shot=start|play|end), so each shot shows a
// different stage of the same real game. One clear job: pose the state.

import { DIALOGUE, WIN_TEXT } from './config.js';

export function applyShot(state, shot, helpers) {
  if (shot === 'start') {
    // Opening: Mira mid-cliff, intro line on screen, both items in the satchel.
    helpers.say(DIALOGUE.intro);
    return;
  }
  if (shot === 'play') {
    // Mid-play: the lantern is lit and glowing, the oil can spent, Mira has
    // walked to the fence and Captain Beak is answering her.
    state.lanternLit = true;
    state.inventory.oil.used = true;
    state.miraX = 880;
    state.gullMet = true;
    helpers.say(DIALOGUE.gullAfterOil);
    helpers.refreshInventory();
    return;
  }
  if (shot === 'end') {
    // Won: door open, beam sweeping the sea, win banner up, key spent.
    state.lanternLit = true;
    state.doorOpen = true;
    state.won = true;
    state.inventory.oil.used = true;
    state.inventory.key.used = true;
    state.miraX = 330;
    helpers.refreshInventory();
    document.getElementById('win-title').textContent = WIN_TEXT.title;
    document.getElementById('win-text').textContent = WIN_TEXT.text;
    document.getElementById('win-banner').classList.remove('hidden');
  }
}
