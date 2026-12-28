import { keys } from "./system.js";
import { gameState } from "./map.js";
import { hero, zombie, SWING_DURATION } from "./constructs.js";

// Hero swings sword
export function heroSwing(dt) {
  const isSwinging =
    hero.aframeU > 0 ||
    hero.aframeR > 0 ||
    hero.aframeD > 0 ||
    hero.aframeL > 0;

  if (hero.acool <= 0 && keys[" "] && !isSwinging) {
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

// Hero hits zombie
let alreadyHit = false;

export function zombieHit(mx, my) {
  const isSwinging =
    hero.aframeU > 0 ||
    hero.aframeR > 0 ||
    hero.aframeD > 0 ||
    hero.aframeL > 0;

  if (!isSwinging) {
    alreadyHit = false;
    return [mx, my];
  }

  if (alreadyHit || gameState.a !== 2) {
    return [mx, my];
  }

  const dx =
    (zombie.x + zombie.size / 2) -
    (hero.x + hero.size / 2);

  const dy =
    (zombie.y + zombie.size / 2) -
    (hero.y + hero.size / 2);

  if (
    hero.aframeU > 0 &&
    dy < 0 &&
    Math.abs(dx) < 35 &&
    Math.abs(dy) < 55
  ) {
    zombie.health -= hero.damage;
    alreadyHit = true;
    my += 20;

  } else if (
    hero.aframeR > 0 &&
    dx > 0 &&
    Math.abs(dx) < 55 &&
    Math.abs(dy) < 35
  ) {
    zombie.health -= hero.damage;
    alreadyHit = true;
    mx += 20;

  } else if (
    hero.aframeD > 0 &&
    dy > 0 &&
    Math.abs(dx) < 35 &&
    Math.abs(dy) < 55
  ) {
    zombie.health -= hero.damage;
    alreadyHit = true;
    my -= 20;

  } else if (
    hero.aframeL > 0 &&
    dx < 0 &&
    Math.abs(dx) < 55 &&
    Math.abs(dy) < 35
  ) {
    zombie.health -= hero.damage;
    alreadyHit = true;
    mx -= 20;
  }

  if (zombie.health <= 0) {
    gameState.a = 0;
    hero.xp += 5;
  }

  return [mx, my];
}

// Zombie touches hero
export function zombieDamage(dx, dy) {
  if (
    gameState.a === 2 &&
    hero.iframe <= 0 &&
    Math.abs(zombie.x - hero.x) < 26 &&
    Math.abs(zombie.y - hero.y) < 26
  ) {
    hero.health -= zombie.damage;
    hero.iframe = 60;

    if (hero.y >= zombie.y) {
      dy += 20;
    } else if (zombie.y >= hero.y) {
      dy -= 20;
    }

    if (hero.x >= zombie.x) {
      dx += 20;
    } else if (zombie.x >= hero.x) {
      dx -= 20;
    }
  }

  return [dx, dy];
}