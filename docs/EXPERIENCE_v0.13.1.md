# NEXUS v0.13.1 — Editorial landing, Warm circulation and ambient polish

## User-facing changes

### Landing

- Returned to the fashion-editorial inspiration: black lettering on an ivory/white field; the **NEXUS** wordmark is behind the complete cutout portrait.
- Kept all fade/slide entrance animations, a subdued architectural threshold, EN/ES, `prefers-reduced-motion` and Enter-only-when-loaded behavior.
- Added updated static previews at `docs/previews/landing-v0131-desktop.png` and `docs/previews/landing-v0131-mobile.png`. These are static HTML/CSS screenshots, **not screenshots of the integrated WebGL scene**.

### NEXUS Warm / Room 3

- Shifted gallery center from `(9, 0, -8.2)` to **`(12.5, 0, -8.2)`**. This makes the closest lateral separation between Analytics' and Warm's room bounds about **4.16 m** (before: 0.66 m).
- Extended the eastern connecting floor to x=13.35 and its matching walkable region to x=13.6.
- Replaced the free-standing metal portal posts with a *clear-span overhead strip* at the new entrance. The central doorway retains ~3.34m width.
- Translated the actual GLB, structural enclosure, wall colliders, GLB occupancy map, inspection camera, proximity trigger, markers and area light positions together. Neither Room 1 nor Analytics was modified.
- Updated `scripts/build-room-colliders.py` to use the new project center. Re-running the collider generator no longer reverts to the old location.

### Lighting and "wow" layer

- New reusable `src/three/AmbientFX.jsx`: softly pulsing floor halos at laboratory gates; rotating accents and 12 low-poly points at the central hub; three localized colored point lights.
- The scene does **not** add postprocessing dependencies, GPU-heavy volumetrics, animated shadows or additional GLB files.
- Animation responds to `reducedMotion`. Lights remain visible but cease their pulses if the visitor prefers reduced motion.

## Automated QA

- `npm run check` passes, including added `scripts/validate-v0131.mjs`.
- Rooms 2 and 3 remain traversable from the hub (0.20m-grid breadth-first navigation): **Data 100% connected** of walkable cells, **Warm 96% connected**; furniture and central displays still collide.
- Real Walking and Running clips remain in the original avatar GLB.
- Syntax parser successfully parsed 25 JS/JSX source modules with 0 parse diagnostics.
- Desktop (1440×900) and mobile (390×844) static landing preview captured in Chromium.

### Remaining manual checks

1. Run `npm install`, `npm run check`, `npm run dev` and `npm run build` locally.
2. Walk from the hub to the **new** Warm entrance, run down the extended eastern corridor, and return; verify the old column no longer obstructs the path.
3. Orbit and zoom camera while walking near the room's new left/right walls; check camera-wall clipping.
4. Press E near Warm pillars. Confirm that first-person inspection and translated hologram markers are aligned.
5. Confirm full load-gated EN/ES landing, readable copy and no cropped limbs at desktop/tablet/mobile widths.
6. Measure WebGL FPS / memory on desktop and a less-powerful laptop. If performance drops, disable some point lights/animate fewer nodes in AmbientFX.

**Limitations:** Chromium previews verify only the landing HTML/CSS. Dependencies were not installed in the authoring environment; full Vite production build, integrated browser WebGL rendering, runtime performance and user testing have not been completed here. Model assets remain **not Draco-compressed**.
