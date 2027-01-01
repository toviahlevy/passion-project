import {
  hero,
  enemy,
  chest,
  drawHero,
  drawZombie,
  drawSkeleton,
  drawOrc,
  drawChest
} from "./constructs.js";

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
  enemyScale,
  drawHUD,
  drawMenu
} from "./system.js";

import {
  heroSwing,
  enemyHit,
  enemyHitsHero,
  a1,
  a2,
  drawA2,
  a3
} from "./combat.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
console.log("GAME STARTED");

applyBiomeStyle();

// Update game using elapsed time
function update(dt) {
  const frameScale = dt * 60;

  hero.acool -= frameScale;
  hero.iframe -= frameScale;
  hero.a1cool -= frameScale;
  hero.a2cool -= frameScale;
  hero.a3cool -= frameScale;


  enemyScale();

  heroSwing(dt);
  a1(dt);
  a2(dt);
  a3(dt);
  openChest();

  let dx = 0;
  let dy = 0;

  if (!hero.dashActive) {
    if (keys["w"]) dy -= hero.speed * frameScale;
    if (keys["s"]) dy += hero.speed * frameScale;
    if (keys["a"]) dx -= hero.speed * frameScale;
    if (keys["d"]) dx += hero.speed * frameScale;

    if (dx !== 0 && dy !== 0) {
      dx *= 0.7071;
      dy *= 0.7071;
    }
  }

  let mx = 0;
  let my = 0;

  if (gameState.object === 3) {
    
    if (hero.x > enemy.x) {
      mx += enemy.zSpeed * frameScale;
    } else if (hero.x < enemy.x) {
      mx -= enemy.zSpeed * frameScale;
    }

    if (hero.y > enemy.y) {
      my += enemy.zSpeed * frameScale;
    } else if (hero.y < enemy.y) {
      my -= enemy.zSpeed * frameScale;
    }
  } else if (gameState.object === 4) {
    if (hero.x > enemy.x) {
      mx += enemy.sSpeed * frameScale;
    } else if (hero.x < enemy.x) {
      mx -= enemy.sSpeed * frameScale;
    }

    if (hero.y > enemy.y) {
      my += enemy.sSpeed * frameScale;
    } else if (hero.y < enemy.y) {
      my -= enemy.sSpeed * frameScale;
    }
  } else if (gameState.object === 5) {
      if (hero.x > enemy.x) {
        mx += enemy.oSpeed * frameScale;
      } else if (hero.x < enemy.x) {
        mx -= enemy.oSpeed * frameScale;
      }

      if (hero.y > enemy.y) {
        my += enemy.oSpeed * frameScale;
      } else if (hero.y < enemy.y) {
        my -= enemy.oSpeed * frameScale;
      }
    }
  [mx, my] = enemyHit(mx, my);
  [dx, dy] = enemyHitsHero(dx, dy);

  // Hero movement
  if (!hitsWall(hero.x + dx, hero.y, hero.size)) {
    hero.x += dx;
  }

  if (!hitsWall(hero.x, hero.y + dy, hero.size)) {
    hero.y += dy;
  }

  // enemy movement
  if (!hitsWall(enemy.x + mx, enemy.y, enemy.size)) {
    enemy.x += mx;
  }

  if (!hitsWall(enemy.x, enemy.y + my, enemy.size)) {
    enemy.y += my;
  }

  // Room transitions
  let changedRoom = false;

  if (hero.x < 0) {
    hero.x = canvas.width - hero.size - 2;
    changedRoom = true;
  } else if (hero.x + hero.size > canvas.width) {
    hero.x = 2;
    changedRoom = true;
  } else if (hero.y < 0) {
    hero.y = canvas.height - hero.size - 2;
    changedRoom = true;
  } else if (hero.y + hero.size > canvas.height) {
    hero.y = 2;
    changedRoom = true;
  }

  if (changedRoom) {
    pickNewRoom();
    enemyScale();
    if (enemy.type === "skeleton") {
      enemy.cHealth = enemy.sMaxHealth;
    } else if (enemy.type === "orc") {
      enemy.cHealth = enemy.oMaxHealth;
    } else {
      enemy.cHealth = enemy.zMaxHealth;
    }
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

  drawHero(ctx, hero.x, hero.y, hero.size);

  

  if (gameState.object === 2) {
    drawChest(ctx, chest.x, chest.y, chest.size);
  }
  if (gameState.object === 3) {
    drawZombie(ctx, enemy.x, enemy.y, 26);
  }
  if (gameState.object === 4) {
    drawSkeleton(ctx, enemy.x, enemy.y, 26);
  }
  if (gameState.object === 5) {
    drawOrc(ctx, enemy.x, enemy.y, 30);
  }

  drawHUD(ctx);
  drawMenu(ctx, canvas);
  drawA2(ctx);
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
    canvas.height / 2 - 25
  );

    ctx.font = "bold 24px sans-serif";

    ctx.fillText(
      "You got " + hero.gold + " gold",
      canvas.width / 2,
      canvas.height / 2 + 20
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