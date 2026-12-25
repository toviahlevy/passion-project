import { hero, zombie, chest } from "./constructs.js";

import {
  TILE,
  BIOMES,
  gameState,
  applyBiomeStyle,
  pickNewRoom
} from "./map.js";

import {
  keys,
  inputState,
  hitsWall,
  openChest,
  levelUp,
  enemyScale,
  drawHUD,
  drawMenu
} from "./system.js";

import {
  heroSwing,
  zombieHit,
  zombieDamage
} from "./combat.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

applyBiomeStyle();

// Update game using elapsed time
function update(dt) {
  const frameScale = dt * 60;

  hero.acool -= frameScale;
  hero.iframe -= frameScale;
  hero.time += dt;

  enemyScale();

  heroSwing(frameScale);
  openChest();
  levelUp();

  let dx = 0;
  let dy = 0;

  if (keys["w"]) dy -= hero.speed * frameScale;
  if (keys["s"]) dy += hero.speed * frameScale;
  if (keys["a"]) dx -= hero.speed * frameScale;
  if (keys["d"]) dx += hero.speed * frameScale;

  if (dx !== 0 && dy !== 0) {
    dx *= 0.7071;
    dy *= 0.7071;
  }

  let mx = 0;
  let my = 0;

  if (gameState.a === 2) {
    if (hero.x > zombie.x) {
      mx += zombie.speed * frameScale;
    } else if (hero.x < zombie.x) {
      mx -= zombie.speed * frameScale;
    }

    if (hero.y > zombie.y) {
      my += zombie.speed * frameScale;
    } else if (hero.y < zombie.y) {
      my -= zombie.speed * frameScale;
    }
  }

  [mx, my] = zombieHit(mx, my);
  [dx, dy] = zombieDamage(dx, dy);

  // Hero movement and wall collision
  if (!hitsWall(hero.x + dx, hero.y, hero.size)) {
    hero.x += dx;
  }

  if (!hitsWall(hero.x, hero.y + dy, hero.size)) {
    hero.y += dy;
  }

  // Zombie movement and wall collision
  if (!hitsWall(zombie.x + mx, zombie.y, zombie.size)) {
    zombie.x += mx;
  }

  if (!hitsWall(zombie.x, zombie.y + my, zombie.size)) {
    zombie.y += my;
  }

  // Room transitions
  if (hero.x < 0) {
    hero.x = canvas.width - hero.size - 2;
    pickNewRoom();
  } else if (hero.x + hero.size > canvas.width) {
    hero.x = 2;
    pickNewRoom();
  } else if (hero.y < 0) {
    hero.y = canvas.height - hero.size - 2;
    pickNewRoom();
  } else if (hero.y + hero.size > canvas.height) {
    hero.y = 2;
    pickNewRoom();
  }

  // Refresh zombie stats after entering a new room
  // so its health matches its new maximum health.
  if (
    hero.x < 5 ||
    hero.x + hero.size > canvas.width - 5 ||
    hero.y < 5 ||
    hero.y + hero.size > canvas.height - 5
  ) {
    enemyScale();
    zombie.health = zombie.maxHealth;
  }
}

// Draw everything
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const theme = BIOMES[gameState.currentBiome];

  // Draw walls
  for (let r = 0; r < gameState.currentRoom.length; r++) {
    for (let c = 0; c < gameState.currentRoom[r].length; c++) {
      if (gameState.currentRoom[r][c] === 1) {
        ctx.fillStyle = theme.wall;
        ctx.fillRect(c * TILE, r * TILE, TILE, TILE);

        ctx.strokeStyle = theme.border;
        ctx.strokeRect(c * TILE, r * TILE, TILE, TILE);
      }
    }
  }

  // Draw characters and objects
  drawHero(ctx, hero.x, hero.y, hero.size);

  if (gameState.a === 2) {
    drawZombie(ctx, zombie.x, zombie.y, zombie.size);
  }

  if (gameState.a === 3) {
    drawChest(ctx, chest.x, chest.y, chest.size);
  }

  drawHUD(ctx);
  drawMenu(ctx, canvas);
}

// Game loop
let lastTime = 0;

function loop(timestamp) {
  if (hero.health <= 0) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ef4444";
    ctx.font = "bold 48px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      "GAME OVER",
      canvas.width / 2,
      canvas.height / 2
    );

    return;
  }

  let dt = lastTime === 0
    ? 1 / 60
    : (timestamp - lastTime) / 1000;

  dt = Math.min(dt, 0.05);
  lastTime = timestamp;

  if (!inputState.menuOpen) {
    update(dt);
  }

  draw();

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);