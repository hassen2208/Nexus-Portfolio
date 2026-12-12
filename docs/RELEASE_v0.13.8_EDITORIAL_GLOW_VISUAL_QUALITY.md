# NEXUS v0.13.8 — Editorial, Returning Tour, Walking Glow, Enhanced Textures

## Scope delivered

1. Restored the **single editorial cover** with portrait, NEXUS wordmark, navigation and CTA. Standalone ABOUT and DISCIPLINES sections removed from the user-facing page. No changes to the existing three in-world capability rooms or their text.
2. The five-stop guided tour **returns to the landing** when finished, skipped, or explicitly exited. The Canvas remains mounted and GLB caches are preserved. The camera resets its introductory refs when leaving the world. The last-step button now has a distinct translation property (`finishLabel`) instead of colliding with the last stop data.
3. Added `src/three/PlayerTrail.jsx`: fixed-size ring/halo pool, glowing footstep marks at travel intervals, floor aura, cyan light near the moving avatar. Active during free exploration only, no particle systems or postprocessing dependency. Stops emitting immediately when idle, but prior rings fade naturally. Honors reduced-motion preference.
4. Regenerated **higher-resolution images from the exact original user-supplied Meshy GLBs**, while keeping the optimized geometry, textures/UV mappings and world-space transforms:
   - Analytics platform: **1024 → 1536 px** textures; ~8.41 → ~9.51 MiB.
   - Analytics holograms: **1024 → 1536 px** textures; ~11.37 → ~12.68 MiB.
   - Warm gallery: **1024 → 1280 px** textures; ~13.67 → ~14.22 MiB.
   - Sala 1 already retains 1536 px textures, left intact.
   - Total public static assets: ~92.96 MiB. This excludes compiled JS/CSS overhead and must be checked against the host's deployment limits.
5. Increased maximum renderer DPR slightly (desktop 1.6→1.85, mobile 1.2→1.35); visible gains will vary by hardware.

## Acceptance tests / QA

- [x] `npm run check` passes (includes previous tests plus v0.13.8 regression checks).
- [x] All three upgraded GLB sources parse and retain their textures/materials.
- [x] Navigation reachability tests remain green (data: 100%, projects: 92% of labeled walkable grid).
- [x] Changes scoped to landing, tour exit, visible walking glow and static asset image quality; original avatar, authored walk/run clips, model transforms, baked collisions and projector interactions unchanged.
- [ ] Verify WebGL scene and animations in a browser (`npm run dev`).
- [ ] Inspect mobile viewport (portrait must not clip; user can reach both CTAs).
- [ ] Test guided tour auto-finish, skip, exit, then start a fresh free-exploration session.
- [ ] Confirm footstep glow and lamps are visible while walking **and** running (W / Shift + W); no glow buildup while idle.
- [ ] Inspect analytics platforms and Warm materials at low and high zoom; check texture fidelity and FPS before committing to higher-detail settings.
- [ ] Run `npm run build`, publish to GitHub / Vercel, and verify live URL after real browser QA.

## Performance / transparency

The glow uses a fixed, reusable pool of lightweight meshes—no mesh allocation on each frame. HDR bloom was **not added**, so the result is a deliberate light/ring effect, not full-screen bloom. The texture resolution and DPR increases trade download, GPU memory and fill rate for visual detail. **Draco was not applied** to these files.

**No live WebGL or production build has been verified in this environment.** Do not mark visual or deployment acceptance criteria as done until tested.
