/**
 * G0076 — Tiny Kingdom
 * Phase 3: Beautiful single-screen 2D kingdom map with grassland, rivers,
 * bridges, forests, snow-capped mountains, castles, and resource-zone landmarks.
 */

const WORLD_WIDTH = 1280;
const WORLD_HEIGHT = 720;
const STORAGE_KEY_SETTINGS = "tinyKingdom_g0076_settings";
const STORAGE_KEY_PROGRESS = "tinyKingdom_g0076_progress";
const STORAGE_KEY_TUTORIAL = "tinyKingdom_g0076_tutorial_done";

const TUTORIAL_STEPS = [
  {
    id: "select",
    icon: "🎯",
    title: "Select a Resource Zone",
    text: "Click any highlighted zone on the map to inspect its resource type, income rate, and capture cost.",
    hint: "Goal: Click Oakwood Camp (or any glowing zone)",
    tag: "1. SELECT",
  },
  {
    id: "collect",
    icon: "✨",
    title: "Collect Resources",
    text: "Your castle and owned zones generate bonus bubbles over time. Click the golden Royal Tax bubble or the Collect button.",
    hint: "Goal: Collect Royal Tax from your castle (or press C)",
    tag: "2. COLLECT",
  },
  {
    id: "capture",
    icon: "🚩",
    title: "Capture a Territory",
    text: "With enough Wood, Stone, Food, and Gold, click Capture Zone in the bottom bar — or double-click an affordable zone!",
    hint: "Goal: Capture your first adjacent resource zone",
    tag: "3. CAPTURE",
  },
  {
    id: "expand",
    icon: "👑",
    title: "Expand Your Kingdom",
    text: "Captured zones expand your royal-blue borders and unlock new frontier routes! Claim every zone to win Emerald Valley.",
    hint: "Goal: Claim one more frontier zone or click Finish",
    tag: "4. EXPAND",
  },
];

const RESOURCE_KEYS = ["wood", "stone", "food", "gold"];
const RESOURCE_META = {
  wood: { label: "Wood", icon: "🌲", color: "#4ade80", site: "Lumber Mill" },
  stone: { label: "Stone", icon: "🪨", color: "#cbd5e1", site: "Stone Quarry" },
  food: { label: "Food", icon: "🌾", color: "#facc15", site: "Wheat Farm" },
  gold: { label: "Gold", icon: "🪙", color: "#fbbf24", site: "Gold Mine" },
};

const KINGDOM_COLOR = "#2563eb";
const KINGDOM_COLOR_LIGHT = "#60a5fa";
const KINGDOM_FILL = "rgba(37, 99, 235, 0.17)";
const KINGDOM_GLOW = "rgba(96, 165, 250, 0.38)";
const RIVAL_COLOR = "#dc2626";
const RIVAL_COLOR_LIGHT = "#f87171";
const TERRITORY_GRID = 8;

const LEVELS = [
  {
    id: 0,
    name: "Emerald Valley",
    difficulty: "Beginner",
    zonesCount: 8,
    description: "Sunlit meadows split by a winding creek with rich starter timber and farmland.",
    swatch: "linear-gradient(135deg, #4b8f4c 0%, #72b356 50%, #3b8ec2 100%)",
    objectives: [
      { id: "l1_all", label: "Claim all resource zones", type: "totalZones", target: 8 },
    ],
    castle: { x: 250, y: 390, name: "Highgarden Keep", radius: 132 },
    startingResources: { wood: 90, stone: 55, food: 75, gold: 80 },
    theme: { grassA: "#76b85a", grassB: "#63a349", grassLight: "#87c966", shore: "#e5d3a1" },
    rivers: [
      {
        width: 44,
        points: [
          [680, 12],
          [650, 160],
          [735, 315],
          [660, 470],
          [745, 620],
          [715, 712],
        ],
      },
    ],
    bridges: [
      { x: 695, y: 345, angle: 0.12 },
      { x: 696, y: 515, angle: -0.25 },
    ],
    hills: [
      { x: 280, y: 240, rx: 190, ry: 110 },
      { x: 990, y: 230, rx: 195, ry: 120 },
      { x: 460, y: 540, rx: 210, ry: 100 },
      { x: 1010, y: 525, rx: 175, ry: 105 },
    ],
    mountains: [
      { x: 120, y: 125, s: 1.05 },
      { x: 185, y: 98, s: 0.8 },
      { x: 95, y: 180, s: 0.72 },
      { x: 1095, y: 110, s: 1.15 },
      { x: 1165, y: 145, s: 0.9 },
      { x: 1030, y: 92, s: 0.72 },
      { x: 1150, y: 615, s: 0.92 },
    ],
    forestClusters: [
      { x: 350, y: 115, count: 14, r: 62 },
      { x: 120, y: 585, count: 16, r: 72 },
      { x: 520, y: 235, count: 11, r: 52 },
      { x: 855, y: 145, count: 13, r: 58 },
      { x: 875, y: 610, count: 14, r: 60 },
      { x: 1170, y: 365, count: 12, r: 54 },
    ],
    decorLandmarks: [
      { id: "z1", name: "Oakwood Camp", x: 210, y: 220, type: "wood", radius: 112, cost: { wood: 20, stone: 10, food: 15, gold: 20 }, yield: { wood: 3 }, captureBonus: { wood: 25, gold: 10 }, adjacentTo: ["castle", "z2", "z3"] },
      { id: "z2", name: "North Meadow", x: 470, y: 170, type: "food", radius: 114, cost: { wood: 35, stone: 15, food: 10, gold: 25 }, yield: { food: 3 }, captureBonus: { food: 30, gold: 12 }, adjacentTo: ["z1", "z3", "z6"] },
      { id: "z3", name: "Millbrook Fields", x: 465, y: 390, type: "food", radius: 116, cost: { wood: 25, stone: 10, food: 15, gold: 20 }, yield: { food: 4 }, captureBonus: { food: 28, wood: 10 }, adjacentTo: ["castle", "z1", "z2", "z5", "z6", "z7"] },
      { id: "z4", name: "Greyrock Quarry", x: 295, y: 565, type: "stone", radius: 112, cost: { wood: 30, stone: 10, food: 20, gold: 25 }, yield: { stone: 3 }, captureBonus: { stone: 28, gold: 12 }, adjacentTo: ["castle", "z5"] },
      { id: "z5", name: "Pinecrest Yard", x: 535, y: 560, type: "wood", radius: 114, cost: { wood: 25, stone: 25, food: 25, gold: 30 }, yield: { wood: 4 }, captureBonus: { wood: 35, stone: 12 }, adjacentTo: ["z3", "z4", "z7"] },
      { id: "z6", name: "Riverbend Quarry", x: 870, y: 310, type: "stone", radius: 118, cost: { wood: 55, stone: 30, food: 35, gold: 45 }, yield: { stone: 4 }, captureBonus: { stone: 38, gold: 18 }, adjacentTo: ["z2", "z3", "z7", "z8"] },
      { id: "z7", name: "Sunvale Granary", x: 910, y: 495, type: "food", radius: 118, cost: { wood: 50, stone: 40, food: 30, gold: 45 }, yield: { food: 5 }, captureBonus: { food: 42, gold: 18 }, adjacentTo: ["z3", "z5", "z6", "z8"] },
      { id: "z8", name: "Crownpeak Mine", x: 1085, y: 265, type: "gold", radius: 124, cost: { wood: 75, stone: 60, food: 55, gold: 65 }, yield: { gold: 5 }, captureBonus: { gold: 65, stone: 20 }, adjacentTo: ["z6", "z7"] },
    ],
  },
  {
    id: 1,
    name: "Twin Rivers",
    difficulty: "Intermediate",
    zonesCount: 11,
    timeLimit: 240,
    description: "Two rushing rivers guarded by patrolling sentinels, extra quarries, and lucrative gold veins.",
    swatch: "linear-gradient(135deg, #2d6a4f 0%, #3b8ec2 45%, #6b7280 100%)",
    castle: { x: 640, y: 365, name: "Riverwatch Citadel", radius: 128 },
    startingResources: { wood: 78, stone: 54, food: 68, gold: 70 },
    blockers: [
      { id: "b1", label: "River Raider", points: [[225, 225], [225, 505]], speed: 0.19, radius: 24, phase: 0.0 },
      { id: "b2", label: "East Sentinel", points: [[1055, 505], [1055, 225]], speed: 0.18, radius: 24, phase: 0.5 },
    ],
    objectives: [
      { id: "l2_gold", label: "Capture Amber Vein & Sunspire Mine", type: "zoneIds", zoneIds: ["t7", "t9"] },
      { id: "l2_stone", label: "Control 2 Stone Quarries", type: "zoneType", resourceType: "stone", target: 2 },
      { id: "l2_total", label: "Claim 9 of 11 zones", type: "totalZones", target: 9 },
    ],
    theme: { grassA: "#6aa85c", grassB: "#57924b", grassLight: "#7cb96b", shore: "#ded0a3" },
    rivers: [
      {
        width: 38,
        points: [
          [380, 12],
          [340, 190],
          [420, 380],
          [355, 550],
          [395, 712],
        ],
      },
      {
        width: 38,
        points: [
          [905, 12],
          [940, 175],
          [870, 370],
          [935, 550],
          [885, 712],
        ],
      },
    ],
    bridges: [
      { x: 384, y: 335, angle: 0.25 },
      { x: 380, y: 495, angle: -0.2 },
      { x: 896, y: 325, angle: -0.22 },
      { x: 904, y: 495, angle: 0.2 },
    ],
    hills: [
      { x: 640, y: 365, rx: 190, ry: 165 },
      { x: 185, y: 355, rx: 140, ry: 210 },
      { x: 1095, y: 355, rx: 145, ry: 210 },
    ],
    mountains: [
      { x: 110, y: 110, s: 1.05 },
      { x: 175, y: 88, s: 0.78 },
      { x: 1165, y: 112, s: 1.1 },
      { x: 1095, y: 92, s: 0.76 },
      { x: 115, y: 615, s: 0.9 },
      { x: 1170, y: 615, s: 0.95 },
    ],
    forestClusters: [
      { x: 645, y: 95, count: 14, r: 62 },
      { x: 635, y: 625, count: 15, r: 66 },
      { x: 205, y: 200, count: 11, r: 52 },
      { x: 1075, y: 205, count: 11, r: 52 },
      { x: 215, y: 505, count: 11, r: 52 },
      { x: 1065, y: 515, count: 11, r: 52 },
    ],
    decorLandmarks: [
      { id: "t1", name: "North Orchard", x: 545, y: 215, type: "food", radius: 108, cost: { wood: 25, stone: 10, food: 10, gold: 20 }, yield: { food: 3 }, captureBonus: { food: 26, gold: 10 }, adjacentTo: ["castle", "t2", "t5", "t6"] },
      { id: "t2", name: "Timber Crossing", x: 745, y: 215, type: "wood", radius: 108, cost: { wood: 20, stone: 15, food: 15, gold: 20 }, yield: { wood: 3 }, captureBonus: { wood: 28, gold: 10 }, adjacentTo: ["castle", "t1", "t8", "t9"] },
      { id: "t3", name: "Bridge Quarry", x: 550, y: 515, type: "stone", radius: 108, cost: { wood: 30, stone: 10, food: 20, gold: 25 }, yield: { stone: 3 }, captureBonus: { stone: 28, gold: 12 }, adjacentTo: ["castle", "t4", "t5", "t7"] },
      { id: "t4", name: "South Wheatland", x: 750, y: 515, type: "food", radius: 108, cost: { wood: 25, stone: 20, food: 15, gold: 25 }, yield: { food: 3 }, captureBonus: { food: 30, gold: 12 }, adjacentTo: ["castle", "t3", "t8", "t10"] },
      { id: "t5", name: "Westwood Mill", x: 210, y: 345, type: "wood", radius: 112, cost: { wood: 45, stone: 30, food: 30, gold: 40 }, yield: { wood: 4 }, captureBonus: { wood: 38, gold: 16 }, adjacentTo: ["t1", "t3", "t6", "t7"] },
      { id: "t6", name: "Westcliff Quarry", x: 195, y: 165, type: "stone", radius: 110, cost: { wood: 55, stone: 35, food: 35, gold: 45 }, yield: { stone: 4 }, captureBonus: { stone: 40, gold: 18 }, adjacentTo: ["t1", "t5"] },
      { id: "t7", name: "Amber Vein", x: 225, y: 545, type: "gold", radius: 114, cost: { wood: 70, stone: 55, food: 45, gold: 55 }, yield: { gold: 4 }, captureBonus: { gold: 60, stone: 18 }, adjacentTo: ["t3", "t5"] },
      { id: "t8", name: "Eastbank Quarry", x: 1065, y: 335, type: "stone", radius: 112, cost: { wood: 50, stone: 30, food: 35, gold: 45 }, yield: { stone: 4 }, captureBonus: { stone: 38, gold: 16 }, adjacentTo: ["t2", "t4", "t9", "t10"] },
      { id: "t9", name: "Sunspire Mine", x: 1085, y: 165, type: "gold", radius: 116, cost: { wood: 75, stone: 60, food: 50, gold: 60 }, yield: { gold: 5 }, captureBonus: { gold: 70, wood: 20 }, adjacentTo: ["t2", "t8"] },
      { id: "t10", name: "Redwood Grove", x: 1055, y: 545, type: "wood", radius: 112, cost: { wood: 55, stone: 45, food: 40, gold: 45 }, yield: { wood: 5 }, captureBonus: { wood: 45, gold: 20 }, adjacentTo: ["t4", "t8"] },
      { id: "t11", name: "Crosswind Farm", x: 640, y: 125, type: "food", radius: 106, cost: { wood: 32, stone: 20, food: 16, gold: 26 }, yield: { food: 4 }, captureBonus: { food: 34, wood: 14 }, adjacentTo: ["t1", "t2"] },
    ],
  },
  {
    id: 2,
    name: "Highland Crown",
    difficulty: "Hard",
    zonesCount: 12,
    timeLimit: 290,
    description: "Alpine passes, rival expansion, scarce supplies, and boulder-choked frontiers.",
    swatch: "linear-gradient(135deg, #475569 0%, #659956 55%, #b45309 100%)",
    castle: { x: 640, y: 535, name: "Crownspire Fortress", radius: 126 },
    rivalCastle: { x: 640, y: 175, name: "Ironfang Keep", radius: 102 },
    startingRivalZones: [],
    rivalInterval: 18,
    shortageInterval: 46,
    startingResources: { wood: 72, stone: 52, food: 60, gold: 64 },
    blockers: [
      { id: "b3_1", label: "Pass Guard", points: [[300, 355], [535, 355]], speed: 0.21, radius: 22, phase: 0.0 },
      { id: "b3_2", label: "Ridge Guard", points: [[980, 355], [745, 355]], speed: 0.2, radius: 22, phase: 0.4 },
    ],
    boulders: [
      { x: 385, y: 565, r: 24 },
      { x: 895, y: 565, r: 24 },
      { x: 640, y: 390, r: 20 },
      { x: 430, y: 210, r: 18 },
      { x: 850, y: 210, r: 18 },
    ],
    objectives: [
      { id: "l3_mines", label: "Seize both Crown Gold Mines", type: "zoneIds", zoneIds: ["h11", "h12"] },
      { id: "l3_dom", label: "Hold 9+ zones (ahead of rival)", type: "dominance", target: 9 },
    ],
    theme: { grassA: "#6e9e5b", grassB: "#5a864a", grassLight: "#82b46b", shore: "#d8ccb0" },
    rivers: [
      {
        width: 36,
        points: [
          [14, 290],
          [260, 260],
          [520, 340],
          [780, 240],
          [1040, 315],
          [1266, 265],
        ],
      },
    ],
    bridges: [
      { x: 350, y: 282, angle: 1.72 },
      { x: 640, y: 294, angle: 1.25 },
      { x: 960, y: 288, angle: 1.7 },
    ],
    hills: [
      { x: 640, y: 500, rx: 240, ry: 125 },
      { x: 310, y: 160, rx: 190, ry: 95 },
      { x: 970, y: 160, rx: 190, ry: 95 },
    ],
    mountains: [
      { x: 640, y: 102, s: 1.28 },
      { x: 560, y: 124, s: 0.96 },
      { x: 725, y: 122, s: 0.98 },
      { x: 105, y: 100, s: 1.05 },
      { x: 1175, y: 102, s: 1.08 },
      { x: 100, y: 600, s: 1.0 },
      { x: 1180, y: 600, s: 1.02 },
    ],
    forestClusters: [
      { x: 240, y: 420, count: 14, r: 58 },
      { x: 1045, y: 425, count: 14, r: 58 },
      { x: 430, y: 615, count: 12, r: 54 },
      { x: 855, y: 615, count: 12, r: 54 },
      { x: 320, y: 125, count: 10, r: 50 },
      { x: 965, y: 125, count: 10, r: 50 },
    ],
    decorLandmarks: [
      { id: "h1", name: "Valley Granary", x: 420, y: 460, type: "food", radius: 106, cost: { wood: 22, stone: 12, food: 12, gold: 18 }, yield: { food: 3 }, captureBonus: { food: 26, gold: 10 }, adjacentTo: ["castle", "h3", "h5"] },
      { id: "h2", name: "South Pinewood", x: 860, y: 460, type: "wood", radius: 106, cost: { wood: 20, stone: 15, food: 15, gold: 18 }, yield: { wood: 3 }, captureBonus: { wood: 28, gold: 10 }, adjacentTo: ["castle", "h4", "h6"] },
      { id: "h3", name: "Old Bridge Quarry", x: 505, y: 390, type: "stone", radius: 102, cost: { wood: 28, stone: 14, food: 20, gold: 24 }, yield: { stone: 3 }, captureBonus: { stone: 28, gold: 12 }, adjacentTo: ["castle", "h1", "h8"] },
      { id: "h4", name: "Terrace Farms", x: 775, y: 390, type: "food", radius: 102, cost: { wood: 28, stone: 18, food: 18, gold: 24 }, yield: { food: 4 }, captureBonus: { food: 30, gold: 12 }, adjacentTo: ["castle", "h2", "h9"] },
      { id: "h5", name: "Whispering Timber", x: 215, y: 515, type: "wood", radius: 112, cost: { wood: 40, stone: 28, food: 28, gold: 38 }, yield: { wood: 4 }, captureBonus: { wood: 36, gold: 15 }, adjacentTo: ["h1", "h7"] },
      { id: "h6", name: "Ironhill Quarry", x: 1065, y: 515, type: "stone", radius: 112, cost: { wood: 45, stone: 25, food: 30, gold: 40 }, yield: { stone: 4 }, captureBonus: { stone: 36, gold: 16 }, adjacentTo: ["h2", "h10"] },
      { id: "h7", name: "North Timber", x: 320, y: 190, type: "wood", radius: 108, cost: { wood: 50, stone: 38, food: 38, gold: 45 }, yield: { wood: 4 }, captureBonus: { wood: 42, gold: 18 }, adjacentTo: ["h5", "h8", "h11"] },
      { id: "h8", name: "Summit Quarry", x: 515, y: 210, type: "stone", radius: 106, cost: { wood: 55, stone: 35, food: 40, gold: 48 }, yield: { stone: 5 }, captureBonus: { stone: 45, gold: 20 }, adjacentTo: ["h3", "h7", "h9"] },
      { id: "h9", name: "Highland Quarry", x: 765, y: 205, type: "stone", radius: 106, cost: { wood: 55, stone: 35, food: 40, gold: 48 }, yield: { stone: 5 }, captureBonus: { stone: 45, gold: 20 }, adjacentTo: ["h4", "h8", "h10"] },
      { id: "h10", name: "Frost Meadow", x: 965, y: 185, type: "food", radius: 108, cost: { wood: 50, stone: 40, food: 32, gold: 45 }, yield: { food: 5 }, captureBonus: { food: 48, gold: 20 }, adjacentTo: ["h6", "h9", "h12"] },
      { id: "h11", name: "West Crown Mine", x: 165, y: 195, type: "gold", radius: 114, cost: { wood: 78, stone: 65, food: 58, gold: 65 }, yield: { gold: 5 }, captureBonus: { gold: 72, stone: 24 }, adjacentTo: ["h7"] },
      { id: "h12", name: "East Crown Mine", x: 1115, y: 195, type: "gold", radius: 114, cost: { wood: 78, stone: 65, food: 58, gold: 65 }, yield: { gold: 5 }, captureBonus: { gold: 72, wood: 24 }, adjacentTo: ["h10"] },
    ],
  },
  {
    id: 3,
    name: "Crownfall Dominion",
    difficulty: "Final",
    zonesCount: 14,
    timeLimit: 340,
    description: "The ultimate siege: enemy strongholds, 3 roaming patrols, resource shortages, and 14 contested zones.",
    swatch: "linear-gradient(135deg, #1e293b 0%, #991b1b 50%, #d97706 100%)",
    castle: { x: 170, y: 365, name: "Solstice Keep", radius: 120 },
    rivalCastle: { x: 1110, y: 365, name: "Obsidian Citadel", radius: 114 },
    startingRivalZones: ["c12", "c13"],
    rivalInterval: 15,
    shortageInterval: 44,
    startingResources: { wood: 70, stone: 50, food: 60, gold: 62 },
    theme: { grassA: "#638f55", grassB: "#4e7844", grassLight: "#76a664", shore: "#cbbd9c" },
    objectives: [
      { id: "l4_relics", label: "Capture Crown Relics (Heart, North, South)", type: "zoneIds", zoneIds: ["c5", "c8", "c10"] },
      { id: "l4_vault", label: "Claim the Dominion Vault", type: "zoneIds", zoneIds: ["c14"] },
      { id: "l4_dom", label: "Establish Dominance (11+ zones)", type: "dominance", target: 11 },
    ],
    blockers: [
      { id: "b4_1", label: "North Warden", points: [[465, 115], [815, 115]], speed: 0.22, radius: 22, phase: 0.1 },
      { id: "b4_2", label: "Bridge Knight", points: [[640, 235], [640, 495]], speed: 0.2, radius: 23, phase: 0.45 },
      { id: "b4_3", label: "South Warden", points: [[815, 615], [465, 615]], speed: 0.21, radius: 22, phase: 0.75 },
    ],
    boulders: [
      { x: 435, y: 365, r: 22 },
      { x: 845, y: 365, r: 22 },
      { x: 640, y: 150, r: 19 },
      { x: 640, y: 580, r: 19 },
    ],
    rivers: [
      {
        width: 36,
        points: [
          [495, 12],
          [455, 220],
          [520, 390],
          [460, 560],
          [500, 712],
        ],
      },
      {
        width: 36,
        points: [
          [785, 12],
          [825, 210],
          [760, 390],
          [820, 560],
          [780, 712],
        ],
      },
    ],
    bridges: [
      { x: 482, y: 245, angle: 0.18 },
      { x: 492, y: 495, angle: -0.2 },
      { x: 794, y: 245, angle: -0.18 },
      { x: 788, y: 495, angle: 0.2 },
    ],
    hills: [
      { x: 640, y: 365, rx: 165, ry: 210 },
      { x: 240, y: 220, rx: 140, ry: 110 },
      { x: 1040, y: 510, rx: 140, ry: 110 },
    ],
    mountains: [
      { x: 110, y: 100, s: 1.05 },
      { x: 1175, y: 100, s: 1.08 },
      { x: 105, y: 615, s: 1.02 },
      { x: 1175, y: 615, s: 1.02 },
    ],
    forestClusters: [
      { x: 300, y: 115, count: 12, r: 52 },
      { x: 305, y: 605, count: 12, r: 52 },
      { x: 975, y: 115, count: 12, r: 52 },
      { x: 975, y: 605, count: 12, r: 52 },
    ],
    decorLandmarks: [
      { id: "c1", name: "West Timber", x: 310, y: 225, type: "wood", radius: 104, cost: { wood: 20, stone: 12, food: 12, gold: 18 }, yield: { wood: 3 }, captureBonus: { wood: 28, gold: 10 }, adjacentTo: ["castle", "c2", "c3"] },
      { id: "c2", name: "Solstice Farm", x: 335, y: 365, type: "food", radius: 102, cost: { wood: 22, stone: 12, food: 10, gold: 18 }, yield: { food: 4 }, captureBonus: { food: 28, wood: 10 }, adjacentTo: ["castle", "c1", "c3", "c6"] },
      { id: "c3", name: "South Quarry", x: 310, y: 505, type: "stone", radius: 104, cost: { wood: 26, stone: 12, food: 16, gold: 22 }, yield: { stone: 3 }, captureBonus: { stone: 30, gold: 12 }, adjacentTo: ["castle", "c1", "c2", "c7"] },
      { id: "c4", name: "North Ford Mill", x: 565, y: 180, type: "wood", radius: 102, cost: { wood: 38, stone: 24, food: 24, gold: 32 }, yield: { wood: 4 }, captureBonus: { wood: 36, gold: 14 }, adjacentTo: ["c1", "c5", "c8"] },
      { id: "c5", name: "Crownheart Mine", x: 640, y: 265, type: "gold", radius: 106, cost: { wood: 55, stone: 42, food: 38, gold: 48 }, yield: { gold: 5 }, captureBonus: { gold: 60, stone: 18 }, adjacentTo: ["c4", "c6", "c8", "c9"] },
      { id: "c6", name: "Valecross Farm", x: 640, y: 365, type: "food", radius: 104, cost: { wood: 34, stone: 24, food: 20, gold: 30 }, yield: { food: 5 }, captureBonus: { food: 38, gold: 15 }, adjacentTo: ["c2", "c5", "c7", "c9", "c10"] },
      { id: "c7", name: "Ironbridge Quarry", x: 575, y: 530, type: "stone", radius: 102, cost: { wood: 40, stone: 25, food: 28, gold: 34 }, yield: { stone: 4 }, captureBonus: { stone: 38, gold: 16 }, adjacentTo: ["c3", "c6", "c10"] },
      { id: "c8", name: "Northern Relic", x: 725, y: 175, type: "gold", radius: 106, cost: { wood: 62, stone: 48, food: 42, gold: 52 }, yield: { gold: 5 }, captureBonus: { gold: 64, wood: 18 }, adjacentTo: ["c4", "c5", "c11"] },
      { id: "c9", name: "Central Bastion", x: 720, y: 305, type: "stone", radius: 100, cost: { wood: 46, stone: 30, food: 32, gold: 38 }, yield: { stone: 4 }, captureBonus: { stone: 40, gold: 16 }, adjacentTo: ["c5", "c6", "c11", "c12"] },
      { id: "c10", name: "Southern Relic", x: 715, y: 535, type: "gold", radius: 106, cost: { wood: 62, stone: 48, food: 42, gold: 52 }, yield: { gold: 5 }, captureBonus: { gold: 64, food: 20 }, adjacentTo: ["c6", "c7", "c13"] },
      { id: "c11", name: "Eastpine Yard", x: 965, y: 185, type: "wood", radius: 104, cost: { wood: 48, stone: 36, food: 34, gold: 42 }, yield: { wood: 5 }, captureBonus: { wood: 44, gold: 18 }, adjacentTo: ["c8", "c9", "c12", "c14"] },
      { id: "c12", name: "Obsidian Quarry", x: 950, y: 320, type: "stone", radius: 104, cost: { wood: 50, stone: 34, food: 36, gold: 42 }, yield: { stone: 5 }, captureBonus: { stone: 46, gold: 20 }, adjacentTo: ["c9", "c11", "c13", "c14"] },
      { id: "c13", name: "Dusk Granary", x: 955, y: 495, type: "food", radius: 104, cost: { wood: 46, stone: 34, food: 30, gold: 40 }, yield: { food: 5 }, captureBonus: { food: 46, gold: 20 }, adjacentTo: ["c10", "c12", "c14"] },
      { id: "c14", name: "Dominion Vault", x: 1085, y: 245, type: "gold", radius: 110, cost: { wood: 68, stone: 56, food: 48, gold: 58 }, yield: { gold: 6 }, captureBonus: { gold: 80, stone: 24 }, adjacentTo: ["c11", "c12", "c13"] },
    ],
  },
];

/* ------------------ Sound Engine (Web Audio API) ------------------ */
const soundEngine = {
  ctx: null,
  ambientGain: null,
  settings: {
    enabled: true,
    sfxVolume: 0.75,
    ambientEnabled: true,
    ambientVolume: 0.35,
  },

  loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_SETTINGS) || "null");
      if (saved && typeof saved === "object") this.settings = { ...this.settings, ...saved };
    } catch (_) {}
  },

  saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(this.settings));
    } catch (_) {}
  },

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    return this.ctx;
  },

  syncAmbient() {
    const shouldPlay = this.settings.enabled && this.settings.ambientEnabled && this.settings.ambientVolume > 0;
    if (!shouldPlay) {
      if (this.ambientGain && this.ctx) this.ambientGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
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
      oscA.frequency.value = 146.83;
      const oscB = ctx.createOscillator();
      oscB.type = "triangle";
      oscB.frequency.value = 220.0;
      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      oscA.start();
      oscB.start();
      this.ambientGain = gain;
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

  playCaptureStart() {
    this.playTone(330, 0.14, "sawtooth", 0.09, 0);
    this.playTone(440, 0.18, "triangle", 0.14, 0.06);
  },

  playCaptureComplete() {
    this.playTone(392.0, 0.18, "triangle", 0.18, 0);
    this.playTone(523.25, 0.2, "triangle", 0.2, 0.08);
    this.playTone(659.25, 0.22, "triangle", 0.2, 0.16);
    this.playTone(783.99, 0.36, "triangle", 0.22, 0.24);
  },

  playCollect() {
    this.playTone(660, 0.09, "sine", 0.16, 0);
    this.playTone(990, 0.16, "triangle", 0.18, 0.06);
  },

  playError() {
    this.playTone(190, 0.14, "sawtooth", 0.09, 0);
    this.playTone(155, 0.16, "sawtooth", 0.08, 0.08);
  },
};

/* ------------------ Deterministic PRNG ------------------ */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------ State ------------------ */
const state = {
  screen: "menu",
  selectedLevelId: 0,
  lastTime: 0,
  elapsed: 0,
  progress: {},
  resources: { wood: 0, stone: 0, food: 0, gold: 0 },
  rates: { wood: 2, stone: 1, food: 2, gold: 1 },
  incomeTimer: 0,
  totalGathered: 0,
  score: 0,
  zones: [],
  selectedId: null,
  hoveredId: null,
  castleTaxTimer: 0,
  castleTaxReady: false,
  runTime: 0,
  remainingTime: null,
  blockers: [],
  expansionWaves: [],
  clickRipples: [],
  shakeTime: 0,
  shakeStrength: 0,
  tutorial: {
    active: false,
    step: 0,
    completed: false,
    capturesDuringGuide: 0,
    doneSteps: { select: false, collect: false, capture: false, expand: false },
  },
  floatingTexts: [],
  particles: [],
  terrainCanvas: null,
  terrainLevelId: -1,
  territoryCanvas: null,
  territoryDirty: true,
  rivalTimer: 0,
  rivalTargetId: null,
  rivalProgress: 0,
  rivalTerritoryCanvas: null,
  rivalTerritoryDirty: true,
  shortageTimer: 0,
  activeShortage: null,
  toastText: "",
  toastTimer: 0,
  clouds: [
    { x: 180, y: 160, rx: 120, ry: 48, speed: 12 },
    { x: 760, y: 290, rx: 150, ry: 55, speed: 9 },
    { x: 460, y: 540, rx: 130, ry: 46, speed: 14 },
  ],
  birds: [
    { x: 240, y: 210, speed: 24, phase: 0.4 },
    { x: 265, y: 222, speed: 24, phase: 1.1 },
    { x: 920, y: 390, speed: 19, phase: 2.2 },
  ],
  viewport: { width: WORLD_WIDTH, height: WORLD_HEIGHT, scale: 1, offsetX: 0, offsetY: 0, dpr: 1 },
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
  hudTimer: document.getElementById("hud-timer"),
  hudScore: document.getElementById("hud-score"),
  territoryFill: document.getElementById("territory-fill"),
  territoryLabel: document.getElementById("territory-label"),
  inspector: document.getElementById("inspector"),
  inspectorIcon: document.getElementById("inspector-icon"),
  inspectorName: document.getElementById("inspector-name"),
  inspectorStatus: document.getElementById("inspector-status"),
  inspectorSubtitle: document.getElementById("inspector-subtitle"),
  inspectorCosts: document.getElementById("inspector-costs"),
  inspectorAction: document.getElementById("btn-inspector-action"),
  inspectorClose: document.getElementById("btn-inspector-close"),
  collectAllBtn: document.getElementById("btn-collect-all"),
  collectAllCount: document.getElementById("collect-all-count"),
  mapTooltip: document.getElementById("map-tooltip"),
  objectivesCard: document.getElementById("objectives-card"),
  objSummary: document.getElementById("obj-summary"),
  objList: document.getElementById("obj-list"),
  hudTutorialBtn: document.getElementById("btn-hud-tutorial"),
  tutorialCard: document.getElementById("tutorial-card"),
  tutorialBadge: document.getElementById("tutorial-step-badge"),
  tutorialDots: document.getElementById("tutorial-dots"),
  tutorialIcon: document.getElementById("tutorial-icon"),
  tutorialTitle: document.getElementById("tutorial-title"),
  tutorialText: document.getElementById("tutorial-text"),
  tutorialHint: document.getElementById("tutorial-hint"),
  tutorialChecklist: document.getElementById("tutorial-checklist"),
  tutorialPrev: document.getElementById("btn-tutorial-prev"),
  tutorialNext: document.getElementById("btn-tutorial-next"),
  tutorialSkip: document.getElementById("btn-tutorial-skip"),
  toggleMasterSound: document.getElementById("toggle-master-sound"),
  toggleAmbient: document.getElementById("toggle-ambient"),
  sliderSfx: document.getElementById("slider-sfx"),
  sliderAmbient: document.getElementById("slider-ambient"),
  sfxLabel: document.getElementById("sfx-volume-label"),
  ambientLabel: document.getElementById("ambient-volume-label"),
};

const ctx = dom.canvas.getContext("2d");

/* ------------------ Terrain Drawing Helpers ------------------ */
function traceSmoothCurve(c, pts) {
  if (pts.length < 2) return;
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
    const my = (pts[i][1] + pts[i + 1][1]) * 0.5;
    c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  const last = pts[pts.length - 1];
  c.lineTo(last[0], last[1]);
}

function drawTree(c, x, y, size, pine, rng) {
  // Shadow
  c.fillStyle = "rgba(18, 42, 18, 0.24)";
  c.beginPath();
  c.ellipse(x + 4, y + 6, size * 0.9, size * 0.48, 0, 0, Math.PI * 2);
  c.fill();

  // Trunk
  c.fillStyle = "#5c3d22";
  c.fillRect(x - size * 0.16, y - size * 0.2, size * 0.32, size * 0.58);

  if (pine) {
    const dark = rng() > 0.5 ? "#1f5a33" : "#26643a";
    const mid = rng() > 0.5 ? "#2f7c46" : "#37884c";
    for (let i = 0; i < 3; i++) {
      const w = size * (1.05 - i * 0.24);
      const baseY = y - size * (0.05 + i * 0.42);
      const topY = baseY - size * 0.95;
      c.fillStyle = i % 2 === 0 ? dark : mid;
      c.beginPath();
      c.moveTo(x, topY);
      c.lineTo(x + w, baseY);
      c.lineTo(x - w, baseY);
      c.closePath();
      c.fill();
    }
    c.fillStyle = "rgba(170, 232, 145, 0.24)";
    c.beginPath();
    c.moveTo(x, y - size * 1.84);
    c.lineTo(x - size * 0.45, y - size * 0.92);
    c.lineTo(x, y - size * 0.92);
    c.closePath();
    c.fill();
  } else {
    c.fillStyle = "#2b6e35";
    c.beginPath();
    c.arc(x, y - size * 0.65, size * 0.85, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#3f8d42";
    c.beginPath();
    c.arc(x - size * 0.22, y - size * 0.85, size * 0.58, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "rgba(178, 232, 128, 0.35)";
    c.beginPath();
    c.arc(x - size * 0.35, y - size * 1.0, size * 0.32, 0, Math.PI * 2);
    c.fill();
  }
}

function drawMountain(c, x, y, s) {
  const w = 66 * s;
  const h = 76 * s;
  // Ground shadow
  c.fillStyle = "rgba(19, 32, 24, 0.22)";
  c.beginPath();
  c.ellipse(x + 12 * s, y + 6 * s, w * 0.9, 18 * s, 0, 0, Math.PI * 2);
  c.fill();

  // Left sunlit slope
  c.fillStyle = "#8a99a8";
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x - w, y + 8 * s);
  c.lineTo(x + 6 * s, y + 12 * s);
  c.closePath();
  c.fill();

  // Right shaded slope
  c.fillStyle = "#566370";
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x + w, y + 8 * s);
  c.lineTo(x + 6 * s, y + 12 * s);
  c.closePath();
  c.fill();

  // Ridge highlight
  c.strokeStyle = "#cbd5e1";
  c.lineWidth = Math.max(1.5, 2 * s);
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x + 6 * s, y + 12 * s);
  c.stroke();

  // Snow cap
  c.fillStyle = "#f1f5f9";
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x - w * 0.38, y - h * 0.45);
  c.lineTo(x - w * 0.14, y - h * 0.54);
  c.lineTo(x + 2 * s, y - h * 0.42);
  c.lineTo(x + w * 0.18, y - h * 0.56);
  c.lineTo(x + w * 0.36, y - h * 0.45);
  c.closePath();
  c.fill();

  // Shaded snow right side
  c.fillStyle = "#cbd5e1";
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x + 2 * s, y - h * 0.42);
  c.lineTo(x + w * 0.18, y - h * 0.56);
  c.lineTo(x + w * 0.36, y - h * 0.45);
  c.closePath();
  c.fill();
}

function drawBoulderObstacle(c, x, y, r) {
  c.save();
  c.fillStyle = "rgba(15, 23, 42, 0.28)";
  c.beginPath();
  c.ellipse(x + 4, y + r * 0.45, r * 1.05, r * 0.48, 0, 0, Math.PI * 2);
  c.fill();

  c.fillStyle = "#64748b";
  c.strokeStyle = "#334155";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x - r, y + r * 0.25);
  c.lineTo(x - r * 0.65, y - r * 0.7);
  c.lineTo(x + r * 0.25, y - r * 0.85);
  c.lineTo(x + r, y - r * 0.15);
  c.lineTo(x + r * 0.72, y + r * 0.45);
  c.lineTo(x - r * 0.5, y + r * 0.52);
  c.closePath();
  c.fill();
  c.stroke();

  c.fillStyle = "rgba(226, 232, 240, 0.35)";
  c.beginPath();
  c.moveTo(x - r * 0.62, y - r * 0.62);
  c.lineTo(x + r * 0.18, y - r * 0.76);
  c.lineTo(x + r * 0.08, y - r * 0.15);
  c.lineTo(x - r * 0.45, y - r * 0.05);
  c.closePath();
  c.fill();
  c.restore();
}

function drawBridge(c, x, y, angle) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  // Shadow over water
  c.fillStyle = "rgba(8, 25, 42, 0.34)";
  c.fillRect(-38, -14, 76, 34);
  // Stone deck
  c.fillStyle = "#b8a88d";
  c.strokeStyle = "#6c5d46";
  c.lineWidth = 2;
  c.beginPath();
  c.roundRect(-36, -15, 72, 30, 5);
  c.fill();
  c.stroke();
  // Planks
  c.strokeStyle = "rgba(92, 74, 52, 0.42)";
  c.lineWidth = 1.5;
  for (let px = -26; px <= 26; px += 10) {
    c.beginPath();
    c.moveTo(px, -13);
    c.lineTo(px, 13);
    c.stroke();
  }
  // Stone parapets
  c.fillStyle = "#d6c9b2";
  c.fillRect(-38, -17, 76, 6);
  c.fillRect(-38, 11, 76, 6);
  c.restore();
}

function drawCompassRose(c, x, y) {
  c.save();
  c.translate(x, y);
  c.globalAlpha = 0.72;
  c.fillStyle = "rgba(20, 34, 48, 0.55)";
  c.strokeStyle = "#e8d2a0";
  c.lineWidth = 1.8;
  c.beginPath();
  c.arc(0, 0, 26, 0, Math.PI * 2);
  c.fill();
  c.stroke();

  c.fillStyle = "#f5d07a";
  c.beginPath();
  c.moveTo(0, -21);
  c.lineTo(6, 0);
  c.lineTo(0, -4);
  c.lineTo(-6, 0);
  c.closePath();
  c.fill();

  c.fillStyle = "#cbd5e1";
  c.beginPath();
  c.moveTo(0, 21);
  c.lineTo(6, 0);
  c.lineTo(0, 4);
  c.lineTo(-6, 0);
  c.closePath();
  c.fill();

  c.fillStyle = "#fff7d6";
  c.font = "700 9px 'Segoe UI', system-ui, sans-serif";
  c.textAlign = "center";
  c.fillText("N", 0, -29);
  c.restore();
}

function drawCastle(c, x, y, t, roofColor = KINGDOM_COLOR, isRival = false) {
  c.save();
  c.translate(x, y);
  const scale = isRival ? 0.88 : 1;
  c.scale(scale, scale);

  // Ground courtyard shadow
  c.fillStyle = "rgba(18, 36, 18, 0.28)";
  c.beginPath();
  c.ellipse(3, 24, 52, 22, 0, 0, Math.PI * 2);
  c.fill();

  // Courtyard cobble pad
  c.fillStyle = "#cfc3ad";
  c.strokeStyle = "#8a7d65";
  c.lineWidth = 2;
  c.beginPath();
  c.ellipse(0, 18, 46, 18, 0, 0, Math.PI * 2);
  c.fill();
  c.stroke();

  // Outer curtain wall
  c.fillStyle = "#e2e8f0";
  c.strokeStyle = "#475569";
  c.lineWidth = 2;
  c.beginPath();
  c.roundRect(-30, -8, 60, 28, 3);
  c.fill();
  c.stroke();

  // Battlements
  for (let bx = -28; bx <= 20; bx += 12) {
    c.fillRect(bx, -14, 8, 6);
    c.strokeRect(bx, -14, 8, 6);
  }

  // Gate arch
  c.fillStyle = "#3f2e21";
  c.beginPath();
  c.roundRect(-8, 6, 16, 14, [8, 8, 0, 0]);
  c.fill();

  // Side towers
  [-29, 13].forEach((tx) => {
    c.fillStyle = "#dbe4ee";
    c.fillRect(tx, -28, 16, 46);
    c.strokeRect(tx, -28, 16, 46);
    // Royal roofs
    c.fillStyle = roofColor;
    c.beginPath();
    c.moveTo(tx - 3, -27);
    c.lineTo(tx + 8, -46);
    c.lineTo(tx + 19, -27);
    c.closePath();
    c.fill();
    c.stroke();
  });

  // Central keep
  c.fillStyle = "#f1f5f9";
  c.fillRect(-14, -36, 28, 42);
  c.strokeRect(-14, -36, 28, 42);

  // Keep roof
  c.fillStyle = isRival ? "#991b1b" : "#1d4ed8";
  c.beginPath();
  c.moveTo(-18, -35);
  c.lineTo(0, -60);
  c.lineTo(18, -35);
  c.closePath();
  c.fill();
  c.stroke();

  // Keep window
  c.fillStyle = "#f59e0b";
  c.beginPath();
  c.roundRect(-4, -22, 8, 11, [4, 4, 0, 0]);
  c.fill();

  // Fluttering banner
  const wave = Math.sin(t * 5.2) * 3;
  c.strokeStyle = "#475569";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(0, -60);
  c.lineTo(0, -78);
  c.stroke();

  c.fillStyle = roofColor;
  c.beginPath();
  c.moveTo(0, -77);
  c.quadraticCurveTo(10, -79 + wave, 20, -73 - wave * 0.5);
  c.lineTo(15, -69 - wave * 0.3);
  c.lineTo(20, -65 + wave * 0.4);
  c.quadraticCurveTo(10, -66 + wave, 0, -65);
  c.closePath();
  c.fill();

  c.restore();
}

function drawLandmarkIcon(c, x, y, type, t) {
  c.save();
  c.translate(x, y);
  // Subtle base pad
  c.fillStyle = "rgba(235, 224, 198, 0.72)";
  c.strokeStyle = "rgba(75, 63, 44, 0.45)";
  c.lineWidth = 2;
  c.beginPath();
  c.ellipse(0, 12, 26, 12, 0, 0, Math.PI * 2);
  c.fill();
  c.stroke();

  if (type === "wood") {
    // Timber cabin + log stack
    c.fillStyle = "#8c5a32";
    c.strokeStyle = "#4a2c15";
    c.lineWidth = 1.6;
    c.fillRect(-16, -6, 20, 16);
    c.strokeRect(-16, -6, 20, 16);
    c.fillStyle = "#a34a28";
    c.beginPath();
    c.moveTo(-20, -5);
    c.lineTo(-6, -18);
    c.lineTo(8, -5);
    c.closePath();
    c.fill();
    c.stroke();
    // Stacked logs
    c.fillStyle = "#b57c4a";
    [
      [10, 6],
      [16, 6],
      [13, 1],
    ].forEach(([lx, ly]) => {
      c.beginPath();
      c.arc(lx, ly, 4, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    });
  } else if (type === "stone") {
    // Quarry rocks
    c.strokeStyle = "#334155";
    c.lineWidth = 1.6;
    c.fillStyle = "#94a3b8";
    c.beginPath();
    c.moveTo(-18, 10);
    c.lineTo(-10, -12);
    c.lineTo(6, -10);
    c.lineTo(14, 10);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = "#cbd5e1";
    c.beginPath();
    c.moveTo(-4, 11);
    c.lineTo(4, -5);
    c.lineTo(18, -2);
    c.lineTo(20, 11);
    c.closePath();
    c.fill();
    c.stroke();
  } else if (type === "food") {
    // Wheat patch + windmill
    c.fillStyle = "#eab308";
    c.beginPath();
    c.ellipse(-10, 9, 13, 7, -0.2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#f1f5f9";
    c.strokeStyle = "#475569";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(4, 12);
    c.lineTo(8, -14);
    c.lineTo(16, -14);
    c.lineTo(20, 12);
    c.closePath();
    c.fill();
    c.stroke();
    c.save();
    c.translate(12, -11);
    c.rotate(t * 1.4);
    c.strokeStyle = "#7c2d12";
    c.lineWidth = 2.5;
    for (let i = 0; i < 4; i++) {
      c.rotate(Math.PI * 0.5);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -13);
      c.stroke();
    }
    c.restore();
  } else if (type === "gold") {
    // Mine arch & glittering nuggets
    c.fillStyle = "#64748b";
    c.strokeStyle = "#334155";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-20, 12);
    c.quadraticCurveTo(0, -24, 20, 12);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = "#1e293b";
    c.beginPath();
    c.roundRect(-8, -2, 16, 14, [8, 8, 0, 0]);
    c.fill();
    const sparkle = 0.7 + Math.sin(t * 4.5 + x) * 0.3;
    c.fillStyle = `rgba(250, 204, 21, ${sparkle})`;
    [
      [-12, 8, 3.6],
      [12, 7, 3.2],
      [0, 11, 2.8],
    ].forEach(([gx, gy, r]) => {
      c.beginPath();
      c.arc(gx, gy, r, 0, Math.PI * 2);
      c.fill();
    });
  }
  c.restore();
}

function buildTerrainCanvas(level) {
  const off = document.createElement("canvas");
  off.width = WORLD_WIDTH;
  off.height = WORLD_HEIGHT;
  const c = off.getContext("2d");
  const rng = mulberry32(101 + level.id * 977);

  // Island base with rounded shore border
  c.save();
  c.beginPath();
  c.roundRect(22, 16, WORLD_WIDTH - 44, WORLD_HEIGHT - 32, 30);
  c.fillStyle = level.theme.shore;
  c.fill();
  c.lineWidth = 8;
  c.strokeStyle = "#c9b584";
  c.stroke();
  c.clip();

  // Main grassland gradient
  const gGrad = c.createLinearGradient(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  gGrad.addColorStop(0, level.theme.grassLight);
  gGrad.addColorStop(0.55, level.theme.grassA);
  gGrad.addColorStop(1, level.theme.grassB);
  c.fillStyle = gGrad;
  c.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  // Gentle elevation meadow hills
  level.hills.forEach((h) => {
    const hg = c.createRadialGradient(h.x, h.y - 10, 10, h.x, h.y, h.rx);
    hg.addColorStop(0, "rgba(182, 226, 128, 0.32)");
    hg.addColorStop(0.65, "rgba(146, 204, 100, 0.14)");
    hg.addColorStop(1, "rgba(80, 140, 62, 0)");
    c.fillStyle = hg;
    c.beginPath();
    c.ellipse(h.x, h.y, h.rx, h.ry, 0, 0, Math.PI * 2);
    c.fill();
  });

  // Subtle grass tufts and wildflowers
  for (let i = 0; i < 220; i++) {
    const gx = 40 + rng() * (WORLD_WIDTH - 80);
    const gy = 34 + rng() * (WORLD_HEIGHT - 68);
    c.strokeStyle = rng() > 0.4 ? "rgba(44, 96, 36, 0.25)" : "rgba(218, 245, 168, 0.28)";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(gx, gy);
    c.lineTo(gx - 3, gy - 6);
    c.moveTo(gx, gy);
    c.lineTo(gx + 3, gy - 7);
    c.stroke();

    if (rng() > 0.84) {
      c.fillStyle = rng() > 0.5 ? "rgba(254, 240, 138, 0.72)" : "rgba(255, 255, 255, 0.65)";
      c.beginPath();
      c.arc(gx + 5, gy - 2, 1.8, 0, Math.PI * 2);
      c.fill();
    }
  }

  // Soft dirt roads connecting castle to landmarks
  c.save();
  c.lineCap = "round";
  c.strokeStyle = "rgba(198, 174, 128, 0.48)";
  c.lineWidth = 14;
  level.decorLandmarks.slice(0, 5).forEach((z) => {
    c.beginPath();
    c.moveTo(level.castle.x, level.castle.y + 12);
    c.quadraticCurveTo((level.castle.x + z.x) * 0.5, (level.castle.y + z.y) * 0.5 - 20, z.x, z.y + 8);
    c.stroke();
  });
  c.restore();

  // Rivers (bank -> shallow -> deep water)
  level.rivers.forEach((river) => {
    c.save();
    c.lineCap = "round";
    c.lineJoin = "round";
    traceSmoothCurve(c, river.points);
    c.strokeStyle = "#dfd0a4";
    c.lineWidth = river.width + 14;
    c.stroke();

    traceSmoothCurve(c, river.points);
    c.strokeStyle = "#5aaad6";
    c.lineWidth = river.width + 2;
    c.stroke();

    traceSmoothCurve(c, river.points);
    c.strokeStyle = "#2f83b8";
    c.lineWidth = river.width - 10;
    c.stroke();
    c.restore();
  });

  // Bridges over rivers
  level.bridges.forEach((b) => drawBridge(c, b.x, b.y, b.angle));

  // Forest clusters
  level.forestClusters.forEach((cl) => {
    const trees = [];
    for (let i = 0; i < cl.count; i++) {
      const a = rng() * Math.PI * 2;
      const dist = Math.sqrt(rng()) * cl.r;
      trees.push({
        x: cl.x + Math.cos(a) * dist,
        y: cl.y + Math.sin(a) * dist * 0.78,
        size: 9 + rng() * 5.5,
        pine: rng() > 0.32,
      });
    }
    trees.sort((a, b) => a.y - b.y);
    trees.forEach((tr) => drawTree(c, tr.x, tr.y, tr.size, tr.pine, rng));
  });

  // Mountains sorted by depth
  [...level.mountains]
    .sort((a, b) => a.y - b.y)
    .forEach((m) => drawMountain(c, m.x, m.y, m.s));

  // Decorative strategic boulder obstacles
  (level.boulders || []).forEach((b) => drawBoulderObstacle(c, b.x, b.y, b.r));

  // Subtle inner map vignette
  const vig = c.createRadialGradient(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5, 290, WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5, 760);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(22, 42, 24, 0.24)");
  c.fillStyle = vig;
  c.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  drawCompassRose(c, 74, WORLD_HEIGHT - 68);
  c.restore();

  // Outer carved border frame
  c.lineWidth = 4;
  c.strokeStyle = "#f2dfb3";
  c.beginPath();
  c.roundRect(22, 16, WORLD_WIDTH - 44, WORLD_HEIGHT - 32, 30);
  c.stroke();

  return off;
}

function getCurrentLevel() {
  return LEVELS[state.selectedLevelId] || LEVELS[0];
}

function ensureTerrainCache() {
  const level = getCurrentLevel();
  if (!state.terrainCanvas || state.terrainLevelId !== level.id) {
    state.terrainCanvas = buildTerrainCanvas(level);
    state.terrainLevelId = level.id;
  }
}

/* ------------------ Render Loop ------------------ */
function renderMap(t, dt) {
  ensureTerrainCache();
  const level = getCurrentLevel();
  const { dpr, width, height, offsetX, offsetY, scale } = state.viewport;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Ocean backdrop
  const seaGrad = ctx.createRadialGradient(width * 0.5, height * 0.45, 100, width * 0.5, height * 0.5, Math.max(width, height) * 0.72);
  seaGrad.addColorStop(0, "#245c7d");
  seaGrad.addColorStop(1, "#0f2334");
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  let shakeX = 0;
  let shakeY = 0;
  if (state.shakeTime > 0) {
    state.shakeTime = Math.max(0, state.shakeTime - dt);
    const mag = state.shakeStrength * (state.shakeTime / 0.22);
    shakeX = (Math.random() - 0.5) * mag * 2;
    shakeY = (Math.random() - 0.5) * mag * 2;
  }
  ctx.translate(offsetX + shakeX, offsetY + shakeY);
  ctx.scale(scale, scale);

  // Cached static map terrain
  ctx.drawImage(state.terrainCanvas, 0, 0);

  // Starting kingdom territory overlay (organic merged boundary)
  ensureTerritoryCanvas();
  if (state.territoryCanvas) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(22, 16, WORLD_WIDTH - 44, WORLD_HEIGHT - 32, 30);
    ctx.clip();
    if (level.rivalCastle) {
      ensureRivalTerritoryCanvas();
      if (state.rivalTerritoryCanvas) ctx.drawImage(state.rivalTerritoryCanvas, 0, 0);
    }
    ctx.drawImage(state.territoryCanvas, 0, 0);
    // Animated boundary expansion shockwaves
    updateAndDrawExpansionWaves(ctx, dt);
    ctx.restore();
  }

  // Animated river ripples
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(22, 16, WORLD_WIDTH - 44, WORLD_HEIGHT - 32, 30);
  ctx.clip();
  level.rivers.forEach((river) => {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    traceSmoothCurve(ctx, river.points);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
    ctx.lineWidth = 3;
    ctx.setLineDash([14, 34]);
    ctx.lineDashOffset = -t * 28;
    ctx.stroke();
    ctx.restore();
  });

  // Draw strategic route links between adjacent zones
  drawZoneConnections(ctx, level, t);

  // Resource zones with ownership & capture status
  state.zones.forEach((z) => drawResourceZone(ctx, z, t));

  // Starting castle
  drawCastle(ctx, level.castle.x, level.castle.y, t, KINGDOM_COLOR);

  // Rival AI castle (Levels 3 & 4)
  if (level.rivalCastle) {
    drawCastle(ctx, level.rivalCastle.x, level.rivalCastle.y, t, RIVAL_COLOR, true);
    drawCastleNameplate(ctx, level.rivalCastle.x, level.rivalCastle.y + 42, level.rivalCastle.name, RIVAL_COLOR, RIVAL_COLOR_LIGHT);
  }

  // Selection / hover halo on castle
  if (state.selectedId === "castle" || state.hoveredId === "castle") {
    ctx.save();
    ctx.beginPath();
    ctx.arc(level.castle.x, level.castle.y + 4, 54, 0, Math.PI * 2);
    ctx.strokeStyle = state.selectedId === "castle" ? "#ffffff" : "rgba(255, 255, 255, 0.7)";
    ctx.lineWidth = state.selectedId === "castle" ? 3 : 2;
    ctx.stroke();
    ctx.restore();
  }

  // Royal Tax collectible bubble above castle
  if (state.castleTaxReady && state.screen === "playing") {
    const bob = Math.sin(t * 4.2) * 4;
    const tx = level.castle.x - 36;
    const ty = level.castle.y - 46 + bob;
    ctx.save();
    ctx.fillStyle = "rgba(255, 251, 235, 0.96)";
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(tx, ty, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.font = "15px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🪙", tx, ty + 1);
    ctx.restore();
  }

  // Castle kingdom nameplate ribbon
  drawCastleNameplate(ctx, level.castle.x, level.castle.y + 42, level.castle.name);

  // Interactive Level 1 tutorial spotlight ring & pointer tag
  drawTutorialSpotlight(ctx, t);

  // Predictable animated moving blockers & patrol tracks
  drawBlockers(ctx, t);

  // Subtle click ripple feedback
  updateAndDrawClickRipples(ctx, dt);

  // Soft drifting cloud shadows
  state.clouds.forEach((cl) => {
    cl.x += cl.speed * dt;
    if (cl.x - cl.rx > WORLD_WIDTH + 60) cl.x = -cl.rx - 40;
    ctx.fillStyle = "rgba(20, 42, 32, 0.08)";
    ctx.beginPath();
    ctx.ellipse(cl.x, cl.y, cl.rx, cl.ry, -0.08, 0, Math.PI * 2);
    ctx.fill();
  });

  // Tiny soaring birds
  ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  ctx.lineWidth = 1.6;
  state.birds.forEach((b) => {
    b.x += b.speed * dt;
    if (b.x > WORLD_WIDTH + 40) b.x = -40;
    const flap = Math.sin(t * 7 + b.phase) * 3;
    ctx.beginPath();
    ctx.moveTo(b.x - 6, b.y + flap);
    ctx.quadraticCurveTo(b.x - 2, b.y - 4, b.x, b.y);
    ctx.quadraticCurveTo(b.x + 2, b.y - 4, b.x + 6, b.y + flap);
    ctx.stroke();
  });

  // Update & render particles
  updateAndDrawParticles(ctx, dt);

  // Floating toast banner for strategic events (shortage / rival alert)
  if (state.toastTimer > 0 && state.toastText) {
    state.toastTimer = Math.max(0, state.toastTimer - dt);
    ctx.save();
    ctx.globalAlpha = Math.min(1, state.toastTimer * 1.8);
    ctx.font = "800 13px 'Segoe UI', system-ui, sans-serif";
    const tw = ctx.measureText(state.toastText).width + 28;
    const tx = WORLD_WIDTH * 0.5;
    const ty = 46;
    ctx.fillStyle = "rgba(127, 29, 29, 0.9)";
    ctx.strokeStyle = "#fca5a5";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(tx - tw * 0.5, ty - 15, tw, 30, 999);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fef2f2";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(state.toastText, tx, ty + 0.5);
    ctx.restore();
  }

  // Update & render floating resource popups
  updateAndDrawFloatingTexts(ctx, dt);

  ctx.restore();
  ctx.restore();
}

function flashResourcePill(key, isGain = true) {
  const pill = document.querySelector(`.resource-pill[data-resource="${key}"]`);
  if (!pill) return;
  const cls = isGain ? "flash-gain" : "flash-spend";
  pill.classList.remove("flash-gain", "flash-spend");
  void pill.offsetWidth;
  pill.classList.add(cls);
  clearTimeout(pill._flashTimer);
  pill._flashTimer = setTimeout(() => pill.classList.remove(cls), 340);
}

function spawnFloatingText(x, y, text, color = "#fef08a", size = 15) {
  state.floatingTexts.push({ x, y, text, color, size, life: 1.25, maxLife: 1.25, vy: -36 });
}

function spawnParticles(x, y, color = "#facc15", count = 12) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const speed = 35 + Math.random() * 68;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 18,
      r: 2.5 + Math.random() * 2.5,
      color,
      life: 0.55 + Math.random() * 0.25,
      maxLife: 0.8,
    });
  }
}

function updateAndDrawClickRipples(c, dt) {
  for (let i = state.clickRipples.length - 1; i >= 0; i--) {
    const r = state.clickRipples[i];
    r.life -= dt;
    if (r.life <= 0) {
      state.clickRipples.splice(i, 1);
      continue;
    }
    const p = 1 - r.life / r.maxLife;
    c.save();
    c.globalAlpha = (1 - p) * 0.72;
    c.strokeStyle = r.color;
    c.lineWidth = 2.2 * (1 - p) + 0.5;
    c.beginPath();
    c.arc(r.x, r.y, 8 + p * 30, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }
}

function updateAndDrawExpansionWaves(c, dt) {
  for (let i = state.expansionWaves.length - 1; i >= 0; i--) {
    const w = state.expansionWaves[i];
    w.life -= dt;
    if (w.life <= 0) {
      state.expansionWaves.splice(i, 1);
      continue;
    }
    const p = 1 - w.life / w.maxLife;
    const radius = w.startR + (w.endR - w.startR) * (1 - Math.pow(1 - p, 3));
    c.save();
    c.globalAlpha = (1 - p) * 0.78;
    c.strokeStyle = w.color;
    c.lineWidth = Math.max(1.5, 6 * (1 - p));
    c.beginPath();
    c.arc(w.x, w.y, radius, 0, Math.PI * 2);
    c.stroke();

    c.globalAlpha = (1 - p) * 0.16;
    c.fillStyle = KINGDOM_COLOR_LIGHT;
    c.beginPath();
    c.arc(w.x, w.y, radius, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
}

function updateAndDrawParticles(c, dt) {
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.life -= dt;
    if (p.life <= 0) {
      state.particles.splice(i, 1);
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 90 * dt;
    c.save();
    c.globalAlpha = Math.max(0, p.life / p.maxLife);
    c.fillStyle = p.color;
    c.beginPath();
    c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
}

function updateAndDrawFloatingTexts(c, dt) {
  for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
    const ft = state.floatingTexts[i];
    ft.life -= dt;
    if (ft.life <= 0) {
      state.floatingTexts.splice(i, 1);
      continue;
    }
    ft.y += ft.vy * dt;
    const alpha = Math.min(1, (ft.life / ft.maxLife) * 1.4);
    c.save();
    c.globalAlpha = alpha;
    c.font = `800 ${ft.size}px 'Segoe UI', system-ui, sans-serif`;
    c.textAlign = "center";
    c.strokeStyle = "rgba(10, 18, 28, 0.88)";
    c.lineWidth = 4;
    c.strokeText(ft.text, ft.x, ft.y);
    c.fillStyle = ft.color;
    c.fillText(ft.text, ft.x, ft.y);
    c.restore();
  }
}

function recomputeResourceRates() {
  const rates = { wood: 2, stone: 1, food: 2, gold: 1 };
  state.zones.forEach((z) => {
    if (z.ownership === "player" && z.yield) {
      RESOURCE_KEYS.forEach((k) => {
        rates[k] += z.yield[k] || 0;
      });
    }
  });
  state.rates = rates;
}

function updateZoneAvailability() {
  const ownedIds = new Set(["castle"]);
  state.zones.forEach((z) => {
    if (z.ownership === "player") ownedIds.add(z.id);
  });

  state.zones.forEach((z) => {
    if (z.ownership === "player") {
      z.captureStatus = "owned";
    } else if (z.captureStatus === "capturing") {
      // Preserve active capture animation
    } else {
      const hasOwnedNeighbor = (z.adjacentTo || []).some((id) => ownedIds.has(id));
      z.captureStatus = hasOwnedNeighbor ? "available" : "locked";
    }
  });
}

function getZoneCaptureCost(zone) {
  const mult = zone.ownership === "rival" ? 1.25 : 1;
  const out = {};
  RESOURCE_KEYS.forEach((k) => {
    out[k] = Math.round((zone.cost[k] || 0) * mult);
  });
  return out;
}

function showEventToast(text, duration = 4.2) {
  state.toastText = text;
  state.toastTimer = duration;
}

function addResources(delta, showPopupAt = null, flash = true) {
  let offsetY = 0;
  RESOURCE_KEYS.forEach((key) => {
    const amt = Math.round(delta[key] || 0);
    if (amt === 0) return;
    state.resources[key] = Math.max(0, state.resources[key] + amt);
    if (amt > 0) state.totalGathered += amt;
    if (flash) flashResourcePill(key, amt > 0);
    if (showPopupAt && amt > 0) {
      spawnFloatingText(showPopupAt.x, showPopupAt.y - offsetY, `+${amt} ${RESOURCE_META[key].label}`, RESOURCE_META[key].color, 14);
      offsetY += 18;
    }
  });
  updateHUD();
}

function canAfford(cost) {
  return RESOURCE_KEYS.every((k) => state.resources[k] >= (cost[k] || 0));
}

function spendResources(cost) {
  RESOURCE_KEYS.forEach((k) => {
    const amt = cost[k] || 0;
    if (amt > 0) {
      state.resources[k] -= amt;
      flashResourcePill(k, false);
    }
  });
  updateHUD();
}

function updateResourceSimulation(dt) {
  if (state.screen !== "playing") return;
  state.runTime += dt;
  if (state.remainingTime !== null) {
    const prevSec = Math.ceil(state.remainingTime);
    state.remainingTime = Math.max(0, state.remainingTime - dt);
    if (Math.ceil(state.remainingTime) !== prevSec) updateHUD();
    if (state.remainingTime <= 0) {
      showDefeatScreen("Time expired before all kingdom objectives were achieved.");
      return;
    }
  }
  state.incomeTimer += dt;
  if (state.incomeTimer >= 2.2) {
    state.incomeTimer -= 2.2;
    const actualRates = { ...state.rates };
    if (state.activeShortage) {
      const k = state.activeShortage.resource;
      actualRates[k] = Math.max(1, Math.floor(actualRates[k] * 0.5));
    }
    addResources(actualRates, null, false);
    if (state.selectedId) renderInspector();
  }

  // Strategic resource shortage events (Levels 3 & 4)
  const lvl = getCurrentLevel();
  if (lvl.shortageInterval) {
    if (state.activeShortage) {
      state.activeShortage.remaining -= dt;
      if (state.activeShortage.remaining <= 0) {
        state.activeShortage = null;
        showEventToast("Supply lines restored!", 2.8);
      }
    } else {
      state.shortageTimer += dt;
      if (state.shortageTimer >= lvl.shortageInterval) {
        state.shortageTimer = 0;
        const pool = RESOURCE_KEYS;
        const res = pool[Math.floor(Math.random() * pool.length)];
        state.activeShortage = { resource: res, remaining: 12 };
        showEventToast(`⚠ ${RESOURCE_META[res].label} Shortage: -50% yield for 12s`, 4.4);
        soundEngine.playError();
      }
    }
  }

  // Castle tax cycle
  if (!state.castleTaxReady) {
    state.castleTaxTimer += dt;
    if (state.castleTaxTimer >= 8) {
      state.castleTaxTimer = 0;
      state.castleTaxReady = true;
      updateHUD();
      if (state.selectedId === "castle") renderInspector();
    }
  }

  // Advance active zone capture animations & harvest bubbles
  state.zones.forEach((z) => {
    if (z.captureStatus === "capturing") {
      if (z.blocked) {
        // Fair collision: pause capture without losing resources
        return;
      }
      z.captureProgress += dt / 0.85;
      if (z.captureProgress >= 1) {
        completeZoneCapture(z);
      }
    } else if (z.ownership === "player" && !z.harvestReady) {
      z.harvestTimer += dt;
      if (z.harvestTimer >= 9.5) {
        z.harvestTimer = 0;
        z.harvestReady = true;
        updateHUD();
        if (state.selectedId === z.id) renderInspector();
      }
    }
  });

  // Update moving blockers & collision states
  updateBlockers(dt);

  // Fair AI Rival Kingdom expansion
  updateRivalAI(dt);
}

function updateRivalAI(dt) {
  const lvl = getCurrentLevel();
  if (!lvl.rivalCastle) return;

  if (state.rivalTargetId) {
    const target = state.zones.find((z) => z.id === state.rivalTargetId);
    if (!target || target.ownership === "player" || target.ownership === "rival") {
      state.rivalTargetId = null;
      state.rivalProgress = 0;
      return;
    }
    if (!target.blocked) {
      state.rivalProgress += dt / 3.8;
      if (state.rivalProgress >= 1) {
        target.ownership = "rival";
        target.captureStatus = "rival";
        target.captureProgress = 0;
        state.rivalTargetId = null;
        state.rivalProgress = 0;
        state.rivalTerritoryDirty = true;
        updateZoneAvailability();
        spawnFloatingText(target.x, target.y - 34, "RIVAL CLAIMED", "#f87171", 12);
        spawnParticles(target.x, target.y, RIVAL_COLOR_LIGHT, 14);
        soundEngine.playError();
        updateHUD();
        if (state.selectedId === target.id) renderInspector();
      }
    }
    return;
  }

  state.rivalTimer += dt;
  const interval = lvl.rivalInterval || 18;
  if (state.rivalTimer < interval) return;
  state.rivalTimer = 0;

  // Choose closest unowned neutral zone near rival territory
  const rivalSeeds = [{ x: lvl.rivalCastle.x, y: lvl.rivalCastle.y }];
  state.zones.forEach((z) => {
    if (z.ownership === "rival") rivalSeeds.push({ x: z.x, y: z.y });
  });

  const candidates = state.zones.filter((z) => z.ownership === "neutral" && z.captureStatus !== "capturing" && !z.blocked);
  if (!candidates.length) return;

  // Leave at least 1 easy target uncontested early; cap rival count reasonably
  const rivalOwned = state.zones.filter((z) => z.ownership === "rival").length;
  if (rivalOwned >= Math.ceil(state.zones.length * 0.45)) return;

  candidates.sort((a, b) => {
    const da = Math.min(...rivalSeeds.map((s) => Math.hypot(a.x - s.x, a.y - s.y)));
    const db = Math.min(...rivalSeeds.map((s) => Math.hypot(b.x - s.x, b.y - s.y)));
    return da - db;
  });

  const pick = candidates[0];
  state.rivalTargetId = pick.id;
  state.rivalProgress = 0;
  spawnFloatingText(pick.x, pick.y - 46, "RIVAL CLAIMING!", "#fca5a5", 11);
}

function buildTerritoryMask(seeds, rgbEdge, rgbRim, rgbFill) {
  const cols = Math.ceil(WORLD_WIDTH / TERRITORY_GRID);
  const rows = Math.ceil(WORLD_HEIGHT / TERRITORY_GRID);
  const field = new Float32Array(cols * rows);
  for (let r = 0; r < rows; r++) {
    const py = r * TERRITORY_GRID + TERRITORY_GRID * 0.5;
    for (let c = 0; c < cols; c++) {
      const px = c * TERRITORY_GRID + TERRITORY_GRID * 0.5;
      let val = 0;
      for (let i = 0; i < seeds.length; i++) {
        const s = seeds[i];
        const dx = px - s.x;
        const dy = py - s.y;
        val += (s.r * s.r) / (dx * dx + dy * dy + 1);
      }
      field[r * cols + c] = val;
    }
  }
  const off = document.createElement("canvas");
  off.width = WORLD_WIDTH;
  off.height = WORLD_HEIGHT;
  const octx = off.getContext("2d");
  const img = octx.createImageData(WORLD_WIDTH, WORLD_HEIGHT);
  const data = img.data;
  const threshold = 1.0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = field[r * cols + c];
      if (v < threshold) continue;
      const edge =
        c === 0 || r === 0 || c === cols - 1 || r === rows - 1 ||
        field[r * cols + c - 1] < threshold || field[r * cols + c + 1] < threshold ||
        field[(r - 1) * cols + c] < threshold || field[(r + 1) * cols + c] < threshold;
      const isInnerRim = !edge && v < threshold + 0.24;
      const startX = c * TERRITORY_GRID;
      const startY = r * TERRITORY_GRID;
      for (let dy = 0; dy < TERRITORY_GRID && startY + dy < WORLD_HEIGHT; dy++) {
        for (let dx = 0; dx < TERRITORY_GRID && startX + dx < WORLD_WIDTH; dx++) {
          const idx = ((startY + dy) * WORLD_WIDTH + (startX + dx)) * 4;
          const col = edge ? rgbEdge : isInnerRim ? rgbRim : rgbFill;
          data[idx] = col[0];
          data[idx + 1] = col[1];
          data[idx + 2] = col[2];
          data[idx + 3] = col[3];
        }
      }
    }
  }
  octx.putImageData(img, 0, 0);
  return off;
}

function ensureRivalTerritoryCanvas() {
  const lvl = getCurrentLevel();
  if (!lvl.rivalCastle) return;
  if (!state.rivalTerritoryCanvas || state.rivalTerritoryDirty) {
    const seeds = [{ x: lvl.rivalCastle.x, y: lvl.rivalCastle.y, r: lvl.rivalCastle.radius || 100 }];
    state.zones.forEach((z) => {
      if (z.ownership === "rival") seeds.push({ x: z.x, y: z.y, r: (z.radius || 108) * 0.96 });
    });
    state.rivalTerritoryCanvas = buildTerritoryMask(seeds, [220, 38, 38, 225], [248, 113, 113, 95], [220, 38, 38, 42]);
    state.rivalTerritoryDirty = false;
  }
}

function updateBlockers(dt) {
  state.zones.forEach((z) => {
    z.blocked = false;
  });
  state.blockers.forEach((b) => {
    b.t += dt * b.speed * b.dir;
    if (b.t >= 1) {
      b.t = 1;
      b.dir = -1;
    } else if (b.t <= 0) {
      b.t = 0;
      b.dir = 1;
    }
    const eased = 0.5 - 0.5 * Math.cos(b.t * Math.PI);
    const p0 = b.points[0];
    const p1 = b.points[b.points.length - 1];
    b.x = p0[0] + (p1[0] - p0[0]) * eased;
    b.y = p0[1] + (p1[1] - p0[1]) * eased;

    b.collidingZoneIds = [];
    state.zones.forEach((z) => {
      if (z.ownership === "player") return;
      const dist = Math.hypot(b.x - z.x, b.y - z.y);
      if (dist <= b.radius + 58) {
        z.blocked = true;
        b.collidingZoneIds.push(z.id);
      }
    });
  });
}

function drawBlockers(c, t) {
  if (!state.blockers.length) return;
  state.blockers.forEach((b) => {
    const p0 = b.points[0];
    const p1 = b.points[b.points.length - 1];
    c.save();
    // Predictable patrol track
    c.strokeStyle = "rgba(239, 68, 68, 0.42)";
    c.lineWidth = 3;
    c.setLineDash([8, 8]);
    c.beginPath();
    c.moveTo(p0[0], p0[1]);
    c.lineTo(p1[0], p1[1]);
    c.stroke();
    c.setLineDash([]);

    // Patrol endpoints
    [p0, p1].forEach(([ex, ey]) => {
      c.fillStyle = "rgba(248, 113, 113, 0.55)";
      c.beginPath();
      c.arc(ex, ey, 5, 0, Math.PI * 2);
      c.fill();
    });

    // Collision danger aura
    const colliding = b.collidingZoneIds.length > 0;
    const auraR = b.radius + 14 + Math.sin(t * 6) * 3;
    c.fillStyle = colliding ? "rgba(239, 68, 68, 0.28)" : "rgba(249, 115, 22, 0.16)";
    c.strokeStyle = colliding ? "#ef4444" : "rgba(251, 146, 60, 0.72)";
    c.lineWidth = colliding ? 2.6 : 1.8;
    c.beginPath();
    c.arc(b.x, b.y, auraR, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Armored sentinel emblem
    c.fillStyle = "#991b1b";
    c.strokeStyle = "#fde68a";
    c.lineWidth = 2.4;
    c.beginPath();
    c.arc(b.x, b.y, b.radius * 0.78, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.font = "16px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("🛡️", b.x, b.y + 1);

    // Compact label
    c.font = "800 9px 'Segoe UI', system-ui, sans-serif";
    const lw = c.measureText(b.label.toUpperCase()).width + 10;
    c.fillStyle = "rgba(127, 29, 29, 0.92)";
    c.beginPath();
    c.roundRect(b.x - lw * 0.5, b.y + b.radius * 0.8 + 4, lw, 14, 999);
    c.fill();
    c.fillStyle = "#fef2f2";
    c.fillText(b.label.toUpperCase(), b.x, b.y + b.radius * 0.8 + 11.5);
    c.restore();
  });
}

/* ------------------ UI / Menu Logic ------------------ */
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
  dom.resWood.textContent = Math.floor(state.resources.wood);
  dom.resStone.textContent = Math.floor(state.resources.stone);
  dom.resFood.textContent = Math.floor(state.resources.food);
  dom.resGold.textContent = Math.floor(state.resources.gold);
  if (dom.rateWood) dom.rateWood.textContent = `+${state.rates.wood}`;
  if (dom.rateStone) dom.rateStone.textContent = `+${state.rates.stone}`;
  if (dom.rateFood) dom.rateFood.textContent = `+${state.rates.food}`;
  if (dom.rateGold) dom.rateGold.textContent = `+${state.rates.gold}`;
  const lvl = getCurrentLevel();
  const total = state.zones.length || lvl.zonesCount;
  const ownedCount = state.zones.filter((z) => z.ownership === "player").length;
  dom.levelName.textContent = lvl.name;
  if (dom.hudScore) dom.hudScore.textContent = `★ ${Math.floor(state.score)}`;
  if (dom.hudTimer) {
    if (state.remainingTime !== null) {
      dom.hudTimer.classList.remove("hidden");
      dom.hudTimer.textContent = `⏱ ${formatTime(state.remainingTime)}`;
      dom.hudTimer.classList.toggle("warn", state.remainingTime <= 30);
    } else {
      dom.hudTimer.classList.add("hidden");
    }
  }
  dom.territoryLabel.textContent = `${ownedCount} / ${total} Zones`;
  dom.territoryFill.style.width = `${Math.max(4, (ownedCount / total) * 100)}%`;

  if (dom.collectAllBtn && dom.collectAllCount) {
    const readyCount = state.zones.filter((z) => z.ownership === "player" && z.harvestReady).length + (state.castleTaxReady ? 1 : 0);
    dom.collectAllCount.textContent = readyCount;
    dom.collectAllBtn.classList.toggle("hidden", readyCount === 0 || state.screen !== "playing");
  }
  renderObjectivesUI();
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("hidden");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
}

function isLevelUnlocked(levelId) {
  if (levelId === 0) return true;
  return Boolean(state.progress[levelId - 1]?.stars > 0);
}

function renderLevelCards() {
  dom.levelGrid.innerHTML = "";
  LEVELS.forEach((lvl) => {
    const unlocked = isLevelUnlocked(lvl.id);
    const stars = state.progress[lvl.id]?.stars || 0;
    const card = document.createElement("button");
    card.type = "button";
    card.disabled = !unlocked;
    card.className = `level-card ${lvl.id === state.selectedLevelId ? "selected" : ""} ${unlocked ? "" : "locked"}`;
    card.innerHTML = `
      <div class="level-swatch" style="background: ${lvl.swatch}">
        <span>${lvl.difficulty}</span>
        <span>${unlocked ? `${"★".repeat(stars)}${"☆".repeat(3 - stars)}` : "🔒 Locked"}</span>
      </div>
      <div class="level-name">${lvl.id + 1}. ${lvl.name}</div>
      <div class="level-desc">${lvl.description}</div>
      <div class="level-meta">
        <span>${lvl.zonesCount} Resource Zones</span>
        <span>${!unlocked ? `Complete Level ${lvl.id}` : lvl.id === state.selectedLevelId ? "Selected" : "Select →"}</span>
      </div>
    `;
    card.addEventListener("click", () => {
      if (!unlocked) {
        soundEngine.playError();
        return;
      }
      soundEngine.playClick();
      state.selectedLevelId = lvl.id;
      dom.menuSelectedLevel.textContent = lvl.name;
      initializeLevelState();
      renderLevelCards();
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
  const hudSoundBtn = document.getElementById("btn-hud-sound");
  if (hudSoundBtn) hudSoundBtn.textContent = soundEngine.settings.enabled ? "🔊" : "🔇";
}

function drawZoneConnections(c, level, t) {
  const byId = new Map(state.zones.map((z) => [z.id, z]));
  const drawn = new Set();

  state.zones.forEach((z) => {
    (z.adjacentTo || []).forEach((otherId) => {
      const key = [z.id, otherId].sort().join(":");
      if (drawn.has(key)) return;
      drawn.add(key);

      const other = otherId === "castle" ? { x: level.castle.x, y: level.castle.y, ownership: "player" } : byId.get(otherId);
      if (!other) return;

      const bothOwned = z.ownership === "player" && other.ownership === "player";
      const frontier = (z.ownership === "player") !== (other.ownership === "player");

      c.save();
      c.beginPath();
      c.moveTo(z.x, z.y);
      c.lineTo(other.x, other.y);
      if (bothOwned) {
        c.strokeStyle = "rgba(96, 165, 250, 0.55)";
        c.lineWidth = 2.8;
      } else if (frontier) {
        c.strokeStyle = "rgba(253, 224, 71, 0.65)";
        c.lineWidth = 2.2;
        c.setLineDash([7, 7]);
        c.lineDashOffset = -t * 16;
      } else {
        c.strokeStyle = "rgba(255, 255, 255, 0.18)";
        c.lineWidth = 1.5;
        c.setLineDash([4, 8]);
      }
      c.stroke();
      c.restore();
    });
  });
}

function drawResourceZone(c, z, t) {
  const owned = z.ownership === "player";
  const rivalOwned = z.ownership === "rival";
  const available = z.captureStatus === "available";
  const capturing = z.captureStatus === "capturing";
  const rivalClaiming = state.rivalTargetId === z.id;
  const affordable = available && canAfford(z.cost);
  const selected = state.selectedId === z.id;
  const hovered = state.hoveredId === z.id;

  c.save();
  if (selected || hovered) {
    c.save();
    c.beginPath();
    c.arc(z.x, z.y + 4, (selected ? 49 : 46) + Math.sin(t * 5) * (selected ? 2 : 0.8), 0, Math.PI * 2);
    c.strokeStyle = selected ? "#ffffff" : "rgba(255, 255, 255, 0.75)";
    c.lineWidth = selected ? 3 : 2;
    c.stroke();
    if (selected) {
      c.beginPath();
      c.arc(z.x, z.y + 4, 52 + Math.sin(t * 5) * 2, 0, Math.PI * 2);
      c.strokeStyle = owned ? KINGDOM_COLOR_LIGHT : "#facc15";
      c.lineWidth = 2;
      c.stroke();
    }
    c.restore();
  }

  if (!owned) {
    const pulse = affordable ? 1 + Math.sin(t * 4.2 + z.x * 0.02) * 0.06 : 1;
    c.save();
    c.translate(z.x, z.y);
    c.scale(pulse, pulse);
    c.beginPath();
    c.arc(0, 4, 42, 0, Math.PI * 2);
    if (affordable) {
      c.fillStyle = "rgba(250, 204, 21, 0.16)";
      c.strokeStyle = "#facc15";
      c.lineWidth = 2.8;
    } else if (available) {
      c.fillStyle = "rgba(255, 255, 255, 0.09)";
      c.strokeStyle = "rgba(253, 224, 71, 0.72)";
      c.lineWidth = 2;
      c.setLineDash([6, 5]);
    } else {
      c.fillStyle = "rgba(15, 23, 42, 0.18)";
      c.strokeStyle = "rgba(226, 232, 240, 0.42)";
      c.lineWidth = 1.8;
      c.setLineDash([5, 6]);
    }
    c.fill();
    c.stroke();
    c.restore();
  }

  drawLandmarkIcon(c, z.x, z.y, z.type, t);

  // Highlight key objective target zones with a crisp star marker
  const lvlObjIds = new Set();
  (getCurrentLevel().objectives || []).forEach((o) => {
    if (o.type === "zoneIds") o.zoneIds.forEach((id) => lvlObjIds.add(id));
  });
  if (lvlObjIds.has(z.id) && !owned) {
    c.save();
    c.font = "13px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("⭐", z.x - 28, z.y - 24 + Math.sin(t * 4.5 + z.x) * 2.5);
    c.restore();
  }

  // Ownership banner flag
  c.save();
  const fx = z.x + 25;
  const fy = z.y - 26;
  c.strokeStyle = "#334155";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(fx, fy + 28);
  c.lineTo(fx, fy - 2);
  c.stroke();

  c.fillStyle = owned ? KINGDOM_COLOR : rivalOwned ? RIVAL_COLOR : available ? "#f59e0b" : "#64748b";
  c.beginPath();
  c.moveTo(fx, fy - 2);
  c.lineTo(fx + 16, fy + 3 + (owned || rivalOwned ? Math.sin(t * 5 + z.x) * 1.4 : 0));
  c.lineTo(fx, fy + 10);
  c.closePath();
  c.fill();
  c.restore();

  // Zone nameplate
  const tagText = `${RESOURCE_META[z.type].icon} ${z.name}`;
  c.font = "700 11px 'Segoe UI', system-ui, sans-serif";
  const tw = c.measureText(tagText).width;
  const bw = tw + 16;
  const bh = 19;
  const by = z.y + 34;

  c.fillStyle = owned ? "rgba(15, 33, 61, 0.9)" : available ? "rgba(30, 38, 48, 0.88)" : "rgba(15, 23, 35, 0.78)";
  c.strokeStyle = owned ? KINGDOM_COLOR_LIGHT : affordable ? "#facc15" : "rgba(255,255,255,0.28)";
  c.lineWidth = 1.4;
  c.beginPath();
  c.roundRect(z.x - bw * 0.5, by - bh * 0.5, bw, bh, 999);
  c.fill();
  c.stroke();

  c.fillStyle = "#f8fafc";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(tagText, z.x, by + 0.5);

  // Status badge above zone
  const statusLabel = owned ? "OWNED" : rivalOwned ? (available ? "CONTEST" : "RIVAL") : z.blocked ? "BLOCKED" : rivalClaiming ? "RIVAL!" : capturing ? `${Math.round(z.captureProgress * 100)}%` : affordable ? "CAPTURE" : available ? "AVAILABLE" : "LOCKED";
  c.font = "800 9px 'Segoe UI', system-ui, sans-serif";
  const sw = c.measureText(statusLabel).width + 12;
  const sy = z.y - 35;
  c.fillStyle = owned ? "#1d4ed8" : rivalOwned ? "#b91c1c" : z.blocked ? "#b91c1c" : rivalClaiming ? "#dc2626" : capturing ? "#0284c7" : affordable ? "#ca8a04" : available ? "#475569" : "rgba(15, 23, 42, 0.8)";
  c.beginPath();
  c.roundRect(z.x - sw * 0.5, sy - 7, sw, 14, 999);
  c.fill();
  c.fillStyle = "#ffffff";
  c.fillText(statusLabel, z.x, sy + 0.5);

  // Active capture radial progress ring
  if (capturing) {
    c.save();
    c.strokeStyle = "rgba(15, 23, 42, 0.65)";
    c.lineWidth = 6;
    c.beginPath();
    c.arc(z.x, z.y + 4, 43, 0, Math.PI * 2);
    c.stroke();

    c.strokeStyle = "#38bdf8";
    c.lineWidth = 5;
    c.lineCap = "round";
    c.beginPath();
    c.arc(z.x, z.y + 4, 43, -Math.PI * 0.5, -Math.PI * 0.5 + z.captureProgress * Math.PI * 2);
    c.stroke();
    c.restore();
  } else if (rivalClaiming) {
    c.save();
    c.strokeStyle = "rgba(127, 29, 29, 0.65)";
    c.lineWidth = 5;
    c.beginPath();
    c.arc(z.x, z.y + 4, 46, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = "#f87171";
    c.lineWidth = 4;
    c.lineCap = "round";
    c.beginPath();
    c.arc(z.x, z.y + 4, 46, -Math.PI * 0.5, -Math.PI * 0.5 + state.rivalProgress * Math.PI * 2);
    c.stroke();
    c.restore();
  }

  // Collectible harvest bubble on owned zones
  if (owned && z.harvestReady) {
    const bob = Math.sin(t * 4.5 + z.x) * 4;
    const bx = z.x - 24;
    const by = z.y - 26 + bob;
    c.save();
    c.fillStyle = "rgba(255, 251, 235, 0.96)";
    c.strokeStyle = RESOURCE_META[z.type].color;
    c.lineWidth = 2.4;
    c.beginPath();
    c.arc(bx, by, 14, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.font = "14px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(RESOURCE_META[z.type].icon, bx, by + 1);
    c.restore();
  }

  c.restore();
}

function drawCastleNameplate(c, x, y, label, dotColor = KINGDOM_COLOR, borderColor = KINGDOM_COLOR_LIGHT) {
  c.save();
  c.font = "800 12px 'Segoe UI', system-ui, sans-serif";
  const textW = c.measureText(label).width;
  const padX = 11;
  const boxW = textW + padX * 2 + 12;
  const boxH = 22;
  c.fillStyle = "rgba(15, 29, 48, 0.88)";
  c.strokeStyle = borderColor;
  c.lineWidth = 1.6;
  c.beginPath();
  c.roundRect(x - boxW * 0.5, y - boxH * 0.5, boxW, boxH, 999);
  c.fill();
  c.stroke();

  c.fillStyle = dotColor;
  c.beginPath();
  c.arc(x - boxW * 0.5 + 11, y, 4.2, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "#ffffff";
  c.lineWidth = 1.1;
  c.stroke();

  c.fillStyle = "#f8fafc";
  c.textAlign = "left";
  c.textBaseline = "middle";
  c.fillText(label, x - boxW * 0.5 + 20, y + 0.5);
  c.restore();
}

function getOwnedTerritorySeeds() {
  const lvl = getCurrentLevel();
  const seeds = [{ x: lvl.castle.x, y: lvl.castle.y, r: lvl.castle.radius || 130 }];
  state.zones.forEach((z) => {
    if (z.ownership === "player") {
      seeds.push({ x: z.x, y: z.y, r: z.radius || 112 });
    }
  });
  return seeds;
}

function buildTerritoryCanvas() {
  const cols = Math.ceil(WORLD_WIDTH / TERRITORY_GRID);
  const rows = Math.ceil(WORLD_HEIGHT / TERRITORY_GRID);
  const field = new Float32Array(cols * rows);
  const seeds = getOwnedTerritorySeeds();

  for (let r = 0; r < rows; r++) {
    const py = r * TERRITORY_GRID + TERRITORY_GRID * 0.5;
    for (let c = 0; c < cols; c++) {
      const px = c * TERRITORY_GRID + TERRITORY_GRID * 0.5;
      let val = 0;
      for (let i = 0; i < seeds.length; i++) {
        const s = seeds[i];
        const dx = px - s.x;
        const dy = py - s.y;
        const distSq = dx * dx + dy * dy + 1;
        val += (s.r * s.r) / distSq;
      }
      field[r * cols + c] = val;
    }
  }

  const off = document.createElement("canvas");
  off.width = WORLD_WIDTH;
  off.height = WORLD_HEIGHT;
  const octx = off.getContext("2d");

  const img = octx.createImageData(WORLD_WIDTH, WORLD_HEIGHT);
  const data = img.data;
  const threshold = 1.0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = field[r * cols + c];
      if (v < threshold) continue;

      const edge =
        c === 0 ||
        r === 0 ||
        c === cols - 1 ||
        r === rows - 1 ||
        field[r * cols + c - 1] < threshold ||
        field[r * cols + c + 1] < threshold ||
        field[(r - 1) * cols + c] < threshold ||
        field[(r + 1) * cols + c] < threshold;

      const isInnerRim = !edge && v < threshold + 0.24;

      const startX = c * TERRITORY_GRID;
      const startY = r * TERRITORY_GRID;
      for (let dy = 0; dy < TERRITORY_GRID && startY + dy < WORLD_HEIGHT; dy++) {
        for (let dx = 0; dx < TERRITORY_GRID && startX + dx < WORLD_WIDTH; dx++) {
          const idx = ((startY + dy) * WORLD_WIDTH + (startX + dx)) * 4;
          if (edge) {
            data[idx] = 37;
            data[idx + 1] = 99;
            data[idx + 2] = 235;
            data[idx + 3] = 235;
          } else if (isInnerRim) {
            data[idx] = 147;
            data[idx + 1] = 197;
            data[idx + 2] = 253;
            data[idx + 3] = 105;
          } else {
            data[idx] = 59;
            data[idx + 1] = 130;
            data[idx + 2] = 246;
            data[idx + 3] = 44;
          }
        }
      }
    }
  }
  octx.putImageData(img, 0, 0);
  state.territoryDirty = false;
  return off;
}

function ensureTerritoryCanvas() {
  if (!state.territoryCanvas || state.territoryDirty) {
    state.territoryCanvas = buildTerritoryCanvas();
  }
}

function initializeLevelState() {
  const lvl = getCurrentLevel();
  state.resources = { ...lvl.startingResources };
  state.zones = lvl.decorLandmarks.map((z) => ({
    ...z,
    cost: { ...z.cost },
    yield: { ...z.yield },
    captureBonus: { ...z.captureBonus },
    ownership: (lvl.startingRivalZones || []).includes(z.id) ? "rival" : "neutral",
    captureStatus: "locked",
    captureProgress: 0,
    harvestTimer: 0,
    harvestReady: false,
    blocked: false,
  }));
  state.rivalTimer = 4;
  state.rivalTargetId = null;
  state.rivalProgress = 0;
  state.rivalTerritoryDirty = true;
  state.shortageTimer = 0;
  state.activeShortage = null;
  state.toastText = "";
  state.toastTimer = 0;
  state.selectedId = null;
  state.castleTaxTimer = 0;
  state.castleTaxReady = false;
  state.runTime = 0;
  state.remainingTime = lvl.timeLimit || null;
  state.blockers = (lvl.blockers || []).map((b) => ({
    ...b,
    x: b.points[0][0],
    y: b.points[0][1],
    t: b.phase || 0,
    dir: 1,
    collidingZoneIds: [],
  }));
  state.expansionWaves = [];
  state.clickRipples = [];
  state.shakeTime = 0;
  state.hoveredId = null;
  state.incomeTimer = 0;
  state.totalGathered = 0;
  state.score = 0;
  state.floatingTexts = [];
  state.particles = [];
  updateZoneAvailability();
  recomputeResourceRates();
  state.territoryDirty = true;
  ensureTerrainCache();
  ensureTerritoryCanvas();
  renderInspector();
  updateHUD();
}

function startZoneCapture(zone) {
  if (!zone || zone.ownership === "player" || zone.captureStatus === "capturing") return false;
  if (zone.captureStatus !== "available") {
    soundEngine.playError();
    spawnFloatingText(zone.x, zone.y - 32, "Capture adjacent zone first", "#fca5a5", 13);
    return false;
  }
  if (zone.blocked) {
    soundEngine.playError();
    spawnFloatingText(zone.x, zone.y - 32, "Blocked! Wait for patrol", "#fca5a5", 13);
    return false;
  }
  const effectiveCost = getZoneCaptureCost(zone);
  if (!canAfford(effectiveCost)) {
    soundEngine.playError();
    spawnFloatingText(zone.x, zone.y - 32, "Not enough resources", "#fca5a5", 13);
    return false;
  }
  spendResources(effectiveCost);
  zone.captureStatus = "capturing";
  zone.captureProgress = 0;
  soundEngine.playCaptureStart();
  spawnParticles(zone.x, zone.y, zone.ownership === "rival" ? "#f87171" : "#38bdf8", 10);
  renderInspector();
  return true;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

function showVictoryScreen() {
  state.screen = "victory";
  const lvl = getCurrentLevel();
  const targetFast = 55 + lvl.zonesCount * 8;
  const targetMid = targetFast + 45;
  const stars = state.runTime <= targetFast ? 3 : state.runTime <= targetMid ? 2 : 1;
  const timeBonus = Math.max(0, Math.round((targetMid + 60 - state.runTime) * 4));
  const finalScore = state.score + timeBonus + stars * 150;
  state.score = finalScore;
  const unlockedNext = state.selectedLevelId + 1;
  const isNewUnlock = unlockedNext < LEVELS.length;
  saveLevelProgress(lvl.id, stars, state.runTime, finalScore);

  const ownedCount = state.zones.filter((z) => z.ownership === "player").length;
  document.getElementById("victory-title").textContent = lvl.id === LEVELS.length - 1 ? "Grand Sovereign!" : "Kingdom United!";
  document.getElementById("victory-subtitle").textContent = `All required objectives in ${lvl.name} are complete.`;
  document.getElementById("victory-stars").textContent = `${"★".repeat(stars)}${"☆".repeat(3 - stars)}`;
  document.getElementById("stat-time").textContent = formatTime(state.runTime);
  document.getElementById("stat-zones").textContent = `${ownedCount} / ${state.zones.length}`;
  document.getElementById("stat-score").textContent = finalScore.toLocaleString();
  document.getElementById("stat-gathered").textContent = Math.floor(state.totalGathered).toLocaleString();

  const unlockBadge = document.getElementById("victory-unlock-badge");
  if (unlockBadge) {
    unlockBadge.textContent = isNewUnlock ? `🔓 Level ${unlockedNext + 1}: ${LEVELS[unlockedNext].name} Unlocked!` : "🏆 All 4 Kingdoms Conquered!";
    unlockBadge.classList.remove("hidden");
  }

  const nextBtn = document.getElementById("btn-victory-next");
  nextBtn.style.display = isNewUnlock ? "inline-flex" : "none";

  dom.inspector.classList.add("hidden");
  dom.objectivesCard.classList.add("hidden");
  spawnParticles(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.35, "#facc15", 28);
  spawnParticles(WORLD_WIDTH * 0.35, WORLD_HEIGHT * 0.42, "#60a5fa", 22);
  spawnParticles(WORLD_WIDTH * 0.65, WORLD_HEIGHT * 0.42, "#4ade80", 22);
  openModal("modal-victory");
  soundEngine.playCaptureComplete();
}

function saveLevelProgress(levelId, stars, clearSeconds, score = 0) {
  const prev = state.progress[levelId];
  const bestStars = Math.max(prev?.stars || 0, stars);
  const bestTime = prev?.bestTime ? Math.min(prev.bestTime, clearSeconds) : clearSeconds;
  const bestScore = Math.max(prev?.bestScore || 0, score);
  state.progress[levelId] = { stars: bestStars, bestTime, bestScore };
  try {
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(state.progress));
  } catch (_) {}
}

function evaluateObjectives() {
  const lvl = getCurrentLevel();
  const defs = lvl.objectives || [{ id: "all", label: "Claim all resource zones", type: "totalZones", target: state.zones.length }];
  return defs.map((obj) => {
    let current = 0;
    let target = obj.target || 1;
    if (obj.type === "totalZones") {
      current = state.zones.filter((z) => z.ownership === "player").length;
      target = obj.target || state.zones.length;
    } else if (obj.type === "zoneIds") {
      target = obj.zoneIds.length;
      current = obj.zoneIds.filter((id) => state.zones.some((z) => z.id === id && z.ownership === "player")).length;
    } else if (obj.type === "zoneType") {
      current = state.zones.filter((z) => z.type === obj.resourceType && z.ownership === "player").length;
      target = obj.target || 1;
    } else if (obj.type === "dominance") {
      const playerOwned = state.zones.filter((z) => z.ownership === "player").length;
      const rivalOwned = state.zones.filter((z) => z.ownership === "rival").length;
      current = playerOwned;
      target = obj.target || 1;
      const done = playerOwned >= target && playerOwned > rivalOwned;
      return { ...obj, current, target, done };
    }
    return { ...obj, current: Math.min(current, target), target, done: current >= target };
  });
}

function renderObjectivesUI() {
  if (!dom.objectivesCard) return;
  if (state.screen !== "playing") {
    dom.objectivesCard.classList.add("hidden");
    return;
  }
  const results = evaluateObjectives();
  const doneCount = results.filter((r) => r.done).length;
  dom.objectivesCard.classList.remove("hidden");
  dom.objSummary.textContent = `${doneCount} / ${results.length}`;
  dom.objList.innerHTML = results
    .map(
      (r) =>
        `<li class="obj-item ${r.done ? "done" : ""}"><span>${r.done ? "✓ " : ""}${r.label}</span><span class="obj-prog">${r.done ? "DONE" : `${r.current}/${r.target}`}</span></li>`
    )
    .join("");
}

function showDefeatScreen(reason) {
  state.screen = "defeat";
  document.getElementById("defeat-subtitle").textContent = reason || "Try again with faster expansion!";
  dom.inspector.classList.add("hidden");
  dom.objectivesCard.classList.add("hidden");
  dom.tutorialCard.classList.add("hidden");
  openModal("modal-defeat");
  soundEngine.playError();
}

function checkVictoryConditions() {
  const results = evaluateObjectives();
  return results.length > 0 && results.every((r) => r.done);
}

function completeZoneCapture(zone) {
  const prevLocked = new Set(state.zones.filter((z) => z.captureStatus === "locked").map((z) => z.id));

  const wasRival = zone.ownership === "rival";
  zone.ownership = "player";
  zone.captureStatus = "owned";
  zone.captureProgress = 1;
  zone.harvestTimer = 0;
  zone.harvestReady = true;
  if (wasRival) {
    state.rivalTerritoryDirty = true;
    state.score += 90;
    spawnFloatingText(zone.x, zone.y - 52, "RECLAIMED!", "#93c5fd", 13);
  }
  if (state.rivalTargetId === zone.id) {
    state.rivalTargetId = null;
    state.rivalProgress = 0;
  }

  addResources(zone.captureBonus, { x: zone.x, y: zone.y - 28 }, true);
  state.score += 120 + (zone.type === "gold" ? 80 : 0);
  recomputeResourceRates();
  updateZoneAvailability();
  state.territoryDirty = true;

  // Expansion shockwave & border merge feedback
  state.expansionWaves.push({
    x: zone.x,
    y: zone.y,
    startR: 28,
    endR: (zone.radius || 112) + 46,
    life: 0.95,
    maxLife: 0.95,
    color: KINGDOM_COLOR_LIGHT,
  });
  state.expansionWaves.push({
    x: zone.x,
    y: zone.y,
    startR: 18,
    endR: (zone.radius || 112) + 18,
    life: 0.68,
    maxLife: 0.68,
    color: "#facc15",
  });

  // Notify newly unlocked adjacent zones
  state.zones.forEach((other) => {
    if (prevLocked.has(other.id) && other.captureStatus === "available") {
      spawnFloatingText(other.x, other.y - 46, "UNLOCKED", "#fde047", 11);
    }
  });

  soundEngine.playCaptureComplete();
  state.shakeTime = 0.22;
  state.shakeStrength = 5;
  spawnParticles(zone.x, zone.y, "#facc15", 22);
  spawnParticles(zone.x, zone.y, KINGDOM_COLOR_LIGHT, 16);
  updateHUD();
  renderInspector();
  notifyTutorialAction("capture");

  const allMet = checkVictoryConditions();
  if (allMet) {
    finishTutorial(false);
    setTimeout(() => {
      if (state.screen === "playing" && checkVictoryConditions()) {
        showVictoryScreen();
      }
    }, 650);
  }
}

function collectZoneHarvest(zone) {
  if (!zone || zone.ownership !== "player" || !zone.harvestReady) return false;
  zone.harvestReady = false;
  zone.harvestTimer = 0;
  const bonus = {};
  RESOURCE_KEYS.forEach((k) => {
    if (zone.yield[k]) bonus[k] = zone.yield[k] * 4;
  });
  addResources(bonus, { x: zone.x, y: zone.y - 24 }, true);
  state.score += 25;
  soundEngine.playCollect();
  spawnParticles(zone.x, zone.y - 16, RESOURCE_META[zone.type].color, 12);
  renderInspector();
  notifyTutorialAction("collect");
  return true;
}

function collectCastleTax() {
  if (!state.castleTaxReady) return false;
  const lvl = getCurrentLevel();
  const owned = state.zones.filter((z) => z.ownership === "player").length;
  const tax = { gold: 15 + owned * 4, food: 10 + owned * 2 };
  state.castleTaxReady = false;
  state.castleTaxTimer = 0;
  addResources(tax, { x: lvl.castle.x, y: lvl.castle.y - 44 }, true);
  state.score += 20;
  soundEngine.playCollect();
  spawnParticles(lvl.castle.x, lvl.castle.y - 20, "#facc15", 16);
  renderInspector();
  notifyTutorialAction("collect");
  return true;
}

function collectAllReady() {
  let collected = 0;
  if (state.castleTaxReady && collectCastleTax()) collected += 1;
  state.zones.forEach((z) => {
    if (z.ownership === "player" && z.harvestReady && collectZoneHarvest(z)) collected += 1;
  });
  updateHUD();
  return collected;
}

function updateHoverTooltip(clientX, clientY, hit) {
  if (!dom.mapTooltip) return;
  if (state.screen !== "playing" || !hit) {
    dom.mapTooltip.classList.add("hidden");
    return;
  }
  const stageRect = dom.stage.getBoundingClientRect();
  const lx = clientX - stageRect.left;
  const ly = clientY - stageRect.top;

  let title = "";
  let hint = "";
  if (hit.kind === "castle") {
    title = `🏰 ${getCurrentLevel().castle.name}`;
    hint = state.castleTaxReady ? "Click to collect Royal Tax" : "Click to view kingdom status";
  } else {
    const z = hit.zone;
    const meta = RESOURCE_META[z.type];
    title = `${meta.icon} ${z.name}`;
    if (z.ownership === "player") {
      hint = z.harvestReady ? "Click to harvest bonus!" : "Owned • Producing resources";
    } else if (z.captureStatus === "capturing") {
      hint = `Capturing... ${Math.round(z.captureProgress * 100)}%`;
    } else if (z.captureStatus === "available") {
      hint = canAfford(z.cost) ? "Double-click to quick-capture" : "Available • Gather more resources";
    } else {
      hint = "Locked • Expand closer first";
    }
  }
  dom.mapTooltip.innerHTML = `<strong>${title}</strong><span>${hint}</span>`;
  dom.mapTooltip.style.left = `${Math.max(76, Math.min(stageRect.width - 76, lx))}px`;
  dom.mapTooltip.style.top = `${Math.max(52, ly)}px`;
  dom.mapTooltip.classList.remove("hidden");
}

function spawnClickRipple(x, y, color = "rgba(255,255,255,0.75)") {
  state.clickRipples.push({ x, y, life: 0.42, maxLife: 0.42, color });
}

function selectEntity(id) {
  state.selectedId = id;
  renderInspector();
  if (id && id !== "castle") {
    notifyTutorialAction("select");
  }
}

/* ------------------ Level 1 Interactive Tutorial ------------------ */
function loadTutorialState() {
  try {
    state.tutorial.completed = localStorage.getItem(STORAGE_KEY_TUTORIAL) === "1";
  } catch (_) {
    state.tutorial.completed = false;
  }
}

function saveTutorialCompleted() {
  state.tutorial.completed = true;
  try {
    localStorage.setItem(STORAGE_KEY_TUTORIAL, "1");
  } catch (_) {}
}

function startTutorial(force = false) {
  if (state.selectedLevelId !== 0) return;
  if (!force && state.tutorial.completed) {
    renderTutorialUI();
    return;
  }
  state.tutorial.active = true;
  state.tutorial.step = 0;
  state.tutorial.capturesDuringGuide = 0;
  state.tutorial.doneSteps = { select: false, collect: false, capture: false, expand: false };
  renderTutorialUI();
  updateHUD();
}

function setTutorialStep(stepIndex) {
  const clamped = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, stepIndex));
  state.tutorial.step = clamped;
  // Guarantee an interactive bubble is ready when teaching resource collection
  if (clamped === 1) {
    const hasHarvest = state.zones.some((z) => z.ownership === "player" && z.harvestReady);
    if (!hasHarvest && !state.castleTaxReady) {
      state.castleTaxReady = true;
      state.castleTaxTimer = 0;
      updateHUD();
    }
  }
  renderTutorialUI();
}

function finishTutorial(celebrate = true) {
  const wasActive = state.tutorial.active;
  state.tutorial.active = false;
  saveTutorialCompleted();
  renderTutorialUI();
  if (celebrate && wasActive) {
    const lvl = getCurrentLevel();
    spawnFloatingText(lvl.castle.x, lvl.castle.y - 68, "Tutorial Complete!", "#fde047", 17);
    spawnParticles(lvl.castle.x, lvl.castle.y - 24, "#facc15", 20);
    soundEngine.playTestChime();
  }
}

function notifyTutorialAction(action) {
  if (!state.tutorial.active || state.selectedLevelId !== 0) return;
  const step = state.tutorial.step;
  if (action === "select") {
    state.tutorial.doneSteps.select = true;
    if (step === 0) {
      soundEngine.playTestChime();
      setTutorialStep(1);
    } else renderTutorialUI();
  } else if (action === "collect") {
    state.tutorial.doneSteps.collect = true;
    if (step === 1) {
      soundEngine.playTestChime();
      setTutorialStep(2);
    } else renderTutorialUI();
  } else if (action === "capture") {
    state.tutorial.doneSteps.capture = true;
    state.tutorial.capturesDuringGuide += 1;
    if (step <= 2) {
      setTutorialStep(3);
    } else if (step === 3 && state.tutorial.capturesDuringGuide >= 2) {
      state.tutorial.doneSteps.expand = true;
      finishTutorial(true);
    } else renderTutorialUI();
  }
}

function getTutorialTarget() {
  if (!state.tutorial.active || state.screen !== "playing" || state.selectedLevelId !== 0) return null;
  const lvl = getCurrentLevel();
  const step = state.tutorial.step;

  if (step === 0) {
    const z = state.zones.find((item) => item.id === "z1" && item.ownership !== "player") || state.zones.find((item) => item.captureStatus === "available");
    return z ? { x: z.x, y: z.y, r: 54, label: TUTORIAL_STEPS[0].tag } : null;
  }
  if (step === 1) {
    const ownedReady = state.zones.find((item) => item.ownership === "player" && item.harvestReady);
    if (ownedReady) return { x: ownedReady.x - 24, y: ownedReady.y - 26, r: 30, label: TUTORIAL_STEPS[1].tag };
    return { x: lvl.castle.x - 36, y: lvl.castle.y - 46, r: 32, label: TUTORIAL_STEPS[1].tag };
  }
  if (step === 2) {
    const z =
      state.zones.find((item) => item.captureStatus === "available" && canAfford(item.cost)) ||
      state.zones.find((item) => item.captureStatus === "available");
    return z ? { x: z.x, y: z.y, r: 54, label: TUTORIAL_STEPS[2].tag } : null;
  }
  if (step === 3) {
    const frontier =
      state.zones.find((item) => item.captureStatus === "available" && item.id !== "z1") ||
      state.zones.find((item) => item.captureStatus === "available");
    return frontier ? { x: frontier.x, y: frontier.y, r: 54, label: TUTORIAL_STEPS[3].tag } : null;
  }
  return null;
}

function drawTutorialSpotlight(c, t) {
  const target = getTutorialTarget();
  if (!target) return;

  const pulse = Math.sin(t * 5.2);
  const ringR = target.r + pulse * 5;
  c.save();
  // Outer pulsing gold halo
  c.strokeStyle = "rgba(250, 204, 21, 0.92)";
  c.lineWidth = 3.5;
  c.setLineDash([10, 6]);
  c.lineDashOffset = -t * 28;
  c.beginPath();
  c.arc(target.x, target.y, ringR, 0, Math.PI * 2);
  c.stroke();
  c.setLineDash([]);

  // Soft warm glow ring
  c.strokeStyle = "rgba(254, 240, 138, 0.35)";
  c.lineWidth = 8;
  c.beginPath();
  c.arc(target.x, target.y, ringR + 4, 0, Math.PI * 2);
  c.stroke();

  // Floating bouncing action pill above target
  const bob = Math.sin(t * 6) * 4;
  const labelY = Math.max(46, target.y - ringR - 22 + bob);
  c.font = "800 10.5px 'Segoe UI', system-ui, sans-serif";
  const pw = c.measureText(target.label).width + 16;
  c.fillStyle = "#facc15";
  c.strokeStyle = "#78350f";
  c.lineWidth = 2;
  c.beginPath();
  c.roundRect(target.x - pw * 0.5, labelY - 10, pw, 20, 999);
  c.fill();
  c.stroke();

  // Downward pointer arrow
  c.fillStyle = "#facc15";
  c.beginPath();
  c.moveTo(target.x - 6, labelY + 10);
  c.lineTo(target.x + 6, labelY + 10);
  c.lineTo(target.x, labelY + 17);
  c.closePath();
  c.fill();

  c.fillStyle = "#1e293b";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(target.label, target.x, labelY + 0.5);
  c.restore();
}

function renderTutorialUI() {
  if (!dom.tutorialCard) return;
  const showHudReplay = state.screen === "playing" && state.selectedLevelId === 0 && !state.tutorial.active;
  if (dom.hudTutorialBtn) dom.hudTutorialBtn.classList.toggle("hidden", !showHudReplay);

  if (!state.tutorial.active || state.screen !== "playing" || state.selectedLevelId !== 0) {
    dom.tutorialCard.classList.add("hidden");
    return;
  }

  const stepIdx = state.tutorial.step;
  const step = TUTORIAL_STEPS[stepIdx];
  dom.tutorialCard.classList.remove("hidden");
  dom.tutorialBadge.textContent = `STEP ${stepIdx + 1} OF ${TUTORIAL_STEPS.length}`;
  dom.tutorialIcon.textContent = step.icon;
  dom.tutorialTitle.textContent = step.title;
  dom.tutorialText.textContent = step.text;
  dom.tutorialHint.textContent = step.hint;
  dom.tutorialPrev.disabled = stepIdx === 0;
  dom.tutorialNext.textContent = stepIdx === TUTORIAL_STEPS.length - 1 ? "Finish ✓" : "Next →";

  dom.tutorialDots.innerHTML = TUTORIAL_STEPS.map((_, idx) => {
    const cls = state.tutorial.doneSteps[TUTORIAL_STEPS[idx].id] ? "done" : idx === stepIdx ? "active" : "";
    return `<span class="tutorial-dot ${cls}"></span>`;
  }).join("");

  if (dom.tutorialChecklist) {
    const labels = ["Select", "Collect", "Capture", "Expand"];
    dom.tutorialChecklist.innerHTML = "";
    TUTORIAL_STEPS.forEach((st, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isDone = !!state.tutorial.doneSteps[st.id];
      btn.className = `tutorial-check-item ${isDone ? "done" : idx === stepIdx ? "active" : ""}`;
      btn.textContent = `${isDone ? "✓ " : ""}${labels[idx]}`;
      btn.addEventListener("click", () => {
        soundEngine.playClick();
        setTutorialStep(idx);
      });
      dom.tutorialChecklist.appendChild(btn);
    });
  }
}

function renderInspector() {
  if (state.screen !== "playing" || !state.selectedId) {
    dom.inspector.classList.add("hidden");
    return;
  }
  const lvl = getCurrentLevel();
  dom.inspector.classList.remove("hidden");

  if (state.selectedId === "castle") {
    const ownedCount = state.zones.filter((z) => z.ownership === "player").length;
    dom.inspectorIcon.textContent = "🏰";
    dom.inspectorName.textContent = lvl.castle.name;
    dom.inspectorStatus.textContent = "Capital";
    dom.inspectorStatus.className = "status-chip owned";
    dom.inspectorSubtitle.textContent = `Royal Kingdom • ${ownedCount} / ${state.zones.length} Zones Owned`;
    dom.inspectorCosts.innerHTML = `<span class="cost-chip ok">Base: +2🌲 +1🪨 +2🌾 +1🪙</span>`;
    dom.inspectorAction.disabled = !state.castleTaxReady;
    dom.inspectorAction.textContent = state.castleTaxReady ? "Collect Tax" : "Tax Ready Soon";
    return;
  }

  const z = state.zones.find((item) => item.id === state.selectedId);
  if (!z) {
    dom.inspector.classList.add("hidden");
    return;
  }

  const meta = RESOURCE_META[z.type];
  const yieldTxt = RESOURCE_KEYS.filter((k) => z.yield[k]).map((k) => `+${z.yield[k]} ${RESOURCE_META[k].label}`).join(", ");
  dom.inspectorIcon.textContent = meta.icon;
  dom.inspectorName.textContent = z.name;
  dom.inspectorSubtitle.textContent = `${meta.site} • ${yieldTxt} / tick`;

  if (z.ownership === "player") {
    dom.inspectorStatus.textContent = "Owned";
    dom.inspectorStatus.className = "status-chip owned";
    dom.inspectorCosts.innerHTML = `<span class="cost-chip ok">${meta.icon} Harvest: ${RESOURCE_KEYS.filter((k) => z.yield[k]).map((k) => `+${z.yield[k] * 4} ${RESOURCE_META[k].label}`).join(" ")}</span>`;
    dom.inspectorAction.disabled = !z.harvestReady;
    dom.inspectorAction.textContent = z.harvestReady ? "Collect Bonus" : "Producing...";
  } else if (z.captureStatus === "capturing") {
    dom.inspectorStatus.textContent = "Capturing";
    dom.inspectorStatus.className = "status-chip capturing";
    dom.inspectorCosts.innerHTML = `<span class="cost-chip ok">Claiming territory... ${Math.round(z.captureProgress * 100)}%</span>`;
    dom.inspectorAction.disabled = true;
    dom.inspectorAction.textContent = "Capturing...";
  } else if (z.captureStatus === "available") {
    const isContest = z.ownership === "rival";
    const effCost = getZoneCaptureCost(z);
    dom.inspectorStatus.textContent = isContest ? "Contested" : "Available";
    dom.inspectorStatus.className = `status-chip ${isContest ? "capturing" : "available"}`;
    dom.inspectorCosts.innerHTML = RESOURCE_KEYS.filter((k) => effCost[k] > 0)
      .map((k) => {
        const ok = state.resources[k] >= effCost[k];
        return `<span class="cost-chip ${ok ? "ok" : "short"}">${RESOURCE_META[k].icon} ${effCost[k]}</span>`;
      })
      .join("");
    const affordable = canAfford(effCost);
    dom.inspectorAction.disabled = !affordable || !!z.blocked;
    dom.inspectorAction.textContent = z.blocked ? "Blocked by Patrol" : affordable ? (isContest ? "Reclaim Zone" : "Capture Zone") : "Need Resources";
  } else {
    dom.inspectorStatus.textContent = "Locked";
    dom.inspectorStatus.className = "status-chip locked";
    dom.inspectorCosts.innerHTML = RESOURCE_KEYS.filter((k) => z.cost[k] > 0)
      .map((k) => `<span class="cost-chip">${RESOURCE_META[k].icon} ${z.cost[k]}</span>`)
      .join("");
    dom.inspectorAction.disabled = true;
    dom.inspectorAction.textContent = "Expand Closer First";
  }
}

function screenToWorld(clientX, clientY) {
  const rect = dom.canvas.getBoundingClientRect();
  const sx = clientX - rect.left;
  const sy = clientY - rect.top;
  return {
    x: (sx - state.viewport.offsetX) / state.viewport.scale,
    y: (sy - state.viewport.offsetY) / state.viewport.scale,
  };
}

function findEntityAt(wx, wy) {
  const lvl = getCurrentLevel();
  // Generous hitbox for floating Royal Tax bubble
  if (state.castleTaxReady && Math.hypot(wx - (lvl.castle.x - 36), wy - (lvl.castle.y - 46)) <= 22) {
    return { kind: "castle", id: "castle", x: lvl.castle.x, y: lvl.castle.y };
  }
  if (Math.hypot(wx - lvl.castle.x, wy - lvl.castle.y) <= 56) {
    return { kind: "castle", id: "castle", x: lvl.castle.x, y: lvl.castle.y };
  }
  for (let i = state.zones.length - 1; i >= 0; i--) {
    const z = state.zones[i];
    // Generous hitbox for harvest bubble or zone center
    if ((z.ownership === "player" && z.harvestReady && Math.hypot(wx - (z.x - 24), wy - (z.y - 26)) <= 22) || Math.hypot(wx - z.x, wy - z.y) <= 48) {
      return { kind: "zone", id: z.id, zone: z };
    }
  }
  return null;
}

function startGame() {
  state.screen = "playing";
  initializeLevelState();
  dom.mainMenu.classList.add("hidden");
  dom.hud.classList.remove("hidden");
  if (state.selectedLevelId === 0) {
    startTutorial(false);
  } else {
    state.tutorial.active = false;
    renderTutorialUI();
  }
  requestAnimationFrame(resizeCanvas);
  soundEngine.syncAmbient();
}

function returnToMenu() {
  state.screen = "menu";
  state.tutorial.active = false;
  dom.hud.classList.add("hidden");
  dom.tutorialCard.classList.add("hidden");
  dom.objectivesCard.classList.add("hidden");
  dom.mainMenu.classList.remove("hidden");
  requestAnimationFrame(resizeCanvas);
}

function bindEvents() {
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
    syncSoundControls();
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
  dom.inspectorClose.addEventListener("click", () => {
    soundEngine.playClick();
    selectEntity(null);
  });
  document.getElementById("btn-victory-next").addEventListener("click", () => {
    soundEngine.playClick();
    closeModal("modal-victory");
    if (state.selectedLevelId < LEVELS.length - 1) {
      state.selectedLevelId += 1;
      dom.menuSelectedLevel.textContent = getCurrentLevel().name;
    }
    startGame();
  });
  document.getElementById("btn-victory-replay").addEventListener("click", () => {
    soundEngine.playClick();
    closeModal("modal-victory");
    startGame();
  });
  document.getElementById("btn-victory-menu").addEventListener("click", () => {
    soundEngine.playClick();
    closeModal("modal-victory");
    returnToMenu();
  });
  document.getElementById("btn-defeat-retry").addEventListener("click", () => {
    soundEngine.playClick();
    closeModal("modal-defeat");
    startGame();
  });
  document.getElementById("btn-defeat-menu").addEventListener("click", () => {
    soundEngine.playClick();
    closeModal("modal-defeat");
    returnToMenu();
  });
  dom.inspectorAction.addEventListener("click", () => {
    if (state.selectedId === "castle") {
      collectCastleTax();
    } else {
      const z = state.zones.find((item) => item.id === state.selectedId);
      if (!z) return;
      if (z.ownership === "player") collectZoneHarvest(z);
      else startZoneCapture(z);
    }
  });
  dom.collectAllBtn.addEventListener("click", () => {
    collectAllReady();
  });
  if (dom.hudTutorialBtn) {
    dom.hudTutorialBtn.addEventListener("click", () => {
      soundEngine.playClick();
      startTutorial(true);
    });
  }
  document.getElementById("btn-replay-tutorial").addEventListener("click", () => {
    soundEngine.playClick();
    closeModal("modal-instructions");
    state.selectedLevelId = 0;
    dom.menuSelectedLevel.textContent = getCurrentLevel().name;
    startGame();
    startTutorial(true);
  });
  dom.tutorialPrev.addEventListener("click", () => {
    soundEngine.playClick();
    setTutorialStep(state.tutorial.step - 1);
  });
  dom.tutorialNext.addEventListener("click", () => {
    if (state.tutorial.step >= TUTORIAL_STEPS.length - 1) {
      finishTutorial(true);
    } else {
      soundEngine.playClick();
      setTutorialStep(state.tutorial.step + 1);
    }
  });
  dom.tutorialSkip.addEventListener("click", () => {
    soundEngine.playClick();
    finishTutorial(false);
  });
  dom.canvas.addEventListener("mousemove", (e) => {
    if (state.screen !== "playing") {
      dom.canvas.style.cursor = "default";
      state.hoveredId = null;
      dom.mapTooltip.classList.add("hidden");
      return;
    }
    const pt = screenToWorld(e.clientX, e.clientY);
    const hit = findEntityAt(pt.x, pt.y);
    state.hoveredId = hit ? hit.id : null;
    dom.canvas.style.cursor = hit ? "pointer" : "default";
    updateHoverTooltip(e.clientX, e.clientY, hit);
  });
  dom.canvas.addEventListener("mouseleave", () => {
    state.hoveredId = null;
    dom.canvas.style.cursor = "default";
    dom.mapTooltip.classList.add("hidden");
  });
  dom.canvas.addEventListener("click", (e) => {
    if (state.screen !== "playing") return;
    const pt = screenToWorld(e.clientX, e.clientY);
    const hit = findEntityAt(pt.x, pt.y);
    if (!hit) {
      spawnClickRipple(pt.x, pt.y, "rgba(255, 255, 255, 0.7)");
      selectEntity(null);
      return;
    }
    spawnClickRipple(hit.kind === "castle" ? hit.x : hit.zone.x, hit.kind === "castle" ? hit.y : hit.zone.y, "#fde047");
    if (hit.kind === "castle") {
      if (state.castleTaxReady) collectCastleTax();
      else soundEngine.playClick();
      selectEntity("castle");
    } else {
      const z = hit.zone;
      if (z.ownership === "player" && z.harvestReady) collectZoneHarvest(z);
      else soundEngine.playClick();
      selectEntity(z.id);
    }
  });
  dom.canvas.addEventListener("dblclick", (e) => {
    if (state.screen !== "playing") return;
    const pt = screenToWorld(e.clientX, e.clientY);
    const hit = findEntityAt(pt.x, pt.y);
    if (hit && hit.kind === "zone" && hit.zone.captureStatus === "available" && canAfford(hit.zone.cost)) {
      selectEntity(hit.zone.id);
      startZoneCapture(hit.zone);
    }
  });
  dom.canvas.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    if (state.screen !== "playing") return;
    const pt = screenToWorld(e.clientX, e.clientY);
    const hit = findEntityAt(pt.x, pt.y);
    if (hit && hit.kind === "castle" && state.castleTaxReady) {
      collectCastleTax();
    } else if (hit && hit.kind === "zone" && hit.zone.ownership === "player" && hit.zone.harvestReady) {
      collectZoneHarvest(hit.zone);
    } else {
      selectEntity(null);
    }
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const openBackdrop = document.querySelector(".modal-backdrop:not(.hidden)");
      if (openBackdrop) {
        soundEngine.playClick();
        openBackdrop.classList.add("hidden");
      } else if (state.screen === "playing" && state.selectedId) {
        soundEngine.playClick();
        selectEntity(null);
      }
      return;
    }
    if (state.screen !== "playing") return;
    if (e.key === "c" || e.key === "C") {
      collectAllReady();
    } else if (e.key === "m" || e.key === "M") {
      soundEngine.settings.enabled = !soundEngine.settings.enabled;
      soundEngine.saveSettings();
      soundEngine.syncAmbient();
      syncSoundControls();
    } else if (e.key === "Enter" || e.key === " ") {
      if (state.selectedId === "castle") {
        if (state.castleTaxReady) {
          e.preventDefault();
          collectCastleTax();
        }
      } else if (state.selectedId) {
        const z = state.zones.find((item) => item.id === state.selectedId);
        if (z) {
          e.preventDefault();
          if (z.ownership === "player") collectZoneHarvest(z);
          else startZoneCapture(z);
        }
      }
    }
  });
  window.addEventListener("resize", resizeCanvas);
}

function gameLoop(timestamp) {
  if (!state.lastTime) state.lastTime = timestamp;
  const dt = Math.min((timestamp - state.lastTime) / 1000, 0.05);
  state.lastTime = timestamp;
  state.elapsed += dt;

  updateResourceSimulation(dt);
  renderMap(state.elapsed, dt);
  requestAnimationFrame(gameLoop);
}

function init() {
  soundEngine.loadSettings();
  loadProgress();
  loadTutorialState();
  initializeLevelState();
  syncSoundControls();
  renderLevelCards();
  bindEvents();
  resizeCanvas();
  updateHUD();
  requestAnimationFrame(gameLoop);
}

init();
