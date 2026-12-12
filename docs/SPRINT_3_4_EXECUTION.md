# NEXUS — Sprint 3 & 4 execution plan

**Baseline:** v0.9.2, walkable hub and 3 rooms, Mixamo Walking/Running, contextual Systems console.  
**Current working package:** v0.12.0 — editorial bilingual gateway, first-person console inspections, expanded wayfinding, three skills/case-study interfaces; Draco candidate pipeline exists but is not yet applied.  
**Working cadence:** two two-week sprints, estimated **2–15 December** and **16–29 December 2026** (dates can move with academic schedule).  
**Constraints:** preserve camera-relative third-person *exploration* and authored avatar clips, usable room floors/colliders; intentionally use first-person camera only for E-activated inspection.

## Executive decision

**Performance and presentation are prerequisites to more content.** Prioritize polished first impression, then a controlled geometry optimization, then content interactions, finally responsive/accessible release. Draco compresses geometry; it does **not** increase mesh quality or clean up Meshy artifacts. Lighting/material/texturing requires a separate quality pass.

## Definition of Ready

Every task needs: target room/station, before screenshots or current metrics, acceptance criteria, fallback for failed asset download, and a way to test without WebGL (structural) plus manual WebGL proof.

## Sprint 3 — Experience & interactions (10 working days)

| Order | Days | Item / original backlog | Output | Acceptance evidence |
| --- | --- | --- | --- | --- |
| **P0** | 1–2 | **NEX-012** / HU-01 recovery: Gateway | Responsive NEXUS introduction, real initial asset status, Enter disabled until avatar and all three labs are ready | Throttle network; disabled button until ready, enter begins aerial intro, do not claim ready before all GLB asset mounts |
| **P0** | 2–3 | **NEX-013** / HT-05 early spike: Geometry pipeline | Baseline log, loss-controlled Draco conversion of *static* room GLBs; local decoder; reversible backups | `KHR_draco_mesh_compression` present and tested; visual comparison and original colliders retained |
| **P0** | 3–5 | **NEX-014**: Visual direction & readability | Consistent materials, calibrated exposure, emissive surfaces, floor/entrance transitions; 2 screenshots/room | Avatar legible against scene; no overblown or black textures; no geometry obstruction |
| **P1** | 5–7 | **NEX-015** / HT-04 + HU-04: Nexus Analytics | Clickable hotspot(s), data/SQL/BI capability panels backed by genuine work examples | Hover feedback, keyboard and touch access, opens and closes reliably |
| **P1** | 7–9 | **NEX-016** / HU-05: Nexus Warm | 3–4 project pillars with real case-study summaries and project links only when verified | Each pillar highlights; relevant scope, role and tech demonstrated; no fictional metrics |
| **P1** | 9 | **NEX-017** / HU-07, HU-08: readable detail panel & Escape | Accessible overlays on interaction, close / return to exploration | ESC closes panel, first-person inspection transitions back to third-person on Escape; test focus recovery |
| **P0** | 10 | Sprint review & stabilization | Video + evidence logs + issues annotated with pass/fail | No broken floor, collision, animation or camera regressions |

**Sprint 3 scope control:** do not invest in animated camera cutscenes (original HU-06) before the content is understandable; instead use a deliberate first-person inspection camera only while the skill panel is open, then restore third-person avatar navigation. If behind schedule, ship Analytics + Warm as a smaller number of high-quality interactions, not many incomplete holograms.

## Sprint 4 — Optimization, quality, public release (10 working days)

| Order | Days | Item / original backlog | Output | Acceptance evidence |
| --- | --- | --- | --- | --- |
| **P0** | 1–2 | **NEX-018** / HT-05 production optimization | Optimize texture memory with WebP/KTX2 after measuring; Draco conversion finalized for static assets; evaluate avatar separately | Size comparison, no texture corruption, decode time measured, no collision drift |
| **P0** | 3–4 | **NEX-019** / HU-09 mobile & accessibility | Gesture control, responsive detail panels, readable text, keyboard/focus/contrast review | 390×844 mobile; orbit without accidental selection; touch path into every room |
| **P1** | 5 | **NEX-020** / HU-10 CV | Verified current bilingual PDF link on main terminal; downloadable | Actual PDF supplied, link works in desktop/mobile browsers |
| **P0** | 6–7 | **NEX-021** usability and performance | 3+ participants, record successful task completion, visual and GPU performance | Report includes device, network, FPS, issues and fixes |
| **P0** | 8–9 | **NEX-022** / HT-06 Vercel CI/CD | GitHub main + production Vercel deployment; lockfile and automated checks | Public HTTPS URL, no GLB/decoder 404, successful CI and production build |
| **P0** | 10 | **NEX-023** release/recruiter narrative | Screenshots, updated README and landing CTA, demo video | Recruiter can reach each room, inspect relevant skills/cases, and contact/obtain CV |

## Assets: measured baseline (binary files, not browser transfer)

| Asset | Current MiB | Strategy |
| --- | ---: | --- |
| hassen-avatar.glb | 14.03 | **Do not touch at first.** Preserve skinned skeleton, AnimationMixer clips and UVs. Dedicated animation regression QA required. |
| sala-1.glb | 3.06 | Test Draco; keep signed-off console height/offset. |
| nexus-analytics-hub-web.glb | 13.02 | Test Draco and texture pipeline; maintain independently baked collider map. |
| nexus-warm-web.glb | 13.74 | Test Draco and texture pipeline; retain pillar collision clearance. |
| nexus-core.glb | ~0.01 | negligible; do not optimize prematurely. |
| **All core assets combined** | **~43.9** | **v0.12 loads all four GLBs before entry.** The increased initial transfer is a deliberate staging choice, to be measured and optimized during Sprint 4. |

### Proposed performance gates (targets, not measured accomplishments)

- **Startup asset transfer**: target **≤10 MiB** on a representative first desktop visit after asset optimization; if avatar cannot meet this without visible loss, document exception and measure first interactive frame instead.
- **World consistency:** no mesh loading visible through the gateway; rooms can stream later, but show a useful in-world loading state until ready.
- **FPS:** aim for **≥45 FPS desktop midrange, ≥30 FPS mobile** for representative walkthroughs; benchmark at 1080p desktop and 390×844 mobile.
- **Network/CPU:** audit `Network → transferred` and `Performance`; compare Draco *download* savings against *decode* overhead.
- **Interaction quality:** all three rooms reachable; running collision tests, floor contact and ESC return pass; no persistent blank panels.
- **Accessibility:** controls usable with touch and keyboard; loading state announced; prefers-reduced-motion respected.

## Asset pipeline — safe conversion procedure

1. Run `npm run check` before converting.
2. Install dependencies and run `npm run optimize:draco` on a machine with working npm registry access. That writes candidate static-room GLBs to `.nexus-draco-previews/` **without changing the application**.
3. Verify the CLI output and compression extension, compare silhouettes/materials and *reachability* against before images. If acceptable, run `npm run optimize:draco -- --apply`. Backups are created in the git-ignored `.nexus-asset-backups/`.
4. Run `npm run check && npm run dev`; test four transitions: spawn→Systems, hub→Analytics, hub→Warm, walk→run→stop. Use `npm run build` and test produced assets on a production preview.
5. Optimize textures **separately** via glTF Transform WebP/KTX2, comparing emission, normal maps, and atlas seams; never assume Draco also solves texture download/memory.
6. Only then commit optimized room assets + decoder pipeline. Test Vercel network tab: `/draco/*.wasm` and compressed GLB both served, no 404s.

**Do not mutate source meshes or regenerate collision maps during this step.** The current static-room models were already reduced from their original Meshy exports. Re-decimating them aggressively risks destroying small panels and walkability. Draco is primarily a transport optimization, not simplification.

## Recruiter-centered definition of done

A visitor can load the app, understand the three disciplines, enter in one action, walk to any lab, inspect at least one evidence-backed item per lab, return to navigation without losing control, and access the project source/CV when supplied. The experience should be stable on a normal laptop, not just visually impressive in an authoring screenshot.

## Scope and honest status

As of preparation, **gateway code and a preview/apply Draco pipeline are implemented**. Draco encoding itself has **not** been executed here (npm registry DNS failure); future interactivity, visual QA, KTX2 textures, mobile refinements and public production deployment are **planned**, not finished. v0.9.2 gameplay and walkable room geometry are preserved in source.
