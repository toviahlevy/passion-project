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

export const SWING_DURATION = 0.2;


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
  // Body / outfit
  ctx.fillStyle = "#15803d";
  ctx.beginPath();
  ctx.moveTo(x + size * 0.2, y + size * 0.1);
  ctx.lineTo(x - 4, y + size * 0.25);
  ctx.lineTo(x + size * 0.35, y + size * 0.3);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#16a34a";
  ctx.fillRect(x + 2, y + size * 0.5, size - 4, size * 0.5);

  // Belt
  ctx.fillStyle = "#78350f";
  ctx.fillRect(x + 2, y + size * 0.72, size - 4, 3);
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x + size / 2 - 2, y + size * 0.71, 4, 5);

  // Face
  ctx.fillStyle = "#fed7aa";
  ctx.fillRect(x + 2, y + size * 0.18, size - 4, size * 0.36);

  // Headband and hair
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x + 1, y + size * 0.15, size - 2, size * 0.14);
  ctx.fillStyle = "#16a34a";
  ctx.fillRect(x + 2, y, size - 4, size * 0.18);

  // Eyes
  ctx.fillStyle = "#1d4ed8";
  ctx.fillRect(x + size * 0.25, y + size * 0.34, 3, 3);
  ctx.fillRect(x + size * 0.62, y + size * 0.34, 3, 3);

  // Shield
  ctx.fillStyle = "#92400e";
  ctx.fillRect(x - 3, y + size * 0.5, 5, size * 0.42);
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 3, y + size * 0.5, 5, size * 0.42);

  // Find active swing direction
  let activeFrame = 0;
  let startAngle = 0;

  if (hero.aframeU > 0) {
    activeFrame = hero.aframeU;
    startAngle = -0.2;
  } else if (hero.aframeR > 0) {
    activeFrame = hero.aframeR;
    startAngle = 1.37;
  } else if (hero.aframeD > 0) {
    activeFrame = hero.aframeD;
    startAngle = 2.94;
  } else if (hero.aframeL > 0) {
    activeFrame = hero.aframeL;
    startAngle = -1.77;
  }

  const pivotX = x + size / 2;
  const pivotY = y + size / 2;

  
  if (activeFrame > 0) {
    // Smooth animation progress
    const rawProgress = 1 - activeFrame / SWING_DURATION;
    const progress = rawProgress * rawProgress * (3 - 2 * rawProgress);

    const angle = startAngle - progress * 2.7;
    const reach = 50;

    // Draw stationary crescent
    ctx.save();
    ctx.translate(pivotX, pivotY);

    const trailGradient = ctx.createLinearGradient(
      0, -reach * 0.85, 0, reach * 0.85
    );

    trailGradient.addColorStop(0, "rgba(255,255,255,0)");
    trailGradient.addColorStop(0.5, "rgba(255,255,255,0.65)");
    trailGradient.addColorStop(1, "rgba(255,255,255,0)");

    ctx.strokeStyle = trailGradient;
    ctx.lineWidth = 8 * (1 - progress * 0.35);
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.arc(
      0,
      0,
      reach * 0.85,
      startAngle - 2.7,
      startAngle
    );
    ctx.stroke();

    ctx.restore();

    // Draw rotating sword
    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(angle);

    // Blade shadow
    ctx.fillStyle = "#64748b";
    ctx.fillRect(2, -2, reach, 5);

    // Main blade
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(2, -2, reach, 3);

    // Blade highlight
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(5, -2, reach - 10, 1);

    // Gold guard
    ctx.fillStyle = "#facc15";
    ctx.fillRect(5, -6, 4, 12);

    // Handle
    ctx.fillStyle = "#92400e";
    ctx.fillRect(-5, -2, 10, 4);

    // Sparkle near end of swing
    if (rawProgress > 0.65) {
      ctx.fillStyle = "#fef08a";
      ctx.globalAlpha = 1 - (rawProgress - 0.65) / 0.35;
      ctx.fillRect(reach - 2, -4, 5, 5);
      ctx.fillRect(reach, -7, 2, 2);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }
 else {
    // Normal sword position
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x + size, y + size * 0.22, 3, size * 0.45);

    ctx.fillStyle = "#facc15";
    ctx.fillRect(x + size - 2, y + size * 0.65, 7, 3);
  }

  ctx.lineWidth = 1;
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
  // Shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.fillRect(x + 3, y + size - 1, size - 1, 5);

  // Main wooden body
  ctx.fillStyle = "#783f18";
  ctx.fillRect(x, y + 10, size, size - 10);

  // Wood highlight
  ctx.fillStyle = "#a1622a";
  ctx.fillRect(x + 3, y + 13, size - 6, size - 16);

  // Wooden planks
  ctx.fillStyle = "#713b19";
  ctx.fillRect(x + 3, y + 19, size - 6, 2);
  ctx.fillRect(x + 3, y + 26, size - 6, 2);

  // Lid
  ctx.fillStyle = "#92400e";
  ctx.fillRect(x - 1, y + 5, size + 2, 9);
  ctx.fillRect(x + 2, y + 2, size - 4, 4);

  // Lid highlight
  ctx.fillStyle = "#b77932";
  ctx.fillRect(x + 4, y + 4, size - 8, 3);

  // Gold lid band
  ctx.fillStyle = "#eab308";
  ctx.fillRect(x + 2, y + 10, 3, size - 10);
  ctx.fillRect(x + size - 5, y + 10, 3, size - 10);

  // Gold trim
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x, y + 9, size, 3);
  ctx.fillRect(x, y + size - 3, size, 3);

  // Lock backing
  ctx.fillStyle = "#854d0e";
  ctx.fillRect(x + size / 2 - 5, y + 11, 10, 12);

  // Lock
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x + size / 2 - 4, y + 12, 8, 9);

  // Lock shine
  ctx.fillStyle = "#fef08a";
  ctx.fillRect(x + size / 2 - 3, y + 13, 2, 3);

  // Keyhole
  ctx.fillStyle = "#713f12";
  ctx.fillRect(x + size / 2 - 1, y + 16, 2, 3);

  // Gold corner details
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x, y + 10, 3, 4);
  ctx.fillRect(x + size - 3, y + 10, 3, 4);

  if (chest.open) {
    // Dark opening inside the chest
    ctx.fillStyle = "#422006";
    ctx.fillRect(x + 5, y + 15, size - 10, size - 18);

    // Reward
    if (chest.rewardType === "gold") {
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(x + size / 2, y + 20, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (chest.rewardType === "sword") {
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 10, y + 25);
      ctx.lineTo(x + 21, y + 14);
      ctx.stroke();
    }
  }
}
