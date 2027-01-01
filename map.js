import { hero, enemy, chest } from "./constructs.js";

export const TILE = 40;

// 1 = Wall, 0 = Floor
export const ROOMS = [
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0],
    [0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
  ],
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
  ]
];

export const BIOMES = {
  0: {
    name: "jungle",
    floor: "#006400",
    wall: "#302621",
    border: "#1b4332"
  },
  1: {
    name: "desert",
    floor: "#E1A95F",
    wall: "#b5651d",
    border: "#8b4513"
  }
};

// Shared game state
export const gameState = {
  object: 0,
  currentBiome: 0,
  currentRoom: ROOMS[0]
};

export function applyBiomeStyle() {
  document.body.style.backgroundColor =
    BIOMES[gameState.currentBiome].floor;
}

// New room
export function pickNewRoom() {
  gameState.currentBiome = Math.floor(Math.random() * 2);
  gameState.currentRoom = ROOMS[gameState.currentBiome];

 const roll = Math.random();

if (hero.gold < 25) {
  // Before 25 gold: chest or zombie
  gameState.object = roll < 0.35 ? 2 : 3;

} else if (hero.gold < 50) {
  // 25–49 gold: chest, zombie, or skeleton
  if (roll < 0.30) {
    gameState.object = 2;
  } else if (roll < 0.65) {
    gameState.object = 3;
  } else {
    gameState.object = 4;
  }

} else {
  // 50+ gold: all four
  if (roll < 0.25) {
    gameState.object = 2;
  } else if (roll < 0.50) {
    gameState.object = 3;
  } else if (roll < 0.75) {
    gameState.object = 4;
  } else {
    gameState.object = 5;
  }
}

  applyBiomeStyle();

  chest.open = false;
  chest.rewardType = "";
  enemy.x = 320;
  enemy.y = 270;

  if (gameState.object === 3) {
    enemy.type = "zombie";
    enemy.cHealth = enemy.zMaxHealth;
  } else if (gameState.object === 4) {
    enemy.type = "skeleton";
    enemy.cHealth = enemy.sMaxHealth;
  } else if (gameState.object === 5) {
    enemy.type = "orc";
    enemy.cHealth = enemy.oMaxHealth;
  }
}