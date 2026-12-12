# NEXUS v0.13.0 — visual cohesion, access, holographic frames

## What changed

- **Landing:** cinematic dark editorial design with progressive entrance animation, a subtle architectural portal behind the NEXUS wordmark and the **entire supplied portrait** (no image crop). EN/ES selection and the real WebGL load-gated Enter button are retained. Reduced-motion preference disables choreography.
- **Projects / Room 03:** architectural enclosure on actual room footprint: side/rear walls, front partition with accessible centered door, translucent roof with overhead beams, corridor-edge lighting and floor-level transition. Two matching front-wall AABB colliders added; preexisting baked GLB furniture colliders preserved. Room 02's enclosure remains unchanged.
- **Consistent holographic system:** reusable `src/three/HoloSurface.jsx` polygonal emissive-style frame powers wall/pillar capability markers in Systems, Analytics and Warm. The world-space anchored Html inspection card receives chamfered edges, visual chrome, scanning lines and layered contrast. Content and EN/ES text remain identical to v0.12.
- Avatar, walking/running mixer, camera, asset files and GLB geometry unchanged.

## QA / acceptance

`npm run check` now includes `scripts/validate-v013.mjs`. This checks structural matches between the room-3 enclosure and colliders, door/aisle reachability, and UI assets. Visual rendering, responsive behavior, model occlusion and production build require browser/GPU QA.

Inspect systems, Analytics, and Warm in both languages; verify text remains readable at scene inspector eye positions; test warm lab entrance/exit at running speed. Landing Enter should only enable when all four GLBs report ready.
