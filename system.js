import { hero, zombie, chest } from "./constructs.js";
import { TILE, gameState } from "./map.js";

// Keyboard input
export const keys = {};

export const inputState = {
  menuOpen: false
};

window.addEventListener("keydown", e => {
  const key = e.key.toLowerCase();

  if (key === " " || key.startsWith("arrow")) {
    e.preventDefault();
  }

  if (key === "e" && !e.repeat) {
    inputState.menuOpen = !inputState.menuOpen;

    if (inputState.menuOpen) {
      for (let key in keys) {
        keys[key] = false;
      }
    }
  }

  keys[key] = true;
});

window.addEventListener("keyup", e => {
  keys[e.key.toLowerCase()] = false;
});

// Wall collision
export function hitsWall(nx, ny, size) {
  const points = [
    [nx, ny],
    [nx + size, ny],
    [nx, ny + size],
    [nx + size, ny + size]
  ];

  return points.some(([px, py]) => {
    const col = Math.floor(px / TILE);
    const row = Math.floor(py / TILE);

    return (
      gameState.currentRoom[row] &&
      gameState.currentRoom[row][col] === 1
    );
  });
}

// Open chest
export function openChest() {
  if (gameState.a !== 3 || chest.open) return;

  if (
    Math.abs(hero.x - chest.x) < 10 &&
    Math.abs(hero.y - chest.y) < 10
  ) {
    chest.open = true;

    const reward = Math.floor(Math.random() * 5);

    if (reward < 4) {
      hero.xp += reward;
      chest.rewardType = "gold";
    } else {
      hero.damage += 0.1;
      chest.rewardType = "sword";
    }
  }
}

// Level up
export function levelUp() {
  let xpNeeded = Math.floor(Math.sqrt(hero.level * 25));

  while (hero.xp >= xpNeeded) {
    hero.xp -= xpNeeded;
    hero.level += 1;
    hero.damage += 1;
    hero.maxHealth += 1;
    hero.health = hero.maxHealth;

    xpNeeded = Math.floor(Math.sqrt(hero.level * 25));
  }
}

// Enemy scaling
export function enemyScale() {
  zombie.speed = 1 + hero.time * 0.005;
  zombie.damage = 1 + Math.floor(hero.time / 60);
  zombie.maxHealth = 5 + Math.floor(hero.time / 30);
}

// HUD
export function drawHUD(ctx) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
  ctx.fillRect(10, 10, 145, 35);

  ctx.fillStyle = "#ffffff";
  ctx.font = "18px sans-serif";
  ctx.textAlign = "left";

  ctx.fillText(
    "Health: " + hero.health + "/" + hero.maxHealth,
    20,
    34
  );
}

// Menu
export function drawMenu(ctx, canvas) {
  if (!inputState.menuOpen) return;

  ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#302621";
  ctx.fillRect(170, 90, 300, 300);

  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 4;
  ctx.strokeRect(170, 90, 300, 300);

  ctx.fillStyle = "#facc15";
  ctx.font = "bold 32px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PAUSED", 320, 140);

  ctx.fillStyle = "white";
  ctx.font = "21px sans-serif";

  ctx.fillText("Level: " + hero.level, 320, 200);
  ctx.fillText("Damage: " + hero.damage, 320, 245);

  ctx.fillText(
    "Health: " + hero.health + "/" + hero.maxHealth,
    320,
    290
  );

  ctx.font = "15px sans-serif";
  ctx.fillText("Press e to resume", 320, 350);
}