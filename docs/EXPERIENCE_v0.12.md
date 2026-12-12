# v0.12.0 — Editorial gateway, first-person console inspections and wayfinding

## Purpose

Address reported usability issues on v0.11: the 5.7 m Systems screen blocked the scene and avatar, hovered in front of the imported model, and activated automatically; navigating between the rooms was confusing; the original sci-fi loading screen did not match the supplied editorial reference.

## Implementation

- **Not proximity auto-open.** Approaching a station sets a contextual instruction; `E` opens inspection. `Escape` closes inspection. Arrow keys, `E`, pointer tabs and mobile/accessible buttons switch slides. The avatar is hidden and locomotion paused only while inspecting.
- **Camera:** `ThirdPersonCamera` interpolates toward a predefined eye-level view aimed at a world-space anchor located at each room model's center. After leaving, the camera smoothly returns to follow mode. The existing third-person movement/rig remains unchanged.
- **Placement:** Systems anchor `(-9,2.22,-7.58)` is at the imported "Sala 1" bridge center (`SYSTEMS_BRIDGE_POSITION [-9,0,-7.58]`); not at the room entrance. Analytics `(0,2.23,-15.25)` matches its imported model center; Warm `(9,2.22,-8.2)` matches its hub center.
- **Readability:** `@react-three/drei` `Html` projects an accessible DOM slide layout from that world anchor; CSS makes it readable at desktop/mobile sizes. This differs intentionally from the old huge Troika Text panel intersecting geometry. Transitions use entry scale/fade and per-slide animated directional wipe; respects reduced-motion preferences.
- **Walled capabilities:** Analytics retains its inner wall projections, now localized. Systems and Warm have four secondary clickable interior wall/pillar markers, while the primary reading surface is at the central anchor. All are hidden until inspection opens.
- **Navigation:** the two cross-corridor ground planes and corresponding logical walkable rectangles have been widened without moving the imported rooms or their collision grids. Additional illuminated routes and an on-screen wayfinding legend show left / forward / right destinations.
- **Editorial gateway:** portrait supplied by project owner (not AI-generated), oversized NEXUS masthead, restrained black/white palette, bilingual selector. The all-model gate checks avatar + Systems + Analytics + Warm readiness AND loading manager. Enter button is never enabled on a fabricated progress value.

## QA checklist (manual)

1. Load in an uncached browser; verify the portrait appears; `Enter NEXUS` is disabled until all 4 model assets mount and `useProgress` is no longer active.
2. Switch landing EN/ES; verify layout holds at 1440x900 and 390x844 and the selected language persists into the 3D HUD and inspected skills.
3. Enter NEXUS, turn/run/zoom; verify original authored Walking/Running still work and rooms 01/02/03 are reachable through the wider indicated corridors.
4. Approach the Systems desk; **only the E hint** appears. Confirm NO oversized hologram before pressing E.
5. Press E; verify first-person camera aims at the center of the imported bridge, avatar disappears, text is readable, and clicking each of four tabs triggers a clean transition.
6. Press Escape; verify third-person view returns and avatar is controllable.
7. Repeat for Analytics and Warm, including clicking perimeter/pillar projections. Check no new collision obstacles were introduced.
8. Change language while a slide is open; verify selected slide persists and copy changes without reset.
9. Throttle connection, simulate failed asset download, and check loading error state (do not enter partially loaded scene).
10. Run `npm run build` and `npm run preview` on a machine with dependencies installed. Check performance on desktop and mobile; expected full GLB startup transfer can exceed 43 MiB.

## Acceptance limitations

Structural validation and browser-independent gate/collider regression checks are complete, but the integrated WebGL app has not been visually QA-tested on a real GPU in this environment. The editorial preview is a static HTML/CSS render, not evidence of a fully integrated production build. Draco encoding and advanced asset optimization remain planned tasks.
