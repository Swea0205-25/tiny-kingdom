/**
 * G0076 — Tiny Kingdom
 * Single-screen 2D strategy game built with HTML5, CSS3, JavaScript and Canvas.
 * Phase 1: Core architecture, DPR canvas stage, game loop, and HUD scaffold.
 */

const WORLD_WIDTH = 1280;
const WORLD_HEIGHT = 720;

const state = {
  screen: "playing",
  lastTime: 0,
  elapsed: 0,
  resources: {
    wood: 0,
    stone: 0,
    food: 0,
    gold: 0,
  },
  viewport: {
    width: WORLD_WIDTH,
    height: WORLD_HEIGHT,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    dpr: 1,
  },
};

const dom = {
  canvas: document.getElementById("gameCanvas"),
  stage: document.getElementById("stage"),
  resWood: document.getElementById("res-wood"),
  resStone: document.getElementById("res-stone"),
  resFood: document.getElementById("res-food"),
  resGold: document.getElementById("res-gold"),
  rateWood: document.getElementById("rate-wood"),
  rateStone: document.getElementById("rate-stone"),
  rateFood: document.getElementById("rate-food"),
  rateGold: document.getElementById("rate-gold"),
  levelName: document.getElementById("hud-level-name"),
  territoryFill: document.getElementById("territory-fill"),
  territoryLabel: document.getElementById("territory-label"),
};

const ctx = dom.canvas.getContext("2d");

function resizeCanvas() {
  const rect = dom.stage.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.floor(rect.width));
  const h = Math.max(1, Math.floor(rect.height));

  dom.canvas.width = Math.floor(w * dpr);
  dom.canvas.height = Math.floor(h * dpr);
  dom.canvas.style.width = `${w}px`;
  dom.canvas.style.height = `${h}px`;

  const scale = Math.min(w / WORLD_WIDTH, h / WORLD_HEIGHT);
  state.viewport.width = w;
  state.viewport.height = h;
  state.viewport.scale = scale;
  state.viewport.offsetX = (w - WORLD_WIDTH * scale) * 0.5;
  state.viewport.offsetY = (h - WORLD_HEIGHT * scale) * 0.5;
  state.viewport.dpr = dpr;
}

function updateHUD() {
  dom.resWood.textContent = state.resources.wood;
  dom.resStone.textContent = state.resources.stone;
  dom.resFood.textContent = state.resources.food;
  dom.resGold.textContent = state.resources.gold;
}

function renderPlaceholderMap(t) {
  const { dpr, width, height, offsetX, offsetY, scale } = state.viewport;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Surrounding sea/backdrop
  const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.45, 80, width * 0.5, height * 0.5, Math.max(width, height) * 0.7);
  bgGrad.addColorStop(0, "#245573");
  bgGrad.addColorStop(1, "#122638");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);

  // Base parchment-framed grassland stage
  ctx.fillStyle = "#6ca853";
  ctx.beginPath();
  ctx.roundRect(26, 20, WORLD_WIDTH - 52, WORLD_HEIGHT - 40, 28);
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#e8d2a0";
  ctx.stroke();

  // Subtle grid lines for Phase 1 scaffold
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 80; x < WORLD_WIDTH - 40; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 24);
    ctx.lineTo(x, WORLD_HEIGHT - 24);
    ctx.stroke();
  }
  for (let y = 60; y < WORLD_HEIGHT - 24; y += 64) {
    ctx.beginPath();
    ctx.moveTo(28, y);
    ctx.lineTo(WORLD_WIDTH - 28, y);
    ctx.stroke();
  }

  // Soft pulsing center marker
  const pulse = 1 + Math.sin(t * 2.4) * 0.05;
  ctx.save();
  ctx.translate(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = "rgba(37, 99, 235, 0.18)";
  ctx.strokeStyle = "rgba(37, 99, 235, 0.85)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.font = "700 28px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("TINY KINGDOM", WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5 - 6);
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.font = "600 14px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("G0076 — Strategy Map Ready", WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5 + 22);

  ctx.restore();
}

function gameLoop(timestamp) {
  if (!state.lastTime) state.lastTime = timestamp;
  const dt = Math.min((timestamp - state.lastTime) / 1000, 0.05);
  state.lastTime = timestamp;
  state.elapsed += dt;

  renderPlaceholderMap(state.elapsed);
  requestAnimationFrame(gameLoop);
}

function init() {
  resizeCanvas();
  updateHUD();
  window.addEventListener("resize", resizeCanvas);
  requestAnimationFrame(gameLoop);
}

init();
