# G0076 — Tiny Kingdom

A single-screen 2D strategy game built with **HTML5**, **CSS3**, **JavaScript**, and **Canvas**. No build step or external dependencies required.

## Project Structure

- `index.html` — Single-screen HUD, Main Menu, Level Selection, Instructions, Sound Settings, Zone Inspector, and Victory modals
- `style.css` — Responsive strategy-game UI styling with translucent glass panels and animations
- `script.js` — Game loop, procedural Web Audio sound engine, DPR-scaled Canvas renderer, organic territory boundaries, resource economy, capture mechanics, and mouse/keyboard controls
- `README.md` — Project overview, controls, levels, and phase history

## Features

- **Main Menu**: Stylized crown header with functional **Play Game**, **Level Selection**, **Instructions**, and **Sound Settings** buttons
- **3 Handcrafted Maps**:
  - *Emerald Valley* (Beginner — 8 Resource Zones)
  - *Twin Rivers* (Intermediate — 10 Resource Zones)
  - *Highland Crown* (Expert — 12 Resource Zones)
- **Rich 2D Canvas World**: Layered grasslands, elevation hills, wildflowers, animated rivers with stone bridges, pine & oak forests, snow-capped mountains, royal castle with fluttering banner, drifting cloud shadows, soaring birds, and compass rose
- **Starting Kingdom & Territory Expansion**: Smooth organic royal-blue territory boundaries rendered via influence-field contouring that dynamically grow and merge whenever a new zone is captured
- **Working Resource Economy**: Live **Wood**, **Stone**, **Food**, and **Gold** generation, instant capture bonuses, harvestable resource bubbles, castle Royal Tax collection, and animated HUD feedback
- **Strategic Capture Mechanics**: Adjacency-based zone availability (`Owned`, `Available`, `Capturing`, `Locked`), color-coded cost indicators, animated radial capture progress ring, shockwave expansion rings, and Victory screen with star ratings saved in `localStorage`
- **Level 1 Interactive Tutorial**: Guided 4-step walkthrough (*Select a Resource Zone → Collect Resources → Capture a Territory → Expand Your Kingdom*) with pulsing canvas spotlight rings, bouncing target tags, auto-advancing step triggers, skip/back/next controls, and a replay option inside Instructions and the HUD

## Controls

- **Left-Click Zone / Castle**: Select and inspect (automatically collects if a harvest or Royal Tax bubble is ready)
- **Double-Click Available Zone**: Quick-capture when affordable
- **Right-Click Zone / Castle**: Quick-collect ready bonus or deselect
- **Click Collect Button (`C`)**: Collect all ready harvests and Royal Tax at once
- **`Enter` / `Space`**: Capture or collect the currently selected zone
- **`Esc`**: Close open modal or deselect current zone
- **`M`**: Mute / unmute master sound

## Development Phases (11 Commits)

1. Project scaffold (`index.html`, `style.css`, `script.js`, `README.md`) and base Canvas/HUD layout
2. Functional main menu with Level Selection, Instructions, and Web Audio Sound Settings
3. Detailed single-screen 2D kingdom map with grasslands, rivers, forests, mountains, and castles
4. Player's starting kingdom with castle, royal-blue territory boundary, and starting HUD resources
5. Working Wood, Stone, Food, and Gold resource system with rates, popups, and HUD flashes
6. Multiple resource zones across all maps with type, ownership, and capture status
7. Functional resource-zone capture mechanics and bottom inspector panel
8. Dynamic kingdom expansion, organic boundary merging, shockwaves, and Victory screen
9. Smooth mouse-click controls, hover tooltips, double-click quick capture, right-click actions, and Collect All
10. Control polish, generous harvest hitboxes, micro screen shake, keyboard shortcuts, and finalized README
11. Interactive Level 1 tutorial walkthrough with live canvas spotlight rings, auto-advancing steps, and replay controls

## Running the Game

Open `index.html` directly in any modern web browser.
