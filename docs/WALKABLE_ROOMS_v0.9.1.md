# NEXUS v0.9.1 — Walkable imported Rooms 02 & 03

## Original problem reported in browser screenshots

Both optimized Meshy scenes rendered as **raised display dioramas** in front of the avatar. The code had aligned the bottom of the supplied GLB podium with world Y=0 rather than the room's actual finished floor. In addition, the 6.5m footprint made the modeled walls ~1.8m high and visually cramped. Previous collision boxes roughly matched only three arbitrary objects.

## Corrected coordinate plan

| Feature | Analytics (Room 02) | Warm / Projects (Room 03) |
| --- | --- | --- |
| Center x,z | 0, −15.25 | 9, −8.20 |
| Playable footprint | 8.0m × 9.45m | 8.0m × 9.33m |
| GLB source interior floor Y | −0.141 | −0.138 |
| Scene height scale | 6.6× | 7.0× |
| Resulting headroom | ~3.52m | ~3.51m |
| Source podium buried below floor | ~1.63m | ~1.57m |
| Entrance/corridor | Same as v0.9.0 (near Z −10.68) | Same as v0.9.0 (near Z −3.73) |
| Geometry source | `nexus-analytics-web.glb` | `nexus-warm-web.glb` |

### Geometry-to-world transform

For each imported room the GLB is centered in the horizontal plane and scaled **independently** in X, Y and Z. Meshy created a diorama with disproportionate physical height to width; this corrects the ceiling without needing to replace or visibly deform 3D items with a separate model.

The Y translation uses `−sourceFloorY × heightScale`, not `−bounds.min.y × scale`. This submerges the thick sculpted pedestal **under** the procedural slab while keeping the visible room flooring at **world Y ≈ 0**. A flush floor seam bridges the existing portal to the entrance. Back walls and floor regions were extended behind the entrances; Room 01 and the hub were not moved.

## Collision / navigation architecture

`python scripts/build-room-colliders.py` reads each **optimized GLB** (without browser access) and identifies geometry intersecting the avatar's standing body between 0.32m and 1.75m above the rebased floor. It samples triangle centers, vertices, edge midpoints and expands occupied cells by 0.27m for player radius. The baked output is `src/content/mesh-colliders.js`:

- 0.16m per collision cell; data 53×63, projects 53×62
- 788 blocked cells in Analytics; 1,150 in Projects
- Ground and submerged base are excluded from obstacle geometry
- Surrounding world boundaries and existing corridor/room doors still use lightweight rectangular barriers
- `src/content/world-logic.js` refuses movement off the joined walkable floor shapes or into baked mesh obstacles
- `moveWithCollision()` uses ≤0.08m substeps and independent X/Z resolution, preserving sliding along obstacles and preventing tunneling at running speed
- Baked collision exists even before `ImportedRoomAsset.jsx` has finished loading its GLB

This is **ground-plane capsule navigation**, not a full 3D collider mesh or physics engine. Rebuild collision data after resizing or materially editing either imported GLB. Rendering is independent from the 2D collision grid, so manual checking of walls and floor contact is still necessary.

## Automated acceptance criteria — passed

`npm run check` verifies the optimized GLBs are structurally intact, the models are large enough for the character, both bases are submerged, portal approaches are passable, the model-derived colliders block intended central props, walkable floor is contiguous and the character can travel from the hub to each entrance, side passage and rear corridor section.

A 0.20m-resolution flood fill found:

| Lab | Reachable walkable cells | Reachable share |
| --- | ---: | ---: |
| Analytics | 1,044 / 1,287 | 81% |
| Projects / Warm | 1,030 / 1,072 | 96% |

The inaccessible remainder is predominantly behind central consoles and peripheral scenery; there is still an unblocked path from the hub to the rear of both rooms. These are **logical navigation tests**, not rendered GPU/playtest evidence.

## Manual browser verification still required

1. Walk from the hub into each new room without any stepping/climbing or sudden change in foot height.
2. Confirm the avatar is inside the environment and walls have natural ~3.5m height, not next to a separate podium.
3. Walk **around** the Analytics core and each side of the Projects display pillars; do not walk through props or walls.
4. Run along a corridor while holding Shift into the room; no tunneling through thin objects.
5. Reach the side and rear floor without falling off an edge or entering black space.
6. Orbit and zoom the third-person camera inside each room; watch for ceiling occlusion.
7. Check that Rooms 1–3, avatar Idle/Walking/Running and System holograms behave as before.
8. Inspect a production build on a computer with npm dependencies. The authoring runtime cannot currently confirm a live Vite/browser render.

**Do not claim visual acceptance, achieved FPS or deployed public URL until those are independently checked.**
