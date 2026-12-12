# NEXUS v0.13.2 — Implementation and QA report

## Goals addressed

1. Reduce intro animation stutter without replacing the editorial landing.
2. Replace the room assets with the six supplied GLBs while preserving passage dimensions and floor heights.
3. Build three real-time project holograms (EcoVision, Alfalfa, Thesis), each anchored above the sculpted display platforms in Warm.
4. Open a project with `E` when approaching its stand. The selected object rotates to a stop; the first-person inspection displays the creator's role, scope and evidence.
5. Preserve the avatar rig, camera-relative movement and bilingual system.

## Geometry and placement

- **Sala 1:** the supplied new model has a substantially different aspect ratio from the old bridge. It is therefore fitted as a central command exhibit inside the original enclosed Systems room at `(-9, -7.58)`, approximately 4.70 m wide × 3.40 m deep × 3.20 m high, with its usable surface at y=0. The original, already-tested console proximity/collision proxy remains in place. **Visually verify console surfaces before final acceptance.**
- **Analytics:** unchanged world center `(0, -15.25)` and playable 8.0 × 9.45 m room. Decorative foundation is below y=0; the generated collision map was rebuilt from the new optimized GLB.
- **Warm:** unchanged relocated center `(12.5, -8.2)` and 8.0 × 9.33 m enclosed area. Model floor corresponds to original source y≈−0.12 and remains at world y=0. Body-height obstacles were rebaked from the new mesh at Y scale 7.4.
- **Warm display stands** — world `(x,z)` positions: EcoVision `(10.30,-6.50)`, Alfalfa `(14.70,-6.50)`, Thesis `(12.50,-10.60)`; projection emitters are lifted onto existing plinth surfaces (Y≈0.9). The small rotating project models float above each emitter. At runtime, their exact visual relationship to pillar surfaces should be verified and adjusted if necessary.

## Dynamic interactions

- The 3D scene uses `ProjectShowcases.jsx`; the exhibit GLBs are lazy-loaded once the avatar approaches the Warm wing.
- Each display has its own animated scene transform. If the visitor inspects a display, its angular velocity eases toward zero. Other models keep turning.
- `nearestProject()` searches nearby stands with a 2.35 m interaction radius (plus 0.33 m hysteresis for the previously nearby stand).
- Only `E` or a click within range opens a project; proximity alone displays an interaction hint.
- The camera focuses on the **selected pillar** in a temporary first-person reading view, then reverts to normal third-person exploration after Escape.
- The project descriptions are bilingual and evidence-led: EcoVision is presented as an academic PM-focused case, Alfalfa as real multi-location technology operations, and Thesis as *in-progress* university demand forecasting research.
- To keep pointer events inexpensive, the loaded Meshy models opt out of raycasting. An invisible 12-segment proxy sphere handles clicks and hover instead.

## Visual effects and performance

- Transparent emissive cones and rings simulate projected light from each pedestal. No expensive postprocessing bloom, dynamic shadow mapping or additional effect libraries were added.
- Portrait/text/portal introduction animations now use only `opacity` and `transform`. No changing blur, backdrop filters or drop shadows are interpolated during the reveal.
- GLB/WebGL initialization is deferred 1.2 s to let the landing composition finish its GPU-friendly reveal.
- Canvas uses `frameloop="demand"` before Enter and the normal frame loop during exploration. This avoids running an unnecessary continuous 3D animation underneath the static intro.
- All four *main* assets (avatar, Systems, Analytics, Warm) still gate the Enter button, preserving the approved no-pop-in requirement. Project artifacts load separately near Warm.

## Optimization

See `ASSET_OPTIMIZATION_v0.13.2.json` for input/output sizes and geometry counts. This build uses standard GLB meshes and JPEG texture resizing; **it is not Draco encoded**. The optional Draco pipeline is retained separately. The animated avatar was not altered.

## Automated validation

Run `npm run check`. Validates the existing navigation/animation tests plus a v0.13.2 regression covering:
- New six optimized GLBs and size/triangle budgets;
- Bilingual cases and evidence;
- Valid nearby project interaction targets outside mesh colliders;
- Independent showcase transforms, safe low-cost raycasting, delayed project GLB loading;
- Landing animation / asset startup wiring;
- Connectivity from the hub to rooms 2 and 3 and their principal aisles.

The new Meshy Warm model has decorative rear pockets that are disconnected from the actual room entrance. The baking process now marks those pockets solid rather than treating isolated geometric space as navigable floor. On the current 20 cm reachability sampling, Analytics has 100% connected playable cells; Warm has around 92% of its remaining declared floor connected.

## Manual acceptance checklist — **not yet complete**

- [ ] Landing enters smoothly under realistic network throttling; no large filter/blur animation stutter.
- [ ] `Enter NEXUS` unlocks only after avatar and all three room GLBs finish loading, and the world renders without missing models.
- [ ] Walk and run animations continue, camera rotates smoothly and player never falls through floors.
- [ ] Systems's new detailed model does not block side aisles or hide the existing `E` console experience.
- [ ] Analytics and Warm assets are centered, textured and correctly sized with floors flush to the corridor.
- [ ] Walk from hub through Warm and around each featured project, without walking through model furniture.
- [ ] Each of the three GLBs renders over its corresponding pillar, floats and rotates while unselected.
- [ ] E at each pillar stops that **one** model and shows the correct bilingual case study in first person; Escape restores third-person controls and rotation.
- [ ] Hover/click interactions do not create noticeable frame stutter.
- [ ] Verify mobile GPU performance, Safari/Firefox compatibility, and public production build.

## Outstanding Sprint 4 work

- Authored Idle cycle, avatar asset-size reduction, measured FPS and download metrics;
- Optional verified Draco or KTX2 pipeline with in-browser decode checks;
- Screen-reader keyboard/accessibility review;
- Usability testing with at least three users;
- CI, Vercel deployment and recruitment-ready public demo.
