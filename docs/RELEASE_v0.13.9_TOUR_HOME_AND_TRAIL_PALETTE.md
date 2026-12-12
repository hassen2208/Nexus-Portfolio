# NEXUS v0.13.9 — Guided Tour Return & Reactive Step Palette

This patch is scoped to two user-reported regressions from v0.13.8. It intentionally does not change room assets, rigging, movement or the editorial home design.

## Issue 1 — Invisible landing after ending Guided Tour

**Root cause:** `EntranceScreen` was always mounted, even when `entered` was true. After selecting either entry mode, its internal `exiting` flag stayed true. When the guided tour called `setEntered(false)`, the same component became visible again with `editorial-landing--exit`, which applies an animation ending with `opacity:0` and `pointer-events:none`. The 3D canvas was visible, but the invisible landing blocked a usable return.

**Fix:** Mount `<EntranceScreen />` only while `!entered`. React unmounts it completely after entering and mounts a fresh instance when a guided tour ends or is skipped. The new instance initializes `exiting=false` and retains the existing ready-state gating.

**Acceptance checklist:**
1. From landing: select Guided Tour; then Finish on scene 5 -> original editorial landing is visible, clickable, and shows Enter NEXUS and Guided Tour.
2. Repeat Guided Tour; select Exit to Landing from scene 2 -> same successful landing.
3. Press Escape during any tour scene -> return to landing.
4. Press Enter NEXUS again after completing or canceling tour -> free movement is functional.
5. In EN and ES, the tour returns without a blank screen or opaque overlay.

## Issue 2 — All footsteps remain cyan near laboratories

**Root cause:** Footstep mesh materials, the small ground aura, and the localized point light had a hardcoded cyan color. The trail received no room or threshold context.

**Fix:** New pure `src/content/trail-theme.js` calculates a smooth proximity blend to the nearest room gate (systems cyan, data violet, projects amber) and uses the active room's full palette after crossing its doorway. `PlayerTrail` interpolates the current color, updates the moving light/aura, and preserves the selected tint on each new footprint until it fades.

**Acceptance checklist:**
1. Walk from hub toward Systems: pale mint fades into bright cyan/blue.
2. Walk from hub toward Analytics: trail gradually becomes violet/purple.
3. Walk from hub toward Warm: trail gradually becomes orange/amber.
4. Leave any room: color returns smoothly toward the hub pale mint.
5. Shift to run: the colors stay correct with the same fade; no hopping or tint resets.
6. Reduced-motion preference continues to hide animated footstep marks.

## Verification

`npm run check` runs the existing regression suite plus `scripts/validate-v0139.mjs`. That script validates all three approach palettes and verifies that the tour landing is conditionally mounted. JS/JSX syntax parsing is performed separately.

**Still requiring a local browser:** visual verification of the actual hue, the tour-end animation, touch controls and real-time frame performance. No WebGL production build is claimed until it runs on a machine with installed dependencies.
