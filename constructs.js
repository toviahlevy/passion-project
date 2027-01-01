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
  acool: 0,
  aframeU: 0,
  aframeR: 0,
  aframeD: 0,
  aframeL: 0,
  a1cool: 0,
  a1frameU: 0,
  a1frameR: 0,
  a1frameD: 0,
  a1frameL: 0,
  a2cool: 0,
  a2active: false,
  a2x: 0,
  a2y: 0,
  a2dx: 0,
  a2dy: 0,
  a2distance: 0,
  a2angle: 0,
  a3cool: 0,
  dashActive: false,
  dashX: 0,
  dashY: 0,
  dashDX: 0,
  dashDY: 0,
  dashDistance: 0,
  gold: 0,
  abilities: 0
};

export const SWING_DURATION = 0.2;


// Enemy
export const enemy = {
  x: 100,
  y: 100,
  type: "zombie",
  size: 26,
  color: "#FF0000",
  cHealth: 5,
  zMaxHealth: 5,
  zDamage: 1,
  zSpeed: 1,
  sMaxHealth: 3,
  sDamage: 1,
  sSpeed: 2,
  oMaxHealth: 7,
  oDamage: 2,
  oSpeed: 0.5,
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
  let hSlash = false;
  let startAngle = 0;
  let special = false;

  // Special attack takes priority
  if (hero.a1frameU > 0) {
    activeFrame = hero.a1frameU;
    startAngle = -0.2;
    special = true;
  } else if (hero.a1frameR > 0) {
    activeFrame = hero.a1frameR;
    hSlash = true;
    startAngle = 1.37;
    special = true;
  } else if (hero.a1frameD > 0) {
    activeFrame = hero.a1frameD;
    startAngle = 2.94;
    special = true;
  } else if (hero.a1frameL > 0) {
    activeFrame = hero.a1frameL;
    hSlash = true;
    startAngle = -1.77;
    special = true;
  } else if (hero.aframeU > 0) {
    activeFrame = hero.aframeU;
    startAngle = -0.2;
  } else if (hero.aframeR > 0) {
    activeFrame = hero.aframeR;
    hSlash = true;
    startAngle = 1.37;
  } else if (hero.aframeD > 0) {
    activeFrame = hero.aframeD;
    startAngle = 2.94;
  } else if (hero.aframeL > 0) {
    activeFrame = hero.aframeL;
    hSlash = true;
    startAngle = -1.77;
  }

  const pivotX = x + size / 2;
  const pivotY = y + size / 2;

  if (activeFrame > 0) {
    // Smooth animation progress
    const rawProgress = 1 - activeFrame / SWING_DURATION;
    const progress = rawProgress * rawProgress * (3 - 2 * rawProgress);

    const angle = startAngle - progress * 2.7;
    const reach = special ? 58 : 50;

    // Draw stationary slash trail
    ctx.save();
    ctx.translate(pivotX, pivotY);

    // Choose gradient direction based on slash direction
    let trailGradient;

    if (!hSlash) {
      // Horizontal gradient for left and right
      trailGradient = ctx.createLinearGradient(
        -reach * 0.85, 0,
        reach * 0.85, 0
      );
    } else {
      // Vertical gradient for up and down
      trailGradient = ctx.createLinearGradient(
        0, -reach * 0.85,
        0, reach * 0.85
      );
    }

    // Gradient colors
    if (special) {
      trailGradient.addColorStop(0, "rgba(127, 29, 29, 0)");
      trailGradient.addColorStop(0.2, "rgba(220, 38, 38, 0.8)");
      trailGradient.addColorStop(0.5, "rgba(255, 80, 100, 1)");
      trailGradient.addColorStop(0.8, "rgba(220, 38, 38, 0.8)");
      trailGradient.addColorStop(1, "rgba(127, 29, 29, 0)");
    } else {
      trailGradient.addColorStop(0, "rgba(255,255,255,0)");
      trailGradient.addColorStop(0.2, "rgba(203,213,225,0.75)");
      trailGradient.addColorStop(0.5, "rgba(255,255,255,1)");
      trailGradient.addColorStop(0.8, "rgba(203,213,225,0.75)");
      trailGradient.addColorStop(1, "rgba(255,255,255,0)");
    }

    ctx.strokeStyle = trailGradient;
    ctx.lineWidth = (special ? 14 : 9) * (1 - progress * 0.35);
    ctx.lineCap = "round";

    // Extra glow for special attack
    if (special) {
      ctx.shadowColor = "#ef4444";
      ctx.shadowBlur = 16;
    }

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
    ctx.fillStyle = special ? "#7f1d1d" : "#64748b";
    ctx.fillRect(2, -3, reach, 6);

    // Main blade
    ctx.fillStyle = special ? "#ef4444" : "#e2e8f0";
    ctx.fillRect(2, -2, reach, 4);

    // Blade highlight
    ctx.fillStyle = special ? "#fecaca" : "#ffffff";
    ctx.fillRect(5, -2, reach - 10, 1);

    // Gold guard
    ctx.fillStyle = "#facc15";
    ctx.fillRect(5, -6, 4, 12);

    // Handle
    ctx.fillStyle = "#92400e";
    ctx.fillRect(-5, -2, 10, 4);

    // Sparkle near end of swing
    if (rawProgress > 0.65) {
      ctx.fillStyle = special ? "#fca5a5" : "#fef08a";
      ctx.globalAlpha = 1 - (rawProgress - 0.65) / 0.35;
      ctx.fillRect(reach - 2, -4, 5, 5);
      ctx.fillRect(reach, -7, 2, 2);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  } else {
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

  // Chest body — same in both states
  ctx.fillStyle = "#783f18";
  ctx.fillRect(x, y + 12, size, size - 12);

  // Front wood
  ctx.fillStyle = "#a1622a";
  ctx.fillRect(x + 3, y + 15, size - 6, size - 18);

  // Plank details
  ctx.fillStyle = "#713b19";
  ctx.fillRect(x + 3, y + 21, size - 6, 2);
  ctx.fillRect(x + 3, y + 27, size - 6, 2);

  // Gold corner bands
  ctx.fillStyle = "#eab308";
  ctx.fillRect(x + 2, y + 12, 3, size - 12);
  ctx.fillRect(x + size - 5, y + 12, 3, size - 12);

  // Gold bottom trim
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x, y + size - 3, size, 3);

  if (chest.open) {
    // Dark opening behind the lid
    ctx.fillStyle = "#422006";
    ctx.fillRect(x + 5, y + 10, size - 10, 9);

    // Gold rim inside the chest
    ctx.fillStyle = "#eab308";
    ctx.fillRect(x + 4, y + 16, size - 8, 2);

    // Reward pile
    if (chest.rewardType === "gold") {
      // Several visible gold coins
      ctx.fillStyle = "#ca8a04";
      ctx.beginPath();
      ctx.arc(x + 9, y + 13, 5, 0, Math.PI * 2);
      ctx.arc(x + 17, y + 11, 5, 0, Math.PI * 2);
      ctx.arc(x + 23, y + 14, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(x + 9, y + 12, 3, 0, Math.PI * 2);
      ctx.arc(x + 17, y + 10, 3, 0, Math.PI * 2);
      ctx.arc(x + 23, y + 13, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (chest.rewardType === "sword") {
      // Sword sticking out of the chest
      ctx.save();
      ctx.translate(x + size / 2, y + 16);
      ctx.rotate(-0.45);

      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(-2, -13, 4, 15);

      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(-1, -13, 2, 12);

      ctx.fillStyle = "#facc15";
      ctx.fillRect(-6, 1, 12, 3);

      ctx.fillStyle = "#92400e";
      ctx.fillRect(-1, 4, 3, 7);

      ctx.restore();
    } else if (chest.rewardType === "heart") {
      // Heart sticking out of the chest
      ctx.fillStyle = "#f43f5e";
      ctx.beginPath();
      ctx.arc(x + 16, y + 13, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Slightly raised lid — still front-facing
    ctx.fillStyle = "#783f18";
    ctx.fillRect(x + 1, y + 2, size - 2, 9);

    // Lid wood highlight
    ctx.fillStyle = "#b77932";
    ctx.fillRect(x + 4, y + 4, size - 8, 4);

    // Lid gold trim
    ctx.fillStyle = "#facc15";
    ctx.fillRect(x, y + 9, size, 2);

    // Small hinge details
    ctx.fillStyle = "#ca8a04";
    ctx.fillRect(x + 5, y + 10, 3, 3);
    ctx.fillRect(x + size - 8, y + 10, 3, 3);

  } else {
    // Closed lid
    ctx.fillStyle = "#92400e";
    ctx.fillRect(x - 1, y + 5, size + 2, 9);

    // Lid highlight
    ctx.fillStyle = "#b77932";
    ctx.fillRect(x + 3, y + 6, size - 6, 4);

    // Gold lid trim
    ctx.fillStyle = "#facc15";
    ctx.fillRect(x, y + 12, size, 2);

    // Lock backing
    ctx.fillStyle = "#854d0e";
    ctx.fillRect(x + size / 2 - 5, y + 12, 10, 10);

    // Gold lock
    ctx.fillStyle = "#facc15";
    ctx.fillRect(x + size / 2 - 4, y + 13, 8, 8);

    // Keyhole
    ctx.fillStyle = "#713f12";
    ctx.fillRect(x + size / 2 - 1, y + 16, 2, 3);
  }
}


export function drawSkeleton(ctx, x, y, size) {
  ctx.save();

  // Scale sprite to fit the requested size
  ctx.translate(x, y);
  ctx.scale(size / 32, size / 32);

  // Outline / shadow color
  const outline = "#292526";
  const bone = "#eee9df";
  const shade = "#bdb8b0";

  // Skull outline
  ctx.fillStyle = outline;
  ctx.fillRect(6, 1, 20, 15);
  ctx.fillRect(4, 4, 24, 10);
  ctx.fillRect(8, 15, 16, 4);

  // Skull
  ctx.fillStyle = bone;
  ctx.fillRect(8, 2, 16, 12);
  ctx.fillRect(6, 5, 20, 7);
  ctx.fillRect(10, 13, 12, 4);

  // Skull shading
  ctx.fillStyle = shade;
  ctx.fillRect(6, 6, 3, 6);
  ctx.fillRect(9, 13, 3, 3);

  // Eyes
  ctx.fillStyle = outline;
  ctx.fillRect(9, 7, 5, 5);
  ctx.fillRect(18, 7, 5, 5);

  // Nose
  ctx.fillRect(15, 12, 2, 2);

  // Teeth
  ctx.fillStyle = bone;
  ctx.fillRect(11, 14, 3, 3);
  ctx.fillRect(15, 14, 3, 3);
  ctx.fillRect(19, 14, 3, 3);

  // Neck
  ctx.fillStyle = outline;
  ctx.fillRect(12, 17, 8, 4);
  ctx.fillStyle = bone;
  ctx.fillRect(13, 17, 6, 3);

  // Rib cage outline
  ctx.fillStyle = outline;
  ctx.fillRect(7, 20, 18, 13);
  ctx.fillRect(4, 22, 5, 9);
  ctx.fillRect(23, 22, 5, 9);

  // Rib cage
  ctx.fillStyle = bone;
  ctx.fillRect(9, 21, 14, 10);
  ctx.fillRect(6, 23, 3, 6);
  ctx.fillRect(23, 23, 3, 6);

  // Ribs
  ctx.fillStyle = shade;
  ctx.fillRect(10, 23, 5, 2);
  ctx.fillRect(17, 23, 5, 2);
  ctx.fillRect(10, 27, 5, 2);
  ctx.fillRect(17, 27, 5, 2);

  // Spine
  ctx.fillStyle = bone;
  ctx.fillRect(15, 20, 2, 11);

  // Arms
  ctx.fillStyle = outline;
  ctx.fillRect(2, 24, 5, 9);
  ctx.fillRect(25, 24, 5, 9);

  ctx.fillStyle = bone;
  ctx.fillRect(3, 24, 3, 7);
  ctx.fillRect(26, 24, 3, 7);

  // Hands
  ctx.fillStyle = outline;
  ctx.fillRect(2, 31, 5, 3);
  ctx.fillRect(25, 31, 5, 3);

  ctx.fillStyle = bone;
  ctx.fillRect(3, 31, 3, 2);
  ctx.fillRect(26, 31, 3, 2);

  // Legs
  ctx.fillStyle = outline;
  ctx.fillRect(9, 31, 6, 8);
  ctx.fillRect(17, 31, 6, 8);

  ctx.fillStyle = bone;
  ctx.fillRect(10, 32, 4, 5);
  ctx.fillRect(18, 32, 4, 5);

  // Feet
  ctx.fillStyle = outline;
  ctx.fillRect(7, 37, 8, 3);
  ctx.fillRect(17, 37, 8, 3);

  ctx.fillStyle = bone;
  ctx.fillRect(9, 37, 5, 1);
  ctx.fillRect(18, 37, 5, 1);

  ctx.restore();
}



export function drawOrc(ctx, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 32, size / 32);

  // Colors
  const outline = "#263326";
  const skin = "#4d8b35";
  const skinShade = "#35652b";
  const armor = "#343a40";
  const armorShade = "#20272b";
  const leather = "#754321";
  const gold = "#d6a52e";
  const tusk = "#f5edcf";

  // Left ear
  ctx.fillStyle = skinShade;
  ctx.beginPath();
  ctx.moveTo(7, 12);
  ctx.lineTo(0, 8);
  ctx.lineTo(5, 19);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Right ear
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.moveTo(25, 12);
  ctx.lineTo(32, 8);
  ctx.lineTo(27, 19);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Body / armor
  ctx.fillStyle = armorShade;
  ctx.fillRect(8, 20, 16, 15);

  ctx.fillStyle = armor;
  ctx.beginPath();
  ctx.moveTo(9, 21);
  ctx.lineTo(23, 21);
  ctx.lineTo(26, 35);
  ctx.lineTo(6, 35);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.stroke();

  // Shoulder armor
  ctx.fillStyle = "#59636b";
  ctx.fillRect(5, 21, 6, 5);
  ctx.fillRect(21, 21, 6, 5);

  // Armor details
  ctx.fillStyle = gold;
  ctx.fillRect(14, 25, 4, 3);
  ctx.fillRect(10, 31, 12, 1);

  // Belt
  ctx.fillStyle = leather;
  ctx.fillRect(8, 29, 16, 4);

  // Belt buckle
  ctx.fillStyle = gold;
  ctx.fillRect(14, 29, 4, 4);

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(6, 3, 20, 21, 5);
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Forehead shading
  ctx.fillStyle = "#609c43";
  ctx.fillRect(10, 5, 12, 3);

  // Eyebrows
  ctx.fillStyle = skinShade;
  ctx.fillRect(9, 10, 6, 3);
  ctx.fillRect(18, 10, 6, 3);

  // Eyes
  ctx.fillStyle = "#f4e8c9";
  ctx.fillRect(10, 13, 5, 3);
  ctx.fillRect(18, 13, 5, 3);

  ctx.fillStyle = "#9b2929";
  ctx.fillRect(12, 13, 2, 3);
  ctx.fillRect(19, 13, 2, 3);

  // Nose
  ctx.fillStyle = skinShade;
  ctx.fillRect(15, 15, 3, 4);

  // Mouth
  ctx.fillStyle = "#30251e";
  ctx.fillRect(11, 19, 10, 3);

  // Tusks
  ctx.fillStyle = tusk;
  ctx.beginPath();
  ctx.moveTo(11, 20);
  ctx.lineTo(14, 20);
  ctx.lineTo(13, 25);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(18, 20);
  ctx.lineTo(21, 20);
  ctx.lineTo(19, 25);
  ctx.closePath();
  ctx.fill();

  // Restore drawing settings
  ctx.restore();
}
