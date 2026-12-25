// Hero
export const hero = {
  x: 300,
  y: 220,
  size: 26,
  speed: 2.5,
  color: "#4ade80",
  maxHealth: 3,
  health: 3,
  damage: 1,
  iframe: 0,
  aframeU: 0,
  aframeR: 0,
  aframeD: 0,
  aframeL: 0,
  acool: 0,
  xp: 0,
  level: 1,
  time: 0
};

// Zombie
export const zombie = {
  x: 100,
  y: 100,
  size: 26,
  speed: 1,
  color: "#FF0000",
  maxHealth: 5,
  health: 5,
  damage: 1,
  iframe: 0
};

// Chest
export const chest = {
  x: 200,
  y: 200,
  size: 30,
  speed: 0,
  color: "#895129",
  open: false,
  rewardType: ""
};

// Draw hero
export function drawHero(ctx, x, y, size) {
  const swinging =
    hero.aframeU > 0 ||
    hero.aframeR > 0 ||
    hero.aframeD > 0 ||
    hero.aframeL > 0;

  // Shield
  ctx.fillStyle = "#64748b";
  ctx.fillRect(x - 5, y + 8, 9, 14);

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 5, y + 8, 9, 14);

  // Body / tunic
  ctx.fillStyle = "#166534";
  ctx.fillRect(x + 5, y + 10, size - 10, size - 10);

  ctx.fillStyle = "#4ade80";
  ctx.fillRect(x + 7, y + 11, size - 14, size - 12);

  // Belt
  ctx.fillStyle = "#78350f";
  ctx.fillRect(x + 5, y + 19, size - 10, 4);

  // Belt buckle
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x + 12, y + 19, 5, 4);

  // Head
  ctx.fillStyle = "#f5c28b";
  ctx.fillRect(x + 6, y, size - 12, 13);

  // Hair
  ctx.fillStyle = "#713f12";
  ctx.fillRect(x + 5, y - 2, size - 10, 5);

  // Eyes
  ctx.fillStyle = "#1f2937";
  ctx.fillRect(x + 9, y + 5, 2, 2);
  ctx.fillRect(x + 17, y + 5, 2, 2);

  // Sword
  if (swinging) {
    let sx = x + size / 2;
    let sy = y + size / 2;
    let ex = sx;
    let ey = sy;

    if (hero.aframeU > 0) {
      ex = sx;
      ey = y - 27;
    } else if (hero.aframeR > 0) {
      ex = x + size + 27;
      ey = sy;
    } else if (hero.aframeD > 0) {
      ex = sx;
      ey = y + size + 27;
    } else if (hero.aframeL > 0) {
      ex = x - 27;
      ey = sy;
    }

    // Swing arc
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // Blade
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // Blade edge
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // Hilt
    ctx.strokeStyle = "#92400e";
    ctx.lineWidth = 5;
    ctx.beginPath();

    if (hero.aframeU > 0 || hero.aframeD > 0) {
      ctx.moveTo(sx - 7, sy);
      ctx.lineTo(sx + 7, sy);
    } else {
      ctx.moveTo(sx, sy - 7);
      ctx.lineTo(sx, sy + 7);
    }

    ctx.stroke();
  } else {
    // Sword resting at the hero's side
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + size - 4, y + 14);
    ctx.lineTo(x + size + 7, y + 23);
    ctx.stroke();

    ctx.strokeStyle = "#92400e";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + size - 7, y + 11);
    ctx.lineTo(x + size, y + 17);
    ctx.stroke();
  }
}

// Draw zombie
export function drawZombie(ctx, x, y, size) {
  // Arms
  ctx.fillStyle = "#64748b";
  ctx.fillRect(x - 4, y + 13, size + 8, 7);

  // Shirt
  ctx.fillStyle = "#6b7280";
  ctx.fillRect(x + 4, y + 10, size - 8, size - 10);

  // Head
  ctx.fillStyle = "#65a30d";
  ctx.fillRect(x + 4, y, size - 8, 14);

  // Hair
  ctx.fillStyle = "#365314";
  ctx.fillRect(x + 3, y - 2, size - 6, 4);

  // Eyes
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(x + 8, y + 5, 3, 3);
  ctx.fillRect(x + 17, y + 5, 3, 3);

  // Mouth
  ctx.strokeStyle = "#1f2937";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 8, y + 11);
  ctx.lineTo(x + 18, y + 11);
  ctx.stroke();
}

// Draw chest
export function drawChest(ctx, x, y, size) {
  if (chest.open) {
    // Open chest base
    ctx.fillStyle = "#895129";
    ctx.fillRect(x, y + 10, size, size - 10);

    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y + 10, size, size - 10);

    // Dark inside
    ctx.fillStyle = "#422006";
    ctx.fillRect(x + 4, y + 14, size - 8, size - 14);

    // Reward
    if (chest.rewardType === "gold") {
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(x + size / 2, y + 15, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (chest.rewardType === "sword") {
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + 9, y + 24);
      ctx.lineTo(x + 22, y + 11);
      ctx.stroke();
    }

    return;
  }

  // Closed chest base
  ctx.fillStyle = "#895129";
  ctx.fillRect(x, y + 9, size, size - 9);

  // Lid
  ctx.fillStyle = "#a16207";
  ctx.fillRect(x, y + 3, size, 10);

  // Gold border
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y + 3, size, size - 3);

  // Straps
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x + 5, y + 4, 3, size - 5);
  ctx.fillRect(x + size - 8, y + 4, 3, size - 5);

  // Middle seam
  ctx.strokeStyle = "#422006";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + 13);
  ctx.lineTo(x + size, y + 13);
  ctx.stroke();

  // Lock
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x + size / 2 - 4, y + 12, 8, 9);

  ctx.fillStyle = "#422006";
  ctx.beginPath();
  ctx.arc(x + size / 2, y + 16, 2, 0, Math.PI * 2);
  ctx.fill();
}