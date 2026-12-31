import { keys } from "./system.js";
import { gameState } from "./map.js";
import { hero, enemy, SWING_DURATION } from "./constructs.js";

// Hero swings sword
export function heroSwing(dt) {
  const isSwinging =
    hero.aframeU > 0 ||
    hero.aframeR > 0 ||
    hero.aframeD > 0 ||
    hero.aframeL > 0;

  if (hero.acool <= 0 && keys[" "] && !isSwinging && !keys["l"]) {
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

  // Activate special attack with Space + 1
  if (hero.a1cool <= 0 && keys["l"] && !is1Swinging) {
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



// Enemy touches hero
export function enemyHitsHero(dx, dy) {
  if (
    (gameState.object === 3 || gameState.object === 4) &&
    hero.iframe <= 0 &&
    Math.abs(enemy.x - hero.x) < 26 &&
    Math.abs(enemy.y - hero.y) < 26
  ) {
    hero.iframe = 60;
    if (enemy.type == "zombie") {
      hero.health -= enemy.zDamage;
      
    } else if (enemy.type == "skeleton") {
      hero.health -= enemy.sDamage;
      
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