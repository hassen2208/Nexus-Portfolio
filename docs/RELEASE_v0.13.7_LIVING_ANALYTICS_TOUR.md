# NEXUS v0.13.7 — Living Data Core + Reactive World + Guided Experience

## User-requested features

### 1. Split Analytics: static platform + rotating holograms
- User-provided `Meshy_AI_nexus_hub_platform_3d_20261212_image-to-3d-texture.glb` → `public/models/nexus-analytics-platform-web.glb`.
- User-provided `Meshy_AI_nexus_hub_holograms_3d_20261212_image-to-3d-texture.glb` → `public/models/nexus-analytics-holograms-web.glb`.
- Platform stays in place, fixed to the existing 8.0 × 9.45 m Analytics laboratory. Its visible floor is aligned to y=0; foundation is buried beneath the NEXUS floor. The 4.8 m laboratory enclosure provides headroom above the low platform.
- The separate hologram scene is the only GLB rotating continuously; the platform never rotates. Three low-poly rings provide independent counter-rotating accents.
- New Analytics collision map was baked from the platform only. Hologram light effects are non-collidable. Side aisles and rear area remain connected.
- Skill projections and E-to-inspect camera are preserved. The data core slows slightly (but never freezes) while reading.
- The supplied hologram asset has a single mesh, so the imported objects rotate *together*. Individual Meshy subcomponents do not have independently authored pivots. To rotate each imported hologram separately, split the GLB into distinct named nodes with pivots in Blender/Meshy.

### Asset comparison

| Asset | Before | Optimized | Triangles |
| --- | ---: | ---: | ---: |
| Analytics platform | 76.86 MiB | 8.41 MiB | 1,630,172 → 375,126 |
| Analytics holograms | 131.99 MiB | 11.37 MiB | 3,501,224 → 512,594 |

Optimization method: attribute-aware clustering and image downsampling to 1024px. Both files are standard glTF/GLB. **No Draco extension**; optional `npm run optimize:draco` remains a separate step with preview mode and verification.

### 2. Reactive NEXUS World
- The existing AmbientFX gate pulses now respond to physical proximity or an active guided-tour scene.
- Gate rings briefly brighten, animate a soft outward wave, and illuminate short path markers.
- Effects are transient to avoid visual saturation; they use inexpensive geometry and point lights, no bloom dependency.
- `prefers-reduced-motion` removes animated bursts without removing wayfinding.

### 3. Guided Recruiter Experience
- Second landing action appears only once required assets are loaded.
- Five bilingual stages: hub introduction → Systems → Analytics → Projects → CV/contact.
- About 74 seconds total, auto advance (unless reduced-motion preference is active), plus next, previous, pause/resume, skip, and finish.
- Camera takes saved stage viewpoints. Player position is **not** teleported; avatar movement is disabled during the tour and restored on exit.
- Shows truthful case-study descriptions: EcoVision is academic coordination, Alfalfa is operations tech across seven locations, the forecasting thesis is in progress.
- Selecting a Projects stage forces its three 3D exhibits to load, even when the avatar remains in the hub.

## Regression checklist

- [ ] Launch editorial landing and confirm both Enter NEXUS and Guided Tour unlock only when initial GLBs are loaded.
- [ ] Select EN and ES; verify tour copy and HUD buttons in both languages.
- [ ] Take the guided tour from landing. Verify every camera vantage, readable descriptions, and no walls hiding the main subject.
- [ ] Pause/next/back/skip tour; confirm normal third-person WASD, Shift, camera orbit, zoom and E interaction return.
- [ ] Walk into Analytics; platform remains fixed, hologram assembly and independent rings continue rotating.
- [ ] Walk around the Analytics central core and both side aisles; verify colliders match the new platform geometry.
- [ ] Walk into each room; verify short, soft gate pulses and lighting response (without flashing).
- [ ] Open and close all inspectors and the central hub CV; confirm click and E still work.
- [ ] Inspect all three projects in Warm, including floating/rotating behaviors.
- [ ] Check mobile joystick, camera drag and guided overlay in portrait and landscape.
- [ ] Profile frame rate on desktop and mobile and build the app with `npm run build`.

## Verification limits

`npm run check` and static JavaScript/GLB tests verify source wiring and geometry, **not** actual browser rendering. No production deployment is claimed. The converted textures/geometry should be visually inspected against the originals before release.
