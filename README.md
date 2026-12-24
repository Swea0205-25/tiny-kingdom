# G0076 — Tiny Kingdom

A single-screen 2D strategy game built with **HTML5**, **CSS3**, **JavaScript**, and **Canvas**. Claim resource zones, manage Wood, Stone, Food, and Gold, outmaneuver patrolling blockers and an AI rival kingdom, and expand your royal-blue borders across four handcrafted levels.

## Features

- **Main Menu & Modals**: Stylized crown title screen with functional **Play Game**, **Level Selection**, **Instructions**, and **Sound Settings**.
- **Single-Screen 2D Kingdom Maps**: Layered grasslands, elevation hills, wildflowers, animated rivers with stone bridges, pine & oak forests, snow-capped mountains, royal castles, drifting cloud shadows, soaring birds, and compass rose.
- **Working Resource Economy**: Live **Wood**, **Stone**, **Food**, and **Gold** generation, instant capture bonuses, harvestable resource bubbles, castle Royal Tax collection, and animated HUD feedback.
- **Dynamic Territory Expansion**: Organic royal-blue kingdom boundaries rendered via influence-field contouring that dynamically grow and merge whenever a new zone is captured.
- **Level 1 Interactive Tutorial**: Guided 4-step walkthrough (*Select → Collect → Capture → Expand*) with pulsing canvas spotlight rings, interactive checklist, and replay option.
- **Moving Blockers & Collisions**: Predictable patrolling sentinels that temporarily block nearby unowned zones and pause active captures without wasting resources.
- **AI Rival Kingdom**: *Ironfang Keep* and *Obsidian Citadel* actively expand into neutral territory, creating contested zones that can be reclaimed at a 1.25× cost.
- **4-Level Progression & Persistence**: Completing each level unlocks the next, saving star ratings, best times, and high scores in `localStorage`.
- **Procedural Web Audio**: Background ambient drone, button clicks, resource collection chimes, capture fanfare, error cues, and master/SFX/ambient volume sliders.

## The Four Levels

1. **Emerald Valley (Beginner — 8 Zones)**
   - Guided interactive tutorial introducing zone selection, resource collection, territory capture, and border expansion.
   - **Objective**: Claim all 8 resource zones.
2. **Twin Rivers (Intermediate — 11 Zones • 4:00 Timer)**
   - Introduces patrolling **River Raider** and **East Sentinel** blockers guarding river crossings.
   - **Objectives**: Capture *Amber Vein* & *Sunspire Mine*, control 2 Stone Quarries, and claim 9 of 11 zones.
3. **Highland Crown (Hard — 12 Zones • 4:50 Timer)**
   - Features the AI-controlled **Ironfang Keep**, boulder obstacles, patrolling pass guards, and periodic **Resource Shortages** (-50% yield for 12s).
   - **Objectives**: Seize both Crown Gold Mines and hold 9+ zones ahead of the rival.
4. **Crownfall Dominion (Final — 14 Zones • 5:40 Timer)**
   - The ultimate siege against **Obsidian Citadel** with 3 roaming patrols, river choke points, and scarce starting supplies.
   - **Objectives**: Capture all 3 Crown Relics (*Crownheart Mine*, *Northern Relic*, *Southern Relic*), claim the *Dominion Vault*, and establish dominance (11+ zones).

## Controls

- **Left-Click Zone / Castle**: Select and inspect (automatically collects if a harvest or Royal Tax bubble is ready).
- **Double-Click Available Zone**: Quick-capture when affordable and unblocked.
- **Right-Click Zone / Castle**: Quick-collect ready bonus or deselect.
- **Collect Button (`C`)**: Collect all ready harvests and Royal Tax at once.
- **`Enter` / `Space`**: Capture or collect the currently selected zone.
- **`Esc`**: Close open modal or deselect current zone.
- **`M`**: Mute / unmute master sound.

## Technologies Used

- **HTML5** (Semantic structure & Canvas 2D)
- **CSS3** (Responsive layout, glassmorphism panels, keyframe animations)
- **Vanilla JavaScript (ES6+)** (Game loop, DPR canvas scaling, AI, Web Audio API, `localStorage`)

## Project Structure

- `index.html` — Single-screen HUD, Main Menu, Level Selection, Instructions, Sound Settings, Objectives Tracker, Zone Inspector, Victory & Defeat modals
- `style.css` — Responsive strategy-game UI styling and animations
- `script.js` — Game engine, 4 levels, Canvas renderer, AI, moving blockers, tutorial, and audio
- `README.md` — Documentation, level guide, controls, and deployment instructions

## Setup & Deployment

### Run Locally
No build tools or dependencies are required. Simply open `index.html` in any modern web browser, or serve the folder with any static server:

```bash
npx serve .
```

### Deploy to GitHub & Netlify
1. Push this repository to GitHub:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git branch -M main
   git push -u origin main
   ```
2. Connect the GitHub repository in **Netlify** with:
   - **Build command**: *(leave blank)*
   - **Publish directory**: `.`
