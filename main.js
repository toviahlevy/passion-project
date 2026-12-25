
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const TILE = 40;
let a = 0;
let b = 0;
let c = 0;
let d = 0;
let menuOpen = false;

// 1 = Wall, 0 = Floor
const ROOMS = [
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,a,0,0,0,1,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0],
    [0,0,0,1,0,0,0,0,0,0,b,0,0,0,0,0],
    [0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0],
    [0,0,0,d,0,0,0,0,0,0,0,0,0,1,0,0],
    [0,0,0,0,0,0,0,c,0,0,0,0,0,0,0,0],
    [0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  ],
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,b,a,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,c,d,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  ]
];

const BIOMES = {
  0: { name: "jungle", floor: "#006400", wall: "#302621", border: "#1b4332" },
  1: { name: "desert", floor: "#E1A95F", wall: "#b5651d", border: "#8b4513" }
};

let currentBiome = 0;
let currentRoom = ROOMS[currentBiome];

function applyBiomeStyle() {
  document.body.style.backgroundColor = BIOMES[currentBiome].floor;
}
applyBiomeStyle();

// Hero
const hero = {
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
const zombie = {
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
const chest = {
  x: 200,
  y: 200,
  size: 30,
  speed: 0,
  color: "#895129",
  open: false,
  rewardType: ""
};

const keys = {};

window.addEventListener("keydown", e => {
  if (e.key.toLowerCase() === "e" && !e.repeat) {
    menuOpen = !menuOpen;

    if (menuOpen) {
      for (let key in keys) {
        keys[key] = false;
      }
    }
  }

  keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", e => {
  keys[e.key.toLowerCase()] = false;
});

// Wall collision
function hitsWall(nx, ny, size) {
  const points = [
    [nx, ny],
    [nx + size, ny],
    [nx, ny + size],
    [nx + size, ny + size]
  ];

  return points.some(([px, py]) => {
    const col = Math.floor(px / TILE);
    const row = Math.floor(py / TILE);
    return currentRoom[row] && currentRoom[row][col] === 1;
  });
}

// New room
function pickNewRoom() {
  currentBiome = Math.floor(Math.random() * 2);
  currentRoom = ROOMS[currentBiome];

  a = Math.floor(Math.random() * 2 + 2);
  b = Math.floor(Math.random() * 2 + 2);
  c = Math.floor(Math.random() * 2 + 2);
  d = Math.floor(Math.random() * 2 + 2);

  applyBiomeStyle();
  chest.open = false;
  enemyScale();
  zombie.health = zombie.maxHealth;
}

// Draw hero
function drawHero(x, y, size) {
  ctx.fillStyle = "#15803d";
  ctx.beginPath();
  ctx.moveTo(x + size * 0.2, y + size * 0.1);
  ctx.lineTo(x - 4, y + size * 0.25);
  ctx.lineTo(x + size * 0.35, y + size * 0.3);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#16a34a";
  ctx.fillRect(x + 2, y + size * 0.5, size - 4, size * 0.5);

  ctx.fillStyle = "#78350f";
  ctx.fillRect(x + 2, y + size * 0.72, size - 4, 3);
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x + size / 2 - 2, y + size * 0.71, 4, 5);

  ctx.fillStyle = "#fed7aa";
  ctx.fillRect(x + 2, y + size * 0.18, size - 4, size * 0.36);

  ctx.fillStyle = "#facc15";
  ctx.fillRect(x + 1, y + size * 0.15, size - 2, size * 0.14);
  ctx.fillStyle = "#16a34a";
  ctx.fillRect(x + 2, y, size - 4, size * 0.18);

  ctx.fillStyle = "#1d4ed8";
  ctx.fillRect(x + size * 0.25, y + size * 0.34, 3, 3);
  ctx.fillRect(x + size * 0.62, y + size * 0.34, 3, 3);

  ctx.fillStyle = "#92400e";
  ctx.fillRect(x - 3, y + size * 0.5, 5, size * 0.42);
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 3, y + size * 0.5, 5, size * 0.42);

  let activeFrame = 0;
  let startAngle = 0;

  if (hero.aframeU > 0) { activeFrame = hero.aframeU; startAngle = -0.2; }
  else if (hero.aframeR > 0) { activeFrame = hero.aframeR; startAngle = 1.37; }
  else if (hero.aframeD > 0) { activeFrame = hero.aframeD; startAngle = 2.94; }
  else if (hero.aframeL > 0) { activeFrame = hero.aframeL; startAngle = -1.77; }

  if (activeFrame > 0) {
    const progress = 1 - activeFrame / 12;
    const angle = startAngle - progress * 2.7;

    const pivotX = x + size / 2;
    const pivotY = y + size / 2;
    const reach = 50;

    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, reach * 0.85, angle, startAngle);
    ctx.stroke();

    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(angle);

    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(0, -2, reach, 4);

    ctx.fillStyle = "#facc15";
    ctx.fillRect(6, -5, 3, 10);
    ctx.restore();
  } else {
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x + size, y + size * 0.22, 3, size * 0.45);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(x + size - 2, y + size * 0.65, 7, 3);
  }

  ctx.lineWidth = 1;
}

// Draw zombie
function drawZombie(x, y, size) {
  ctx.fillStyle = "#5c8d45";
  ctx.fillRect(x - 4, y + size * 0.45, size + 8, size * 0.22);

  ctx.fillStyle = "#4b5563";
  ctx.fillRect(x + 2, y + size * 0.45, size - 4, size * 0.55);

  ctx.fillStyle = "#76b041";
  ctx.fillRect(x, y, size, size * 0.55);

  ctx.fillStyle = "#dc2626";
  ctx.fillRect(x + size * 0.2, y + size * 0.18, 4, 4);
  ctx.fillRect(x + size * 0.65, y + size * 0.18, 4, 4);

  ctx.fillStyle = "#1f2937";
  ctx.fillRect(x + size * 0.25, y + size * 0.38, size * 0.5, 2);
}

// Draw chest
function drawChest(x, y, size) {
  if (chest.open) {
    ctx.fillStyle = "#3e1f0d";
    ctx.fillRect(x + 2, y + 9, size - 4, size - 11);

    if (chest.rewardType === "gold") {
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(x + 10, y + 19, 5, 0, Math.PI * 2);
      ctx.arc(x + 20, y + 22, 5, 0, Math.PI * 2);
      ctx.arc(x + 15, y + 15, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (chest.rewardType === "sword") {
      ctx.save();
      ctx.translate(x + size / 2, y + size / 2);
      ctx.rotate(-0.6);

      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(-2, -12, 4, 19);

      ctx.fillStyle = "#facc15";
      ctx.fillRect(-7, 5, 14, 4);
      ctx.fillRect(-2, 9, 4, 6);

      ctx.restore();
    }

    ctx.fillStyle = "#a0522d";
    ctx.fillRect(x - 2, y - 5, size + 4, 10);

    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 2, y - 5, size + 4, 10);

    ctx.fillStyle = "#8b4513";
    ctx.fillRect(x, y + 13, size, size - 13);

    ctx.strokeStyle = "#facc15";
    ctx.strokeRect(x, y + 13, size, size - 13);
  } else {
    const lidHeight = size * 0.42;

    ctx.fillStyle = "#8b4513";
    ctx.fillRect(x, y, size, size);

    ctx.fillStyle = "#a0522d";
    ctx.fillRect(x, y, size, lidHeight);

    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, size, size);

    ctx.fillStyle = "#eab308";
    ctx.fillRect(x + 3, y, 3, size);
    ctx.fillRect(x + size - 6, y, 3, size);

    ctx.fillStyle = "#3e1f0d";
    ctx.fillRect(x, y + lidHeight, size, 2);

    ctx.fillStyle = "#facc15";
    ctx.fillRect(x + size / 2 - 3, y + lidHeight - 3, 6, 8);
  }

  ctx.lineWidth = 1;
}

// Hero swings sword
function heroSwing(frameScale) {
  const isSwinging =
    hero.aframeU > 0 || hero.aframeR > 0 ||
    hero.aframeD > 0 || hero.aframeL > 0;

  if (hero.acool <= 0 && keys[" "] && !isSwinging) {
    if (keys["w"]) hero.aframeU = 12;
    else if (keys["d"]) hero.aframeR = 12;
    else if (keys["s"]) hero.aframeD = 12;
    else if (keys["a"]) hero.aframeL = 12;
    else hero.aframeU = 12;

    hero.acool = 40;
  }

  if (hero.aframeU > 0) hero.aframeU -= frameScale;
  if (hero.aframeR > 0) hero.aframeR -= frameScale;
  if (hero.aframeD > 0) hero.aframeD -= frameScale;
  if (hero.aframeL > 0) hero.aframeL -= frameScale;
}

// Hero hits zombie
let alreadyHit = false;

function zombieHit(mx, my) {
  const isSwinging =
    hero.aframeU > 0 ||
    hero.aframeR > 0 ||
    hero.aframeD > 0 ||
    hero.aframeL > 0;

  if (!isSwinging) {
    alreadyHit = false;
    return [mx, my];
  }

  if (alreadyHit || a != 2) return [mx, my];

  const dx = (zombie.x + zombie.size / 2) - (hero.x + hero.size / 2);
  const dy = (zombie.y + zombie.size / 2) - (hero.y + hero.size / 2);

  if (hero.aframeU > 0 && dy < 0 &&
      Math.abs(dx) < 35 && Math.abs(dy) < 55) {
    zombie.health -= hero.damage;
    alreadyHit = true;
    my += 20;
  } else if (hero.aframeR > 0 && dx > 0 &&
      Math.abs(dx) < 55 && Math.abs(dy) < 35) {
    zombie.health -= hero.damage;
    alreadyHit = true;
    mx += 20;
  } else if (hero.aframeD > 0 && dy > 0 &&
      Math.abs(dx) < 35 && Math.abs(dy) < 55) {
    zombie.health -= hero.damage;
    alreadyHit = true;
    my -= 20;
  } else if (hero.aframeL > 0 && dx < 0 &&
      Math.abs(dx) < 55 && Math.abs(dy) < 35) {
    zombie.health -= hero.damage;
    alreadyHit = true;
    mx -= 20;
  }

  if (zombie.health <= 0) {
    a = 0;
    hero.xp += 5;
  }

  return [mx, my];
}

// Zombie touches hero
function zombieDamage(dx, dy) {
  if (a == 2 && hero.iframe <= 0 &&
      Math.abs(zombie.x - hero.x) < 26 &&
      Math.abs(zombie.y - hero.y) < 26) {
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

// Open chest
function openChest() {
  if (a !== 3 || chest.open) return;

  if (Math.abs(hero.x - chest.x) < 10 &&
      Math.abs(hero.y - chest.y) < 10) {
    chest.open = true;

    let reward = Math.floor(Math.random() * 5);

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
function levelUp() {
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
function enemyScale() {
  zombie.speed = 1 + hero.time * 0.005;
  zombie.damage = 1 + Math.floor(hero.time / 60);
  zombie.maxHealth = 5 + Math.floor(hero.time / 30);
}

// HUD
function drawHUD() {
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
function drawMenu() {
  if (!menuOpen) return;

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

// Update game using elapsed time
function update(dt) {
  const frameScale = dt * 60;

  // Timers
  hero.acool -= frameScale;
  hero.iframe -= frameScale;
  hero.time += dt;

  enemyScale();

  // Hero actions
  heroSwing(frameScale);
  openChest();
  levelUp();

  // Hero movement
  let dx = 0, dy = 0;

  if (keys["w"]) dy -= hero.speed * frameScale;
  if (keys["s"]) dy += hero.speed * frameScale;
  if (keys["a"]) dx -= hero.speed * frameScale;
  if (keys["d"]) dx += hero.speed * frameScale;

  if (dx !== 0 && dy !== 0) {
    dx *= 0.7071;
    dy *= 0.7071;
  }

  // Zombie movement
  let mx = 0, my = 0;

  if (a == 2) {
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

  if (!hitsWall(hero.x + dx, hero.y, hero.size)) hero.x += dx;
  if (!hitsWall(hero.x, hero.y + dy, hero.size)) hero.y += dy;

  if (!hitsWall(zombie.x + mx, zombie.y, zombie.size)) zombie.x += mx;
  if (!hitsWall(zombie.x, zombie.y + my, zombie.size)) zombie.y += my;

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
}

// Draw everything
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const theme = BIOMES[currentBiome];

  for (let r = 0; r < currentRoom.length; r++) {
    for (let c = 0; c < currentRoom[r].length; c++) {
      if (currentRoom[r][c] === 1) {
        ctx.fillStyle = theme.wall;
        ctx.fillRect(c * TILE, r * TILE, TILE, TILE);

        ctx.strokeStyle = theme.border;
        ctx.strokeRect(c * TILE, r * TILE, TILE, TILE);
      }
    }
  }

  drawHero(hero.x, hero.y, hero.size);

  if (a == 2) {
    drawZombie(zombie.x, zombie.y, zombie.size);
  }

  if (a == 3) {
    drawChest(chest.x, chest.y, chest.size);
  }

  drawHUD();
  drawMenu();
}

// Time-based game loop
let lastTime = 0;

function loop(timestamp) {
  if (hero.health <= 0) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ef4444";
    ctx.font = "bold 48px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);
    return;
  }

  let dt = lastTime === 0
    ? 1 / 60
    : (timestamp - lastTime) / 1000;

  // Avoid giant jumps after switching tabs
  dt = Math.min(dt, 0.05);

  lastTime = timestamp;

  if (!menuOpen) {
    update(dt);
  }

  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
