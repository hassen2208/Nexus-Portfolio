# NEXUS gateway and Draco workflow — v0.10.0

## What is implemented

- Startup overlay is shown while the **initial** scene loads. The avatar and imported Systems bridge report readiness only after actual component mounting. The button stays disabled until both are ready and the current loading manager is idle.
- Initial 3D Canvas mounts *behind* the gateway; the aerial camera introduction is paused until the visitor clicks **ENTER NEXUS**. It is still a single 3D exploration path; the loading UI is not a 2D fallback mode.
- Analytics and Warm keep their on-demand loading near the avatar. The gateway's percentage **does not include deferred rooms**. The existing central loading indicator is still shown for subsequent asset streaming.
- `useGLTF` is configured for self-hosted Draco decoding at `/draco/`; the `predev` and `prebuild` npm scripts copy decoder assets bundled with the installed `three` package.
- `npm run optimize:draco` prepares *static room* Draco candidate GLBs in a git-ignored preview directory. `-- --apply` overwrites their original public locations only after all have validated and creates local backups.

## Execute optimization on your computer

```bash
npm install
npm run check
npm run dev
# Validate gateway, entering, room navigation and animation visually.
# Then close the dev server and run:
npm run optimize:draco
# Inspect size changes and candidate geometry before applying.
npm run optimize:draco -- --apply
npm run check
npm run dev
npm run build
```

The CLI needs npm access to fetch `@gltf-transform/cli` if not installed or cached. The `optimize:draco` script verifies `KHR_draco_mesh_compression` in every output file and checks that the generated GLB declares the expected number of compressed primitives. `npm run check` is **not** sufficient to certify visual fidelity or runtime decode performance.

## Test matrix

1. Load with DevTools **Network → Slow 3G**. Gateway shows initial progress and its button stays disabled until readiness; entry starts the aerial transition rather than skipping it.
2. Re-load at regular speed; confirm the button is enabled and no loading flash reveals an unfinished avatar.
3. Enter Systems and check console popup, orientation, materials and collisions.
4. Approach Analytics/Warm; note that they stream after entering, not as part of gateway progress. Confirm they are still full-size walkable rooms.
5. Verify the authored Walking/Running animations, zoom and camera-recenter gesture.
6. After applying Draco, confirm GLB geometry renders and local `/draco/` files return 200 in Network. Check for `KHR_draco_mesh_compression` using the GLB JSON inspection in the compression script.
7. Compare screenshots side-by-side. Models must not have lost terminals, charts, project pillars or walkable floor geometry.

## Known limitations

- **No actual Draco-encoded models in this package.** The npm registry was unavailable in the authoring environment, so this package contains unmodified GLBs plus the *ready-to-run encoding workflow*. No compression savings are claimed yet.
- The source imported mesh topology and UVs remain as they were in v0.9.2. Draco cannot repair quality lost during original decimation.
- Room textures now use GPU-supported anisotropic sampling (up to 8×) on the imported GLBs; this is a rendering-quality adjustment rather than an asset re-export. Compare visual detail versus GPU cost.
- Landing page and decoder behavior need live browser + production build QA; only static validators can run here.
- Improving model appearance requires separate calibration of PBR materials, texture resolution, lighting, and screen readability; deferred for hands-on visual review.
