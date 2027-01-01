import { keys, hitsWall } from "./system.js";
import { gameState } from "./map.js";
import { hero, enemy, SWING_DURATION } from "./constructs.js";

// Hero swings sword
export function heroSwing(dt) {
  const isSwinging =
    hero.aframeU > 0 ||
    hero.aframeR > 0 ||
    hero.aframeD > 0 ||
    hero.aframeL > 0;

  if (hero.acool <= 0 && keys[" "] && !isSwinging && !keys["m"]) {
    if (keys["w"]) hero.aframeU = SWING_DURATION;
    else if (keys["d"]) hero.aframeR = SWING_DURATION;
    else if (keys["s"]) hero.aframeD = SWING_DURATION;
    else if (keys["a"]) hero.aframeL = SWING_DURATION;
    else hero.aframeU = SWING_DURATION;

    hero.acool = 40;
  }

  if (hero.aframeU > 0) hero.aframeU = Math.max(0, hero.aframeU - dt);
  if (hero.aframeR > 0) hero.aframeR = Math.max(0, hero.aframeR - dt);
  if (hero.aframeD > 0) hero.aframeD = Math.max(0, hero.aframeD - dt);
  if (hero.aframeL > 0) hero.aframeL = Math.max(0, hero.aframeL - dt);
}

// Hero hits enemy
let alreadyHit = false;


export function enemyHit(mx, my) {
  const normalSwing =
    hero.aframeU > 0 ||
    hero.aframeR > 0 ||
    hero.aframeD > 0 ||
    hero.aframeL > 0;

  const specialSwing =
    hero.a1frameU > 0 ||
    hero.a1frameR > 0 ||
    hero.a1frameD > 0 ||
    hero.a1frameL > 0;

  if (!normalSwing && !specialSwing) {
    alreadyHit = false;
    return [mx, my];
  }

  if (alreadyHit || gameState.object !== 3 && gameState.object !== 4) {
    return [mx, my];
  }

  const dx =
    (enemy.x + enemy.size / 2) -
    (hero.x + hero.size / 2);

  const dy =
    (enemy.y + enemy.size / 2) -
    (hero.y + hero.size / 2);

  let direction = "";

  if (hero.a1frameU > 0 && dy < 0 && Math.abs(dx) < 35 && Math.abs(dy) < 55) {
    direction = "U";
  } else if (hero.a1frameR > 0 && dx > 0 && Math.abs(dx) < 55 && Math.abs(dy) < 35) {
    direction = "R";
  } else if (hero.a1frameD > 0 && dy > 0 && Math.abs(dx) < 35 && Math.abs(dy) < 55) {
    direction = "D";
  } else if (hero.a1frameL > 0 && dx < 0 && Math.abs(dx) < 55 && Math.abs(dy) < 35) {
    direction = "L";
  } else if (hero.aframeU > 0 && dy < 0 && Math.abs(dx) < 35 && Math.abs(dy) < 55) {
    direction = "U";
  } else if (hero.aframeR > 0 && dx > 0 && Math.abs(dx) < 55 && Math.abs(dy) < 35) {
    direction = "R";
  } else if (hero.aframeD > 0 && dy > 0 && Math.abs(dx) < 35 && Math.abs(dy) < 55) {
    direction = "D";
  } else if (hero.aframeL > 0 && dx < 0 && Math.abs(dx) < 55 && Math.abs(dy) < 35) {
    direction = "L";
  }

  if (direction) {
    const damage = specialSwing ? hero.damage * 2 : hero.damage;

    enemy.cHealth -= damage;
    alreadyHit = true;

    if (direction === "U") my += 20;
    if (direction === "R") mx += 20;
    if (direction === "D") my -= 20;
    if (direction === "L") mx -= 20;
  }

  if (enemy.cHealth <= 0) {
    gameState.object = 0;
    hero.gold += 10;
  }

  return [mx, my];
}

export function a1(dt) {
  const is1Swinging =
  hero.a1frameU > 0 ||
  hero.a1frameR > 0 ||
  hero.a1frameD > 0 ||
  hero.a1frameL > 0;

  // Activate special attack with m
  if (hero.a1cool <= 0 && keys["m"] && !is1Swinging) {
    if (keys["w"]) hero.a1frameU = SWING_DURATION;
    else if (keys["d"]) hero.a1frameR = SWING_DURATION;
    else if (keys["s"]) hero.a1frameD = SWING_DURATION;
    else if (keys["a"]) hero.a1frameL = SWING_DURATION;
    else hero.a1frameU = SWING_DURATION;
    hero.a1cool = 100;
  }
  if (hero.a1frameU > 0) hero.a1frameU = Math.max(0, hero.a1frameU - dt);
  if (hero.a1frameR > 0) hero.a1frameR = Math.max(0, hero.a1frameR - dt);
  if (hero.a1frameD > 0) hero.a1frameD = Math.max(0, hero.a1frameD - dt);
  if (hero.a1frameL > 0) hero.a1frameL = Math.max(0, hero.a1frameL - dt);
}

// Crescent projectile slash

export function a2(dt) {
  const range = 100;
  const speed = 350;
  const hitRadius = 22;

  // Activate with comma
  if (keys[","] && hero.a2cool <= 0 && !hero.a2active) {
    let dx = 0;
    let dy = 0;

    if (keys["w"]) dy = -1;
    else if (keys["s"]) dy = 1;
    else if (keys["a"]) dx = -1;
    else if (keys["d"]) dx = 1;
    else dy = -1;

    hero.a2x = hero.x + hero.size / 2;
    hero.a2y = hero.y + hero.size / 2;
    hero.a2dx = dx;
    hero.a2dy = dy;
    hero.a2distance = 0;
    hero.a2angle = Math.atan2(dy, dx);

    hero.a2active = true;
    hero.a2cool = 100;
  }

  if (!hero.a2active) return;

  const movement = speed * dt;

  hero.a2x += hero.a2dx * movement;
  hero.a2y += hero.a2dy * movement;
  hero.a2distance += movement;

  // Check enemy collision
  if (
    (gameState.object === 3 || gameState.object === 4 || gameState.object === 5) &&
    Math.abs(hero.a2x - (enemy.x + enemy.size / 2)) < hitRadius + enemy.size / 2 &&
    Math.abs(hero.a2y - (enemy.y + enemy.size / 2)) < hitRadius + enemy.size / 2
  ) {
    enemy.cHealth -= hero.damage * 2;
    hero.a2active = false;

    if (enemy.cHealth <= 0) {
      gameState.object = 0;
      hero.gold += 10;
    }

    return;
  }

  // End projectile after 100 pixels
  if (hero.a2distance >= range) {
    hero.a2active = false;
  }
}


export function drawA2(ctx) {
  if (!hero.a2active) return;

  ctx.save();

  ctx.translate(hero.a2x, hero.a2y);
  ctx.rotate(hero.a2angle);

  // Glow
  ctx.shadowColor = "#67e8f9";
  ctx.shadowBlur = 25;

  // Crescent shape
  ctx.beginPath();
  ctx.arc(0, 0, 42, -1.2, 1.2);
  ctx.arc(20, 0, 32, 1.1, -1.1, true);
  ctx.closePath();

  const gradient = ctx.createLinearGradient(-12, 0, 15, 0);
  gradient.addColorStop(0, "#38bdf8");
  gradient.addColorStop(0.5, "#e0faff");
  gradient.addColorStop(1, "#0284c7");

  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.restore();
}

export function a3(dt) {
  const range = 100;
  const speed = 700;
  const hitRadius = 22;

  // Activate with period
  if (keys["."] && hero.a3cool <= 0 && !hero.dashActive) {
    let dx = 0;
    let dy = 0;
    hero.iframe = Math.max(hero.iframe, 0.18 * 60);
    if (keys["w"]) dy = -1;
    else if (keys["s"]) dy = 1;
    else if (keys["a"]) dx = -1;
    else if (keys["d"]) dx = 1;
    else dy = -1;

    hero.dashDX = dx;
    hero.dashDY = dy;
    hero.dashDistance = 0;
    hero.dashActive = true;
    hero.a3cool = 100;
  }

  if (!hero.dashActive) return false;

  // Small movement steps prevent passing through walls or enemies
  const movement = Math.min(speed * dt, range - hero.dashDistance);
  const steps = Math.ceil(movement / 5);
  const stepX = hero.dashDX * movement / steps;
  const stepY = hero.dashDY * movement / steps;

  for (let i = 0; i < steps; i++) {
    const nextX = hero.x + stepX;
    const nextY = hero.y + stepY;

    if (hitsWall(nextX, nextY, hero.size)) {
      hero.dashActive = false;
      return false;
    }

    hero.x = nextX;
    hero.y = nextY;
    hero.dashDistance += Math.sqrt(stepX ** 2 + stepY ** 2);

    // Hit an enemy
    if (
      [3, 4, 5].includes(gameState.object) &&
      Math.abs(hero.x - enemy.x) < hitRadius + enemy.size &&
      Math.abs(hero.y - enemy.y) < hitRadius + enemy.size
    ) {
      enemy.cHealth -= hero.damage * 2;
      hero.dashActive = false;

      if (enemy.cHealth <= 0) {
        gameState.object = 0;
        hero.gold += 10;
      }

      return false;
    }
  }

  if (hero.dashDistance >= range) {
    hero.dashActive = false;
  }

  return hero.dashActive;
}

// Enemy touches hero
export function enemyHitsHero(dx, dy) {
  if (
    [3, 4, 5].includes(gameState.object) &&
    hero.iframe <= 0 &&
    Math.abs(enemy.x - hero.x) < 26 &&
    Math.abs(enemy.y - hero.y) < 26
  ) {
    hero.iframe = 60;
    if (enemy.type == "zombie") {
      hero.health -= enemy.zDamage;
      
    } else if (enemy.type == "skeleton") {
      hero.health -= enemy.sDamage;
      
    } else if (enemy.type == "orc") {
      hero.health -= enemy.oDamage;
    }
    hero.iframe = 60;

    if (hero.y >= enemy.y) {
      dy += 20;
    } else if (enemy.y >= hero.y) {
      dy -= 20;
    }

    if (hero.x >= enemy.x) {
      dx += 20;
    } else if (enemy.x >= hero.x) {
      dx -= 20;
    }
  }

  return [dx, dy];
}