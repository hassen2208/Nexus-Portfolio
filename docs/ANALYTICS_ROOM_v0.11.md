# NEXUS Analytics — Room 02 / Sprint 3 / v0.11.0

## User story

As a visitor exploring NEXUS in third person, I want to enter a clearly enclosed Analytics lab, walk around its central data core, and inspect evidence-led data skills through illuminated wall projections and one central contextual detail hologram.

## Model integration

- Source (user-provided): `Meshy_AI_nexus_analytics_hub_20261117_image-to-3d-texture.glb`.
- Optimized runtime asset: `public/models/nexus-analytics-hub-web.glb` (13.02 MiB, 551,303 triangles from 62.21 MiB and 1,886,612 triangles).
- Conversion: `scripts/optimize_meshy_rooms.py` using spatial attribute-aware clustering, 1536px JPEG texture resizing and no decoder extension. **This is not Draco compression.** The Draco candidate pipeline remains available separately.
- Center: world `(x=0, z=-15.25)` aligned with the Room 02 corridor axis.
- Playable room footprint: **8.00 x 9.45m**, model height approximately **4.39m** above walkable floor.
- Real interior floor measured at source y ≈ `-0.315`, with decorative foundation sunk approximately **0.82m below world y=0**.
- Transform and URL: `src/content/imported-rooms.js`; rendered through `src/three/ImportedRoomAsset.jsx`.
- Original Analytics diorama removed from runtime assets to avoid duplicate downloads; Nexus Warm, Sala 1 and the animated avatar are unchanged.

## Enclosed architecture

`src/three/Complex.jsx` builds side walls, rear wall, two front wall wings, an unobstructed central doorway, a lintel and translucent upper roof. This physically and visually bounds Room 02; the wall proxies are mirrored in `src/content/world-logic.js`.

The glass roof is semitransparent to reduce third-person camera obstruction at steep zoom. This is a visual accommodation, **not camera-height collision solving**.

## Walkable regions / physics

- `scripts/build-room-colliders.py` samples the new optimized GLB geometry and regenerates `src/content/mesh-colliders.js` at **16cm resolution**, dilated by a **27cm player radius**.
- The giant analytics core is blocked; the visitor travels on **both side circulation aisles** and around the back.
- No floor elevation changes, portals or jump controls introduced.
- The BFS structural QA checks that all 1,054 walkable grid cells found at 20cm sampling in Room 02 connect to the entrance. This is a logic/model geometry check, not visual gameplay certification.

## Contextual UI

- New: `src/three/AnalyticsRoomUI.jsx` and `src/content/analytics-proximity.js`.
- The center detail hologram is anchored **over the middle of the imported room** (`x=0, z=-15.25`), not in front of the door.
- Four selectable wall projections are positioned on the **left/right inner walls** at z=-13.75 and z=-17.55, distributed around the actual physical core.
- Proximity threshold: open at 3.35m, close at 4.05m, to avoid flicker while walking around obstacles. No activation while standing in the exterior corridor.
- Upon proximity, all wall projections and the central detail appear with a smooth opacity transition (honors reduced-motion preferences); they fade back out on leaving.
- `E` rotates the selected capability, clicking a projection selects it, and touch users get a NEXT SKILL button.
- Capability descriptions: SQL and data preparation; Power BI and dashboards; demand forecasting **clearly marked as ongoing research**; multi-location Toast POS / MarketMan reporting workflows.

## Acceptance and manual QA

- [x] GLB valid / 13.02MiB, mesh and texture checks passed.
- [x] Rebuilt geometry-based collsion grid from the new mesh.
- [x] Hub-to-room, side aisle and rear-zone BFS passed.
- [x] No authored character animations changed; existing asset checks passed.
- [x] Four capability copies have verifiable, non-inflated descriptions.
- [ ] Visual browser check: center, lighting, ceiling, doorway clearance.
- [ ] Visual browser check: wall holograms look like **wall projections** and not objects floating in the walkway.
- [ ] Visual browser check: central panel remains legible from both side aisles and through camera rotation.
- [ ] Performance evaluation on a typical laptop/mobile GPU.
- [ ] Production build and browser animation QA.

### How to test

```bash
npm install
npm run check
npm run dev
```

Enter NEXUS, walk through Lab 02, follow an aisle toward the center, then press `E` or click a lit wall capability. Move back toward the exit and verify both the wall and central holograms fade out. Walk along both side aisles and behind the core, then try walking into the core and through the front wall wings to confirm collision.

This version changes **only the Analytics environment and its navigation/interactions**, plus supporting tests/docs. GitHub and Vercel have not been updated from this archive.
