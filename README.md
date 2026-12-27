# Virtual Companion ♡

A nostalgic PS1 / Y2K virtual companion experience.

## Current milestone — Visual foundation

- React + Vite application structure
- Three.js low-poly bedroom scene
- Separated scene, UI and styling modules
- Responsive game interface and CRT overlay
- Placeholder character bust, ready to be replaced with the approved character model

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Project structure

- `src/App.jsx` — game interface and UI state
- `src/RoomScene.jsx` — Three.js room and placeholder character
- `src/styles.css` — visual system and responsive styling
- `src/main.jsx` — React entry point

The current character dialogue is intentionally a placeholder. AI, persistent memory, relationship simulation and external messaging will be added in later milestones.