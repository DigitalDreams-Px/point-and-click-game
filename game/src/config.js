// The Lantern Keeper's Last Night — configuration: the painted scene's layout,
// the three hotspots, and every line of dialogue. One clear job: data, no logic.

export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 800;
export const GROUND_Y = 640;
export const WALK_SPEED = 260; // pixels per second

// The three hotspots. Each one looks usable: a pulsing ring, a label on hover,
// and a verb that answers at once when Mira reaches it.
export const HOTSPOTS = [
  {
    id: 'lantern',
    label: 'Brass lantern',
    verb: 'Light the lantern',
    // The lantern stands on a crate beside the lighthouse door.
    x: 430, y: 560, radius: 58,
    walkToX: 470,
  },
  {
    id: 'door',
    label: 'Lighthouse door',
    verb: 'Open the door',
    // The arched door at the foot of the lighthouse tower.
    x: 255, y: 520, radius: 72,
    walkToX: 300,
  },
  {
    id: 'gull',
    label: 'Captain Beak, the gull',
    verb: 'Talk to the gull',
    // The old gull perched on the fence, watching the sea.
    x: 1010, y: 470, radius: 62,
    walkToX: 930,
  },
];

// Where Mira starts, and where she stands when the game is won.
export const MIRA_START_X = 640;
export const MIRA_WIN_X = 330;

export const DIALOGUE = {
  intro: {
    speaker: 'Mira',
    text: 'Last night on the job. One storm coming, one lamp to light, and a door that has not opened in forty years.',
  },
  lanternDry: {
    speaker: 'Mira',
    text: 'The lantern is dry as a bone. It needs oil before it will burn — good thing I brought the oil can.',
  },
  lanternLit: {
    speaker: 'Mira',
    text: 'There she goes — warm and steady. The wick catches, the glass glows. Now the door, while the light holds.',
  },
  lanternAlreadyLit: {
    speaker: 'Mira',
    text: 'The lantern burns bright. No need to fuss with it again.',
  },
  doorDark: {
    speaker: 'Mira',
    text: 'Too dark to find the keyhole. I should light the lantern first — then I will see what I am doing.',
  },
  doorLocked: {
    speaker: 'Mira',
    text: 'Locked tight, and rusted besides. The brass key in my satchel should fit — if I use it on the door.',
  },
  doorUnlocked: {
    speaker: 'Mira',
    text: 'The key turns! Forty years of rust, and it still turns. Inside, the great lamp is waiting.',
  },
  gullFirst: {
    speaker: 'Captain Beak',
    text: 'Squawk! The lamp, keeper! No lamp, no ships, no fish for anyone. Oil it, then mind the door — the key, girl, the key!',
  },
  gullAfterOil: {
    speaker: 'Captain Beak',
    text: 'Squawk! That is the smell of a proper lamp. The door now, keeper — the door, before the storm eats the sky.',
  },
  gullAfterWin: {
    speaker: 'Captain Beak',
    text: 'Squawk! A fine light, keeper. The ships will see it for twenty miles. I shall tell the other gulls you did well.',
  },
  wrongItem: {
    speaker: 'Mira',
    text: 'That will not help here. Let me think about what this spot actually needs.',
  },
  walkHint: {
    speaker: 'Mira',
    text: 'On my way.',
  },
};

export const WIN_TEXT = {
  title: 'The light is lit!',
  text: 'The beam sweeps out over the black water, and somewhere out there a ship turns for home. Mira did it — one last night, done right.',
};
