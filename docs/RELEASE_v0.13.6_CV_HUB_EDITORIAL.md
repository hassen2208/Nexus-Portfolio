# NEXUS v0.13.6 — Centered CV and Original Editorial Landing

## UX correction

- **CV location:** world center over the main hub's physical console. `CAREER_SHEET_POSITION=[0,2.47,5.00]`; previous location was at Z=8.10, beyond the console.
- **Navigation:** CV activation distance uses hysteresis (2.7 m entering, 3.15 m leaving), so visitors can press **E** from the front walkway or either side without walking into the console collider.
- **Spin:** the imported GLB rotates a complete 360° in approximately 6.6 seconds (`CAREER_ROTATION_SPEED=0.95` rad/s). The prompt and projectors are anchored and do not spin with the model. Rotation is disabled for reduced-motion settings.
- **Double hologram:** upper and lower projection rings and low-opacity cones emit from the ceiling-facing and console-facing sides of the CV. Their light sources intensify at proximity.
- **Sightline:** moved the old static `NEXUS / OPERATIONS CORE` world-space label from the center aisle to the lab-access portal header, preventing overlapping large text.
- **Click/tap:** retained a small double-sided invisible hit proxy that can be tapped from either side. Click or **E** opens the existing résumé PDF/LinkedIn dialog.

## Landing

The **original v0.13.1 editorial hero remains unchanged**: same portrait, oversized background wordmark, monochrome palette, entry gating and motion. ABOUT and DISCIPLINES remain as **additional sections beneath the original cover**. v0.13.6 removes the boxed dashboard-card look in those sections, replacing it with typographic magazine-like layout and thin rules. Copy remains bilingual.

## QA checklist

- [ ] Spawn in hub: CV is above center reception console, rather than behind it.
- [ ] Walk toward it, and see "START HERE" / "COMIENZA AQUÍ".
- [ ] Click/tap and use **E** from front and side aisle; the CV/LinkedIn dialog opens.
- [ ] Check full continuous rotation and that the instruction text remains readable.
- [ ] Check two visible light-projection cones with upper and lower emitter rings.
- [ ] Check absence of obvious wall clipping, signs over CV or blocked passage.
- [ ] Check the original editorial landing composition at desktop and phone widths.
- [ ] Scroll down to ABOUT and DISCIPLINES, then load and enter NEXUS as before.

## Status and limitations

`npm run check` validates assets, room movement, proximity and code invariants. A real browser WebGL test and production build still need to be run where npm dependencies are available. GitHub and Vercel are **not automatically updated** by this ZIP.
