# NEXUS GLB assets — v0.13.2

These are optimized, standard glTF 2.0 binary assets, created from user-provided Meshy models. **The six environment/project GLBs are not encoded with Draco.**

- `sala-1.glb` — new Systems command exhibit, center of Room 1
- `nexus-analytics-hub-web.glb` — new Room 2 / Analytics hub
- `nexus-warm-web.glb` — new Room 3 / project gallery
- `ecovision-web.glb` — EcoVision academic project management showcase
- `alfalfa-web.glb` — Alfalfa technology operations showcase
- `tesis-web.glb` — ongoing demand forecasting research showcase
- `hassen-avatar.glb` — rigged and animated Mixamo-compatible player avatar, intentionally left unmodified
- `nexus-core.glb` — prior minimal placeholder asset

Optimization scripts: `scripts/optimize_meshy_rooms.py`. Baked room collision grids: `scripts/build-room-colliders.py`.

Original user-uploaded sources are **not bundled** in the ZIP; keep them separately when further reducing or remeshing for quality. Verify model redistribution rights before sharing this repository publicly.

Runtime Analytics v0.13.7: `nexus-analytics-platform-web.glb` (static & collidable) + `nexus-analytics-holograms-web.glb` (rotating visual only). The superseded combined `nexus-analytics-hub-web.glb` is no longer packaged.
