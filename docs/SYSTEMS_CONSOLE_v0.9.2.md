# NEXUS v0.9.2 — contextual Systems console

## User experience

The previous Systems hologram was permanently located against the far wall. It is now a **world-space floating popup anchored above the actual command desk** (world X=-9, Z=-6.37), automatically appearing as the avatar approaches within approximately 0.95 world units of the furniture collider edge. The popup fades/scales into view, stays readable by rotating to face the third-person camera, and disappears after the avatar moves more than 1.48 units from the desk (hysteresis). `prefers-reduced-motion` removes popup transition effects.

The player can approach from the front, left or right without stepping into the collider. Four clickable categories can also be cycled with **E** when the popup is near. On touch screens, the interaction button appears only in range. An unobtrusive contextual HUD hint tells visitors to approach the console.

## Recruiter-facing copy

All four categories are grounded in known skills and project code:

1. **Frontend + 3D** — React/JS, Three.js/R3F, avatar and spatial UI.
2. **App Architecture** — React hooks, modular scene logic, reusable components and Vite.
3. **Tech Operations** — Toast POS, MarketMan and seven-location technical workflows.
4. **Quality + Delivery** — Git/GitHub, Scrum, acceptance checks, navigation/collider tests.

The previous placeholders **FastAPI, Docker, PostgreSQL** were removed because they were not evidenced in the supplied NEXUS implementation or profile.

## Technical scope

Changes: `src/content/stations.js`, `src/content/console-proximity.js`, `src/components/Scene.jsx`, `src/three/Complex.jsx`, `src/three/Holograms.jsx`, `src/App.jsx`, `scripts/validate-console.mjs`, `package.json`.

No meshes, geometry, room transforms, player animations, orbit/zoom behavior, pathfinding or baked collisions were modified. Sala 2 and 3 remain walkable as in v0.9.1.

## Test plan

- From the hub, Systems popup is hidden.
- Walk into Systems and stand away from the console: only contextual hint visible.
- Approach the console from entrance/left/right: popup appears above it; player remains outside collider.
- Orbit the camera while standing near console: popup rotates to remain front-facing.
- Click each capability tab or press E: title, practical evidence and tools update.
- Walk away: popup disappears and does not flicker at range boundary.
- Test Shift + WASD and moving into other rooms; verify animations and collision behavior are unchanged.
- Test on touch and with reduced-motion preference.

`npm run check` covers the geometry-based console activation thresholds and content contract. It is a structural test; rendered appearance must be visually validated in browser.
