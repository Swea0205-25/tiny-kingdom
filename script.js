/**
 * G0076 — Tiny Kingdom
 * Phase 2: Functional Main Menu, Level Selection, Instructions, and Web Audio Sound Settings.
 */

const WORLD_WIDTH = 1280;
const WORLD_HEIGHT = 720;
const STORAGE_KEY_SETTINGS = "tinyKingdom_g0076_settings";
const STORAGE_KEY_PROGRESS = "tinyKingdom_g0076_progress";

const LEVEL_PREVIEWS = [
  {
    id: 0,
    name: "Emerald Valley",
    difficulty: "Beginner",
    zones: 8,
    description: "Sunlit meadows split by a winding creek with rich starter timber and farmland.",
    swatch: "linear-gradient(135deg, #4b8f4c 0%, #72b356 50%, #3b8ec2 100%)",
  },
  {
    id: 1,
    name: "Twin Rivers",
    difficulty: "Intermediate",
    zones: 10,
    description: "Two rushing rivers divide fortified bridges, stone quarries, and lucrative gold veins.",
    swatch: "linear-gradient(135deg, #2d6a4f 0%, #3b8ec2 45%, #6b7280 100%)",
  },
  {
    id: 2,
    name: "Highland Crown",
    difficulty: "Expert",
    zones: 12,
    description: "Rugged alpine passes guard ancient mines surrounding a grand highland valley.",
    swatch: "linear-gradient(135deg, #475569 0%, #659956 55%, #b45309 100%)",
  },
];

/* ------------------ Sound Engine (Web Audio API) ------------------ */
const soundEngine = {
  ctx: null,
  ambientGain: null,
  ambientOscA: null,
  ambientOscB: null,
  settings: {
    enabled: true,
    sfxVolume: 0.75,
    ambientEnabled: true,
    ambientVolume: 0.35,
  },

  loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_SETTINGS) || "null");
      if (saved && typeof saved === "object") {
        this.settings = { ...this.settings, ...saved };
      }
    } catch (_) {
      // Ignore storage errors
    }
  },

  saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(this.settings));
    } catch (_) {
      // Ignore storage errors
    }
  },

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  syncAmbient() {
    const shouldPlay = this.settings.enabled && this.settings.ambientEnabled && this.settings.ambientVolume > 0;
    if (!shouldPlay) {
      if (this.ambientGain && this.ctx) {
        this.ambientGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
      }
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (!this.ambientGain) {
      const gain = ctx.createGain();
      gain.gain.value = 0;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;

      const oscA = ctx.createOscillator();
      oscA.type = "sine";
      oscA.frequency.value = 146.83; // D3 gentle drone

      const oscB = ctx.createOscillator();
      oscB.type = "triangle";
      oscB.frequency.value = 220.0; // A3 soft fifth

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      oscA.start();
      oscB.start();

      this.ambientGain = gain;
      this.ambientOscA = oscA;
      this.ambientOscB = oscB;
    }
    this.ambientGain.gain.setTargetAtTime(this.settings.ambientVolume * 0.06, ctx.currentTime, 0.25);
  },

  playTone(freq, duration = 0.12, type = "triangle", volume = 0.2, delay = 0) {
    if (!this.settings.enabled || this.settings.sfxVolume <= 0) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume * this.settings.sfxVolume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  },

  playClick() {
    this.playTone(540, 0.08, "triangle", 0.16);
    this.playTone(720, 0.05, "sine", 0.09, 0.02);
  },

  playTestChime() {
    this.playTone(523.25, 0.18, "triangle", 0.18, 0);
    this.playTone(659.25, 0.18, "triangle", 0.18, 0.08);
    this.playTone(783.99, 0.28, "triangle", 0.2, 0.16);
  },
};

/* ------------------ Game State ------------------ */
const state = {
  screen: "menu",
  selectedLevelId: 0,
  lastTime: 0,
  elapsed: 0,
  progress: {},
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
  hud: document.getElementById("hud"),
  mainMenu: document.getElementById("main-menu"),
  menuSelectedLevel: document.getElementById("menu-selected-level"),
  levelGrid: document.getElementById("level-grid"),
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
  toggleMasterSound: document.getElementById("toggle-master-sound"),
  toggleAmbient: document.getElementById("toggle-ambient"),
  sliderSfx: document.getElementById("slider-sfx"),
  sliderAmbient: document.getElementById("slider-ambient"),
  sfxLabel: document.getElementById("sfx-volume-label"),
  ambientLabel: document.getElementById("ambient-volume-label"),
};

const ctx = dom.canvas.getContext("2d");

function loadProgress() {
  try {
    state.progress = JSON.parse(localStorage.getItem(STORAGE_KEY_PROGRESS) || "{}");
  } catch (_) {
    state.progress = {};
  }
}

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
  const lvl = LEVEL_PREVIEWS[state.selectedLevelId] || LEVEL_PREVIEWS[0];
  dom.levelName.textContent = lvl.name;
  dom.territoryLabel.textContent = `1 / ${lvl.zones} Zones`;
  dom.territoryFill.style.width = `${(1 / lvl.zones) * 100}%`;
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("hidden");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
}

function renderLevelCards() {
  dom.levelGrid.innerHTML = "";
  LEVEL_PREVIEWS.forEach((lvl) => {
    const stars = state.progress[lvl.id]?.stars || 0;
    const card = document.createElement("button");
    card.type = "button";
    card.className = `level-card ${lvl.id === state.selectedLevelId ? "selected" : ""}`;
    card.innerHTML = `
      <div class="level-swatch" style="background: ${lvl.swatch}">
        <span>${lvl.difficulty}</span>
        <span>${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
      </div>
      <div class="level-name">${lvl.name}</div>
      <div class="level-desc">${lvl.description}</div>
      <div class="level-meta">
        <span>${lvl.zones} Resource Zones</span>
        <span>${lvl.id === state.selectedLevelId ? "Selected" : "Select →"}</span>
      </div>
    `;
    card.addEventListener("click", () => {
      soundEngine.playClick();
      state.selectedLevelId = lvl.id;
      dom.menuSelectedLevel.textContent = lvl.name;
      renderLevelCards();
      updateHUD();
      closeModal("modal-levels");
    });
    dom.levelGrid.appendChild(card);
  });
}

function syncSoundControls() {
  dom.toggleMasterSound.checked = soundEngine.settings.enabled;
  dom.toggleAmbient.checked = soundEngine.settings.ambientEnabled;
  dom.sliderSfx.value = Math.round(soundEngine.settings.sfxVolume * 100);
  dom.sliderAmbient.value = Math.round(soundEngine.settings.ambientVolume * 100);
  dom.sfxLabel.textContent = `${dom.sliderSfx.value}%`;
  dom.ambientLabel.textContent = `${dom.sliderAmbient.value}%`;
}

function startGame() {
  state.screen = "playing";
  dom.mainMenu.classList.add("hidden");
  dom.hud.classList.remove("hidden");
  updateHUD();
  requestAnimationFrame(resizeCanvas);
  soundEngine.syncAmbient();
}

function returnToMenu() {
  state.screen = "menu";
  dom.hud.classList.add("hidden");
  dom.mainMenu.classList.remove("hidden");
  requestAnimationFrame(resizeCanvas);
}

function bindMenuEvents() {
  document.getElementById("btn-play").addEventListener("click", () => {
    soundEngine.playClick();
    startGame();
  });

  document.getElementById("btn-levels").addEventListener("click", () => {
    soundEngine.playClick();
    renderLevelCards();
    openModal("modal-levels");
  });

  document.getElementById("btn-instructions").addEventListener("click", () => {
    soundEngine.playClick();
    openModal("modal-instructions");
  });

  document.getElementById("btn-sound").addEventListener("click", () => {
    soundEngine.playClick();
    syncSoundControls();
    openModal("modal-sound");
  });

  document.getElementById("btn-hud-sound").addEventListener("click", () => {
    soundEngine.playClick();
    syncSoundControls();
    openModal("modal-sound");
  });

  document.getElementById("btn-hud-help").addEventListener("click", () => {
    soundEngine.playClick();
    openModal("modal-instructions");
  });

  document.getElementById("btn-hud-menu").addEventListener("click", () => {
    soundEngine.playClick();
    returnToMenu();
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      soundEngine.playClick();
      closeModal(btn.getAttribute("data-close"));
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        soundEngine.playClick();
        backdrop.classList.add("hidden");
      }
    });
  });

  dom.toggleMasterSound.addEventListener("change", () => {
    soundEngine.settings.enabled = dom.toggleMasterSound.checked;
    soundEngine.saveSettings();
    soundEngine.syncAmbient();
    soundEngine.playClick();
  });

  dom.toggleAmbient.addEventListener("change", () => {
    soundEngine.settings.ambientEnabled = dom.toggleAmbient.checked;
    soundEngine.saveSettings();
    soundEngine.syncAmbient();
    soundEngine.playClick();
  });

  dom.sliderSfx.addEventListener("input", () => {
    soundEngine.settings.sfxVolume = Number(dom.sliderSfx.value) / 100;
    dom.sfxLabel.textContent = `${dom.sliderSfx.value}%`;
    soundEngine.saveSettings();
  });

  dom.sliderAmbient.addEventListener("input", () => {
    soundEngine.settings.ambientVolume = Number(dom.sliderAmbient.value) / 100;
    dom.ambientLabel.textContent = `${dom.sliderAmbient.value}%`;
    soundEngine.saveSettings();
    soundEngine.syncAmbient();
  });

  document.getElementById("btn-test-sound").addEventListener("click", () => {
    soundEngine.playTestChime();
  });
}

function renderBackdropMap(t) {
  const { dpr, width, height, offsetX, offsetY, scale } = state.viewport;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.45, 80, width * 0.5, height * 0.5, Math.max(width, height) * 0.7);
  bgGrad.addColorStop(0, "#245573");
  bgGrad.addColorStop(1, "#122638");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);

  // Island parchment frame
  ctx.fillStyle = "#6ca853";
  ctx.beginPath();
  ctx.roundRect(26, 20, WORLD_WIDTH - 52, WORLD_HEIGHT - 40, 28);
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#e8d2a0";
  ctx.stroke();

  // Gentle river preview curve
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "#3b8ec2";
  ctx.lineWidth = 42;
  ctx.beginPath();
  ctx.moveTo(46, 560);
  ctx.bezierCurveTo(360, 440, 560, 620, 880, 320);
  ctx.bezierCurveTo(1040, 170, 1140, 210, 1236, 120);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 4;
  ctx.setLineDash([18, 28]);
  ctx.lineDashOffset = -t * 28;
  ctx.stroke();
  ctx.restore();

  const pulse = 1 + Math.sin(t * 2.4) * 0.04;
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

  if (state.screen === "playing") {
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "700 22px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(LEVEL_PREVIEWS[state.selectedLevelId].name, WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5 + 8);
  }

  ctx.restore();
}

function gameLoop(timestamp) {
  if (!state.lastTime) state.lastTime = timestamp;
  const dt = Math.min((timestamp - state.lastTime) / 1000, 0.05);
  state.lastTime = timestamp;
  state.elapsed += dt;

  renderBackdropMap(state.elapsed);
  requestAnimationFrame(gameLoop);
}

function init() {
  soundEngine.loadSettings();
  loadProgress();
  syncSoundControls();
  renderLevelCards();
  bindMenuEvents();
  resizeCanvas();
  updateHUD();
  window.addEventListener("resize", resizeCanvas);
  requestAnimationFrame(gameLoop);
}

init();
