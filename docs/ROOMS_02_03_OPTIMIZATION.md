# NEXUS v0.9.0 — Rooms 02 and 03: user-supplied Meshy models

## Mapping

| Room | Original model | Production asset | Usage |
| --- | --- | --- | --- |
| **02 — Data & Analytics** | `nexus_analytics_diora.glb` | `public/models/nexus-analytics-web.glb` | Detailed data intelligence laboratory, holographic dashboards and a central analytics workstation |
| **03 — Projects & Operations** | `nexus_warm_diorama_ro.glb` | `public/models/nexus-warm-web.glb` | Warm amber sci-fi project command room, floating showcase holograms and project pillars |

The imported environments **replace** the generic props in those rooms. The oversized procedural preview holograms were removed to keep the detailed Meshy interiors readable; their future interactive data/project content remains on the Sprint 3 backlog. **Room 01, the hub, player controller and avatar animations were not changed.**

## Asset optimization results

| Metric | Analytics before | Analytics after | Warm before | Warm after |
| --- | ---: | ---: | ---: | ---: |
| GLB size (MiB) | 58.08 | **8.33** | 76.57 | **13.74** |
| Triangles | 1,789,128 | **373,450** | 2,426,406 | **625,573** |
| Vertices | 946,710 | **187,276** | 1,319,609 | **329,707** |
| Embedded JPEG texture resolution | 2048 px | **1024 px** | 2048 px | **1024 px** |
| Asset size reduction | | **85.7%** | | **82.1%** |
| Triangle reduction | | **79.1%** | | **74.2%** |

### What changed

1. Attribute-aware spatial clustering groups nearby positions while keeping UV seams and differently oriented normals separate. Collapsed or duplicate triangles are removed. This is an approximate mesh simplification method; it is **not** topology-perfect quadric decimation. Very small geometry details may disappear and texture seams should be checked visually.
2. Normals use normalized signed 8-bit storage, UVs normalized 16-bit, vertex positions remain Float32. The result is ordinary glTF 2.0, no runtime mesh-decoder extensions required.
3. The three opaque embedded textures for each room were resampled from 2048 to 1024 pixels and recompressed to JPEG quality 80. Original materials are retained.
4. The app now **lazy-loads each new model only after the player comes within 10 world units**. This reduces initial network transfer and GPU setup during the hub's opening view. The room remains cached after first load.
5. **Updated in v0.9.1:** the imported model is auto-centered and dimensioned as a full room with distinct X/Z footprint and vertical scale. Its *interior walkable floor* aligns with world Y=0; the original decorative pedestal is submerged. Actual avatar-height obstacles are baked from mesh geometry into a 16cm occupancy grid, with swept player collision. See [walkable-room report](WALKABLE_ROOMS_v0.9.1.md).

Original models are **not** committed to the web project. They are retained separately by the author for any higher-quality re-export or further iteration.

## QA / acceptance status

- [x] GLB 2.0 structure validates; images, materials, normals, UVs and triangles remain present.
- [x] Optimized files decode with the installed `trimesh` GLB reader; bounding boxes match source.
- [x] `npm run check` verifies mapping, size, geometry budgets, bounds, doors and aisle proxies.
- [ ] Vite dev browser, WebGL rendering, material colors and shading verified visually.
- [ ] Confirm doors remain visually open and modeled pillars match coarse collider locations.
- [ ] Performance profile on midrange desktop and mobile hardware.
- [ ] Publish and verify production Vercel build and public URL.

Production source remains at v0.9.0 until browser QA is complete. Do not count visual acceptance or real-world FPS as verified based on structural checks alone.
