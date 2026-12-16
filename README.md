# NEXUS — A portfolio you can explore

**Software engineering · Data analytics · Technology operations**  
**By Hassen Ortiz** · Cali, Colombia  
[LinkedIn](https://www.linkedin.com/in/hassen-ortiz/) · [GitHub](https://github.com/hassen2208) · [Source repository](https://github.com/hassen2208/Nexus-Portfolio)

NEXUS is an **interactive, bilingual 3D portfolio** built with React, Three.js and React Three Fiber. Instead of scrolling through a conventional résumé site, visitors explore a futuristic hub through an animated third-person character, enter three themed environments and discover the work and ideas behind each space.

**Current version: v0.14.0** · **Status: Active development / preparing public deployment**

> A live demo link will be added when the actual Vercel deployment and browser-based QA are confirmed. This repository is currently a project showcase, not a claim of production-ready performance.

## Explore the world

| Environment | What it represents | What you can do |
| --- | --- | --- |
| **00 — The Nexus Core** | An introduction to the person behind the work | Interact with a floating CV hologram, review the included résumé, and open LinkedIn |
| **01 — The Builder** | Software architecture and interactive development | Inspect the Systems console for React/3D work, modular design, integrations and quality practices |
| **02 — The Analyst** | Data, SQL, business intelligence and practical analysis | Explore a split, web-optimized static platform and a continuously rotating holographic data core, with interactive SQL, Power BI, reporting and forecasting projections |
| **03 — The Operator** | Project coordination and real operational work | Approach three illuminated, rotating 3D project showcases to explore **EcoVision**, **Alfalfa** and my ongoing **demand-forecasting thesis** |

### Selected work

**EcoVision — Academic project coordination.** Project scope, deliverable planning, coordination and documentation in a university context. This is an academic case study, not a commercial deployment claim.

**Alfalfa — Real-world technology operations.** Supporting and coordinating Toast POS, MarketMan, purchasing workflows, team enablement and process documentation for seven U.S. restaurant locations.

**Demand Forecasting — Thesis in progress.** Exploring approaches that account for seasonality, weather, holidays and historical patterns to support restaurant operations. No completed production deployment is claimed.

## Highlights

- **Two entry modes:** explore freely or start a bilingual ~74-second guided recruiter tour, with pause, skip, and next/previous controls. **Completing or exiting the tour returns to the landing page.**
- **Reactive world:** gate lights and energy rings respond briefly to nearby visitors and room transitions. A visible energy footprint trail and soft glow now accompany the avatar while walking or running, without heavy postprocessing.
- **Living Analytics core:** an independent static platform and rotating data-hologram assembly, now with enhanced 1536px source textures and evidence-led wall projections.
- **3D navigation:** camera-relative movement, smooth turns, adjustable third-person camera and authored Mixamo **Walking / Running** clips.
- **Spatial interaction:** approach a console, press **E** (or the mobile interaction control), enter a focused first-person reading view and return with **Escape**.
- **Career hologram:** centrally displayed 3D CV rotating continuously between upper and lower light projectors, and accessible HTML résumé viewer with LinkedIn and PDF actions.
- **Floating project gallery:** individually rotating models with soft levitation, a light beam and proximity-based inspection.
- **Bilingual experience:** English and Spanish for onboarding, navigation, core capabilities and project descriptions.
- **Mobile controls:** on-screen analogue joystick, run toggle, zoom and contextual interaction buttons.
- **Room music** follows free exploration and guided stops, with volume and mute controls.
- **Accessibility considerations:** reduced-motion support, contextual hints, focus styles and loading feedback.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Application | React 19, JavaScript, Vite 7 |
| WebGL | Three.js, React Three Fiber, Drei |
| Content & assets | glTF/GLB, optimized Meshy geometry and textures, Mixamo-compatible character rig |
| State / logic | React hooks, per-frame refs, camera-relative movement, custom collision boundaries |
| Delivery | Git, GitHub, GitHub Actions, Vercel configuration |

NEXUS is currently a frontend-only project. No database, authentication system or production backend is required to explore the experience.

## Run locally

**Requirements:** Node.js **20.19+** or **22.12+**, npm and a WebGL-capable browser.

```bash
git clone https://github.com/hassen2208/Nexus-Portfolio.git
cd Nexus-Portfolio
npm install
npm run check
npm run dev
```

Vite normally serves the application at `http://localhost:5173`.

To test a release build:

```bash
npm run build
npm run preview
```

To publish a new version, copy the updated source into the existing Git clone, run `npm install`, `npm run check`, and `npm run build`, then `git add -A`, `git commit`, and `git push origin main`. No Windows publishing scripts are needed.

## Controls

| Input | Action |
| --- | --- |
| **WASD / arrows** | Move relative to the camera |
| **Shift** | Run |
| **Mouse drag / touch drag** | Orbit camera |
| **Wheel / + / −** | Zoom |
| **R** | Recenter the camera behind the avatar |
| **E** near a station | Interact or open an inspection |
| **E / arrow keys** during inspection | Navigate sections |
| **Escape** | Close inspection / résumé dialog |
| **EN / ES** | Switch language |
| **Guided Tour** | Start a bilingual cinematic recruiter overview from the landing or HUD; on completion, finish or skip, return to the landing |
| **Sound button** | Mute or resume the music |
| **Mobile joystick** | Analogue movement, plus on-screen interaction and running controls |

## Architecture

- `src/components/Scene.jsx` — camera, movement and player interaction.
- `src/three/Complex.jsx` — hub, laboratories, enclosures and wayfinding.
- `src/three/HubCareerSheet.jsx` — floating custom CV hologram.
- `src/three/ProjectShowcases.jsx` — three independent project exhibits.
- `src/three/AnalyticsHolograms.jsx` — isolated rotating Meshy data assembly and procedural emissive rings.
- `src/components/GuidedTour.jsx` / `src/content/guided-tour.js` — bilingual guided tour, camera vantages and tour content.
- `src/three/AmbientFX.jsx` — low-cost reactive entrance pulses and light cues.
- `src/three/PlayerTrail.jsx` — reusable footstep effects and avatar-following light, animated without allocating geometry each frame.
- `src/hooks/useRoomAmbience.js` — room tracks and volume transitions.
- `src/components/TouchJoystick.jsx` — mobile input without per-pointer React scene rerenders.
- `src/content/experience-copy.js` — English/Spanish capabilities and evidence-based messaging.
- `scripts/` — asset, locomotion, room and content validation.
- [`docs/RELEASE_v0.13.5_AND_DEPLOYMENT.md`](docs/RELEASE_v0.13.5_AND_DEPLOYMENT.md) — release and deployment checklist.

## Engineering notes & limitations

The project uses **walkable room geometry** and lightweight baked occupancy colliders rather than a full physics engine. The CV Meshy model was reduced from **56.81 MiB to 7.01 MiB** in v0.13.5; the character, rooms and other exhibits remain comparatively heavy. The GLBs are optimized through geometry and texture changes, **not falsely described as Draco-compressed**.

Automated scripts check asset integrity, locomotion and reachable paths, but **do not prove browser rendering, mobile FPS or accessibility compliance**. A production build, public deployment and usability testing on real devices remain release gates.

All 3D assets, textures and résumé content should be used subject to their applicable rights and permissions. No open-source license is declared for the repository at this time.

### v0.13.6 — Centered CV, dual hologram and restored editorial cover

The floating CV now sits above the **central hub console** rather than behind it, turns a full 360° approximately every 6.6 seconds, and has projection emitters **above and below**. The main editorial landing (portrait, large NEXUS wordmark, original hero and gated Enter button) is preserved. The hub sign was moved away from the CV sightline. Navigation, sound, mobile joystick and laboratory assets are unchanged.


### v0.13.7 — Living Analytics, reactive world and guided tour

- Split Analytics into two optimized GLBs: **stationary platform** (8.41 MiB; 375,126 triangles) and **continuously rotating hologram assembly** (11.37 MiB; 512,594 triangles). The original inputs were 76.86 and 131.99 MiB. These are standard GLB files with resized textures and geometry simplification; **Draco was not applied**.
- Updated Analytics occupancy colliders from the static platform; rotating holograms never block the player. Existing Systems and Warm routes remain intact.
- Added 5-stage, ~74-second EN/ES guided recruiter presentation, optional at entry and retriggerable from the world HUD. Movement pauses and the player stays put. From v0.13.8, the tour ends back on the editorial landing rather than resuming exploration automatically.
- Added proximity-triggered light pulses, brief entrance ripples, and subtle floor-strip sweeps. Reduced-motion preferences are respected.
- Existing portrait-led editorial landing, CV hologram, audio, joystick and walking/running clips are retained.

**Visual QA is still required:** model orientation, spinning geometry, mobile FPS, camera path, and final production build have not been verified in a live WebGL browser in this environment.


### v0.13.9 — Guided Tour and adaptive footsteps hotfix
- Fixed an invisible landing after the guided tour ends or is skipped by remounting the editorial landing on return.
- Footstep glow now transitions through the Systems cyan, Analytics violet and Projects amber palettes as the player approaches each room.
- See [v0.13.9 regression checks and QA notes](docs/RELEASE_v0.13.9_TOUR_HOME_AND_TRAIL_PALETTE.md).

### v0.13.8 — Original editorial landing, player glow and higher-fidelity labs

- Removed the added standalone ABOUT and DISCIPLINES pages from the landing; the original monochrome, portrait-led cover and its header, EN/ES switch, free-exploration and guided-tour options remain. Retouched mobile portrait positioning so the subject stays inside the cover.
- Guided Tour now returns the visitor to the **landing page** after completion, manual exit or skip; the hero is ready for a new session without downloading models again. Corrected the final navigation button's conflicting translation key.
- Added a genuine **player-following** light pool and small, fading ground rings at movement intervals. These complement rather than replace the doorway pulses. Effects stop emitting when the player stops and respect reduced-motion preferences.
- Reintroduced higher-quality original Meshy textures at **1536 px** for the Analytics platform and hologram assembly and **1280 px** for NEXUS Warm. Geometry and collider transforms are unchanged. The build now targets desktop DPR up to 1.85 and mobile up to 1.35 for clearer rendering at a moderate GPU cost.
- No Draco encoding claims: upgraded resources remain standard GLB. Quality depends on actual browser/GPU and must be confirmed visually.
- See [v0.13.8 release and QA notes](docs/RELEASE_v0.13.8_EDITORIAL_GLOW_VISUAL_QUALITY.md).

### v0.14.0 — Room music and performance

The entrance gesture unlocks audio. One streaming player follows the avatar or the guided stop. The hub and landing stay quiet. The volume drops while reading. The browser pauses playback in hidden tabs.

| Room | Instrumental | File |
| --- | --- | --- |
| Systems | aespa — Supernova | public/audio/systems.mp3 |
| Analytics | KATSEYE — Hootie Frutti | public/audio/data.mp3 |
| Projects | ADÉLA — Nicole Kidman | public/audio/projects.mp3 |

The audio files are supplied for this project. Check permission for public distribution before publishing. Remove legacy files matching `public/audio/*-ambient.mp3` if copying over an older checkout.

Rendering adjusts pixel density after sustained slow frames and restores it gradually. Enclosed rooms skip dense meshes in other wings. Project exhibits load in sequence. Coordinates update independently of React. The bundled DejaVu Sans subset covers English and Spanish labels.
