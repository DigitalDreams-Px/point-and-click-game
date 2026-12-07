// The Lantern Keeper's Last Night — the painted scene: dusk sky, sea, cliff,
// lighthouse, lantern, fence and gull, and Mira herself, all drawn on canvas
// with gradients and shapes. One clear job: draw the world from the state.

import { CANVAS_WIDTH, CANVAS_HEIGHT, GROUND_Y, HOTSPOTS } from './config.js';

const STARS = [
  [80, 90], [150, 60], [230, 120], [320, 70], [410, 100], [520, 55], [610, 95],
  [700, 60], [790, 110], [880, 70], [960, 95], [1050, 60], [1140, 105], [1210, 70],
  [180, 160], [470, 150], [760, 150], [1090, 150], [60, 200], [1240, 190],
];

export function drawScene(ctx, state, timeMs) {
  drawSky(ctx, state, timeMs);
  drawSea(ctx, timeMs);
  drawCliff(ctx);
  drawLighthouse(ctx, state, timeMs);
  drawCrateAndLantern(ctx, state, timeMs);
  drawFenceAndGull(ctx, state, timeMs);
  drawMira(ctx, state, timeMs);
  drawHotspotRings(ctx, state, timeMs);
  if (state.doorOpen) drawLightBeam(ctx, timeMs);
}

function drawSky(ctx, state, timeMs) {
  const sky = ctx.createLinearGradient(0, 0, 0, 560);
  if (state.lanternLit) {
    sky.addColorStop(0, '#2a1b4d');
    sky.addColorStop(0.55, '#7a3f5e');
    sky.addColorStop(1, '#e08a4c');
  } else {
    sky.addColorStop(0, '#160f2e');
    sky.addColorStop(0.55, '#4a2547');
    sky.addColorStop(1, '#b25a3a');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 560);

  // Stars, twinkling slowly.
  for (const [x, y] of STARS) {
    const twinkle = 0.45 + 0.35 * Math.sin(timeMs / 700 + x);
    ctx.fillStyle = `rgba(255, 244, 214, ${twinkle.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // A low moon over the sea.
  ctx.fillStyle = '#f7e8c0';
  ctx.beginPath();
  ctx.arc(1080, 130, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(247, 232, 192, 0.25)';
  ctx.beginPath();
  ctx.arc(1080, 130, 58, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9c48f';
  ctx.beginPath();
  ctx.arc(1066, 120, 8, 0, Math.PI * 2);
  ctx.arc(1092, 142, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawSea(ctx, timeMs) {
  const sea = ctx.createLinearGradient(0, 480, 0, GROUND_Y + 40);
  sea.addColorStop(0, '#274b63');
  sea.addColorStop(1, '#12283a');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 480, CANVAS_WIDTH, GROUND_Y - 440);

  // Moonlight path, faint so it reads as shimmer, not a shape.
  ctx.fillStyle = 'rgba(247, 232, 192, 0.08)';
  ctx.beginPath();
  ctx.moveTo(1030, 490);
  ctx.lineTo(1130, 490);
  ctx.lineTo(1105, 640);
  ctx.lineTo(1055, 640);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(190, 220, 235, 0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    const y = 505 + row * 34;
    ctx.beginPath();
    for (let x = 0; x <= CANVAS_WIDTH; x += 16) {
      const wave = Math.sin(x / 55 + timeMs / 900 + row * 1.7) * 4;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
}

function drawCliff(ctx) {
  // Grassy cliff top the characters stand on.
  const grass = ctx.createLinearGradient(0, GROUND_Y, 0, CANVAS_HEIGHT);
  grass.addColorStop(0, '#3d5a2e');
  grass.addColorStop(0.25, '#2c4423');
  grass.addColorStop(1, '#1a2a16');
  ctx.fillStyle = grass;
  ctx.fillRect(0, GROUND_Y, CANVAS_WIDTH, CANVAS_HEIGHT - GROUND_Y);
  ctx.fillStyle = '#4a6b38';
  for (let x = 20; x < CANVAS_WIDTH; x += 46) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y + 2);
    ctx.lineTo(x + 5, GROUND_Y - 12 - (x % 3) * 3);
    ctx.lineTo(x + 10, GROUND_Y + 2);
    ctx.closePath();
    ctx.fill();
  }
  // The cliff face dropping to the sea on the right.
  ctx.fillStyle = '#241a20';
  ctx.beginPath();
  ctx.moveTo(1180, GROUND_Y);
  ctx.lineTo(CANVAS_WIDTH, GROUND_Y + 30);
  ctx.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.lineTo(1150, CANVAS_HEIGHT);
  ctx.closePath();
  ctx.fill();
}

function drawLighthouse(ctx, state, timeMs) {
  const x = 170;
  const top = 130;
  const base = GROUND_Y;
  // Tower: red and cream bands, narrowing toward the lamp room.
  const bands = ['#b8442f', '#f2e3c2', '#b8442f', '#f2e3c2', '#b8442f'];
  const bandH = (base - top - 90) / bands.length;
  for (let i = 0; i < bands.length; i++) {
    const wTop = 150 - i * 14;
    const wBot = 150 - (i + 1) * 14;
    const y0 = top + 90 + i * bandH;
    ctx.fillStyle = bands[i];
    ctx.beginPath();
    ctx.moveTo(x - wTop / 2, y0);
    ctx.lineTo(x + wTop / 2, y0);
    ctx.lineTo(x + wBot / 2, y0 + bandH);
    ctx.lineTo(x - wBot / 2, y0 + bandH);
    ctx.closePath();
    ctx.fill();
  }
  // Gallery and lamp room.
  ctx.fillStyle = '#2c2233';
  ctx.fillRect(x - 82, top + 62, 164, 26);
  const lampGlow = state.lanternLit || state.doorOpen;
  ctx.fillStyle = lampGlow ? '#ffe9a8' : '#8a7a5a';
  ctx.fillRect(x - 52, top + 8, 104, 56);
  ctx.strokeStyle = '#2c2233';
  ctx.lineWidth = 5;
  ctx.strokeRect(x - 52, top + 8, 104, 56);
  ctx.beginPath();
  ctx.moveTo(x - 6, top + 8);
  ctx.lineTo(x - 6, top + 64);
  ctx.moveTo(x + 6, top + 8);
  ctx.lineTo(x + 6, top + 64);
  ctx.stroke();
  // Roof cap.
  ctx.fillStyle = '#2c2233';
  ctx.beginPath();
  ctx.moveTo(x - 62, top + 10);
  ctx.lineTo(x, top - 28);
  ctx.lineTo(x + 62, top + 10);
  ctx.closePath();
  ctx.fill();
  // Warm spill from the lamp room once the light is on.
  if (lampGlow) {
    const glow = ctx.createRadialGradient(x, top + 36, 10, x, top + 36, 150);
    glow.addColorStop(0, 'rgba(255, 233, 168, 0.55)');
    glow.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, top + 36, 150, 0, Math.PI * 2);
    ctx.fill();
  }
  // The arched door at the tower's foot.
  const door = HOTSPOTS.find((h) => h.id === 'door');
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.moveTo(door.x - 42, GROUND_Y);
  ctx.lineTo(door.x - 42, door.y - 30);
  ctx.arc(door.x, door.y - 30, 42, Math.PI, 0);
  ctx.lineTo(door.x + 42, GROUND_Y);
  ctx.closePath();
  ctx.fill();
  if (state.doorOpen) {
    // Open doorway: golden light from inside.
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.moveTo(door.x - 34, GROUND_Y);
    ctx.lineTo(door.x - 34, door.y - 28);
    ctx.arc(door.x, door.y - 28, 34, Math.PI, 0);
    ctx.lineTo(door.x + 34, GROUND_Y);
    ctx.closePath();
    ctx.fill();
    // The door leaf, swung open.
    ctx.fillStyle = '#5a3d24';
    ctx.fillRect(door.x + 36, door.y - 66, 30, 106);
  } else {
    ctx.strokeStyle = '#7a5a34';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(door.x, door.y - 70);
    ctx.lineTo(door.x, GROUND_Y);
    ctx.stroke();
    ctx.fillStyle = '#d8b25e';
    ctx.beginPath();
    ctx.arc(door.x + 22, door.y + 6, 6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCrateAndLantern(ctx, state, timeMs) {
  // Crate the lantern stands on.
  ctx.fillStyle = '#6b4a26';
  ctx.fillRect(392, 592, 76, 48);
  ctx.strokeStyle = '#4a3016';
  ctx.lineWidth = 3;
  ctx.strokeRect(392, 592, 76, 48);
  ctx.beginPath();
  ctx.moveTo(392, 592);
  ctx.lineTo(468, 640);
  ctx.moveTo(468, 592);
  ctx.lineTo(392, 640);
  ctx.stroke();
  // The brass lantern.
  const lx = 430;
  const ly = 560;
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(lx - 26, ly - 34, 52, 12);
  ctx.fillRect(lx - 18, ly + 22, 36, 8);
  ctx.fillStyle = state.lanternLit ? '#ffe9a8' : '#5a4a30';
  ctx.beginPath();
  ctx.moveTo(lx - 20, ly - 22);
  ctx.lineTo(lx + 20, ly - 22);
  ctx.lineTo(lx + 16, ly + 22);
  ctx.lineTo(lx - 16, ly + 22);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6d1f';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(lx, ly - 40, 10, Math.PI, 0);
  ctx.stroke();
  if (state.lanternLit) {
    const flicker = 0.5 + 0.12 * Math.sin(timeMs / 130);
    const glow = ctx.createRadialGradient(lx, ly, 6, lx, ly, 120);
    glow.addColorStop(0, `rgba(255, 220, 130, ${flicker.toFixed(3)})`);
    glow.addColorStop(1, 'rgba(255, 220, 130, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly, 120, 0, Math.PI * 2);
    ctx.fill();
    // Flame.
    ctx.fillStyle = '#ffdf6b';
    ctx.beginPath();
    ctx.ellipse(lx, ly - 2, 7, 12 + Math.sin(timeMs / 160) * 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFenceAndGull(ctx, state, timeMs) {
  // A weathered fence along the cliff edge.
  ctx.fillStyle = '#5a4630';
  for (const fx of [880, 960, 1040, 1120]) {
    ctx.fillRect(fx, 560, 12, 82);
  }
  ctx.fillRect(860, 566, 300, 10);
  ctx.fillRect(860, 600, 300, 10);
  // Captain Beak, the old gull, perched on the fence.
  const gx = 1010;
  const gy = 470;
  const bob = Math.sin(timeMs / 500) * 2;
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.ellipse(gx, gy + 18 + bob, 26, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(gx + 6, gy - 12 + bob, 15, 0, Math.PI * 2);
  ctx.fill();
  // Wing.
  ctx.fillStyle = '#c9c4b4';
  ctx.beginPath();
  ctx.ellipse(gx - 8, gy + 20 + bob, 16, 20, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // Beak and eye.
  ctx.fillStyle = '#e8a13a';
  ctx.beginPath();
  ctx.moveTo(gx + 18, gy - 14 + bob);
  ctx.lineTo(gx + 34, gy - 9 + bob);
  ctx.lineTo(gx + 18, gy - 6 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath();
  ctx.arc(gx + 11, gy - 15 + bob, 3, 0, Math.PI * 2);
  ctx.fill();
  // Legs on the fence rail.
  ctx.strokeStyle = '#e8a13a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(gx - 6, gy + 46 + bob);
  ctx.lineTo(gx - 6, gy + 58);
  ctx.moveTo(gx + 6, gy + 46 + bob);
  ctx.lineTo(gx + 6, gy + 58);
  ctx.stroke();
  // A speech puff when the gull has something to say.
  if (state.dialogue && state.dialogue.speaker === 'Captain Beak') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('Squawk!', gx + 44, gy - 30 + bob);
  }
}

function drawMira(ctx, state, timeMs) {
  const x = state.miraX;
  const walking = state.walkTargetX !== null;
  const bob = walking ? Math.sin(timeMs / 90) * 3 : Math.sin(timeMs / 600) * 1.5;
  const y = GROUND_Y;
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 34, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs.
  ctx.strokeStyle = '#2c2233';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  const step = walking ? Math.sin(timeMs / 90) * 12 : 0;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 46);
  ctx.lineTo(x - 12 + step, y);
  ctx.moveTo(x + 6, y - 46);
  ctx.lineTo(x + 12 - step, y);
  ctx.stroke();
  // Red coat — Mira reads by silhouette: red coat, yellow scarf, dark hair.
  ctx.fillStyle = '#a83226';
  ctx.beginPath();
  ctx.moveTo(x - 22, y - 46);
  ctx.lineTo(x + 22, y - 46);
  ctx.lineTo(x + 28, y - 108);
  ctx.lineTo(x - 28, y - 108);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a2418';
  ctx.fillRect(x - 28, y - 108, 56, 10);
  // Arms.
  ctx.strokeStyle = '#a83226';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x - 22, y - 100);
  ctx.lineTo(x - 34, y - 62 + (walking ? step * 0.5 : 0));
  ctx.moveTo(x + 22, y - 100);
  ctx.lineTo(x + 34, y - 62 - (walking ? step * 0.5 : 0));
  ctx.stroke();
  // Head, hair, yellow scarf.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, y - 126 + bob, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c1e14';
  ctx.beginPath();
  ctx.arc(x, y - 130 + bob, 18, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 18, y - 132 + bob, 8, 30);
  ctx.fillRect(x + 10, y - 132 + bob, 8, 30);
  ctx.fillStyle = '#ffd23e';
  ctx.fillRect(x - 16, y - 110 + bob, 32, 9);
  ctx.beginPath();
  ctx.moveTo(x + 8, y - 104 + bob);
  ctx.lineTo(x + 22, y - 84 + bob);
  ctx.lineTo(x + 14, y - 104 + bob);
  ctx.closePath();
  ctx.fill();
  // Face: two eyes and a small smile.
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath();
  ctx.arc(x - 6, y - 126 + bob, 2, 0, Math.PI * 2);
  ctx.arc(x + 6, y - 126 + bob, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a3a20';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y - 120 + bob, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

function drawHotspotRings(ctx, state, timeMs) {
  for (const spot of HOTSPOTS) {
    if (spot.id === 'lantern' && state.lanternLit) continue;
    if (spot.id === 'door' && state.doorOpen) continue;
    const pulse = 1 + 0.12 * Math.sin(timeMs / 350);
    ctx.strokeStyle = 'rgba(255, 217, 138, 0.85)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, spot.radius * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // A small sparkle dot that drifts around the ring.
    const a = timeMs / 900;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(spot.x + Math.cos(a) * spot.radius, spot.y + Math.sin(a) * spot.radius, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLightBeam(ctx, timeMs) {
  // The great lamp's beam sweeping over the sea once the door is open.
  const x = 170;
  const y = 166;
  const sweep = Math.sin(timeMs / 2400) * 0.35;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.5 + sweep);
  const beam = ctx.createLinearGradient(0, 0, 1100, 0);
  beam.addColorStop(0, 'rgba(255, 233, 168, 0.5)');
  beam.addColorStop(1, 'rgba(255, 233, 168, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(1100, -90);
  ctx.lineTo(1100, 90);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
