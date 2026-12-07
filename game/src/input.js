// The Lantern Keeper's Last Night — input: mouse and keyboard. Click a hotspot
// and Mira walks there, then the verb answers at once; hover shows what a spot
// is; Tab cycles the spots, 1/2 pick an inventory item, R restarts.
// One clear job: turn pointer and key events into game intents.

import { CANVAS_WIDTH, CANVAS_HEIGHT, HOTSPOTS } from './config.js';

export function hotspotAt(canvasX, canvasY) {
  for (const spot of HOTSPOTS) {
    const dx = canvasX - spot.x;
    const dy = canvasY - spot.y;
    if (dx * dx + dy * dy <= spot.radius * spot.radius) return spot;
  }
  return null;
}

function canvasPoint(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * CANVAS_WIDTH,
    y: ((clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
  };
}

export function installInput(canvas, handlers) {
  const label = document.getElementById('hotspot-label');

  canvas.addEventListener('mousemove', (event) => {
    const point = canvasPoint(canvas, event.clientX, event.clientY);
    const spot = hotspotAt(point.x, point.y);
    if (spot) {
      canvas.style.cursor = 'pointer';
      label.style.display = 'block';
      label.style.left = `${event.clientX - canvas.getBoundingClientRect().left}px`;
      label.style.top = `${event.clientY - canvas.getBoundingClientRect().top}px`;
      label.textContent = `${spot.label} — ${spot.verb}`;
    } else {
      canvas.style.cursor = 'default';
      label.style.display = 'none';
    }
  });

  canvas.addEventListener('mouseleave', () => {
    label.style.display = 'none';
  });

  canvas.addEventListener('click', (event) => {
    const point = canvasPoint(canvas, event.clientX, event.clientY);
    const spot = hotspotAt(point.x, point.y);
    if (spot) handlers.onHotspot(spot);
    else handlers.onWalkTo(point.x);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      handlers.onCycleHotspot();
    } else if (event.key === 'Enter') {
      handlers.onActivateHotspot();
    } else if (event.key === '1') {
      handlers.onSelectItem('key');
    } else if (event.key === '2') {
      handlers.onSelectItem('oil');
    } else if (event.key === 'r' || event.key === 'R') {
      handlers.onRestart();
    } else if (event.key === 'Escape') {
      handlers.onDismiss();
    }
  });
}
