# NEXUS v0.13.4 — Career Hologram, Room Ambience, Mobile Controls

## Main updates

1. **Floating holographic CV model in the hub**
   - Replaced the flat placeholder sheet with the provided Meshy CV model.
   - Added hover animation, light rings, projection beam and a clear “START HERE” prompt.
   - Kept the interaction behavior (press **E** or click/tap) to open the résumé / LinkedIn interface.

2. **Ambient audio by room**
   - Added subtle looping ambience for:
     - Hub
     - Systems room
     - Analytics room
     - Projects room
   - Audio crossfades when moving between rooms so the transition feels soft instead of abrupt.
   - Volume remains intentionally low to avoid fatigue.

3. **Landing page copy enhancement**
   - Added dedicated **ABOUT** and **DISCIPLINES** sections.
   - These sections summarize strengths that are not explicitly listed in the CV, including systems thinking, spatial UX, data-informed decision support and operational delivery.

4. **Mobile experience improvements**
   - Replaced the D-pad with a **virtual joystick**.
   - Added mobile pills for:
     - Walk / Run toggle
     - Zoom in / Zoom out
     - Help
     - Contextual interaction button

## Files added
- `public/models/hassen-cv-hologram.glb`
- `public/audio/hub-ambient.wav`
- `public/audio/systems-ambient.wav`
- `public/audio/data-ambient.wav`
- `public/audio/projects-ambient.wav`

## Notes
- The imported CV model is visually integrated as a hologram, but may still benefit from later polygon or texture optimization for production deployment.
- Mobile audio playback depends on browser autoplay permissions after the visitor interacts with the landing page.
