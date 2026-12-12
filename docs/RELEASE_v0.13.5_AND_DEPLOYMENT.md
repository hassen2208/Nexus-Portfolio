# NEXUS v0.13.5 — Release notes and publishing checklist

## Changes

- Finalized **ABOUT** and **DISCIPLINES** English/Spanish landing copy with evidence-based recruiter positioning.
- Refined technical and career messaging; no unsupported claims about deployed forecasting systems or academic project leadership.
- **Career model optimized** from 56.81 MiB to 7.01 MiB, preserving glTF 2.0 compatibility. The source is not included separately in the public bundle.
- Fixed the career hologram's scene clone/material lifecycle: no rebuilding on proximity changes and no high-poly pointer raycasting.
- **Mobile analogue joystick** now writes to a shared motion ref, avoiding app-wide React re-rendering for every finger movement.
- Added an **audio opt-in** in the HUD, with distinct subtle ambience for the central hub and each lab. Sound fades when changing rooms and quiets during inspection. Audio remains **off by default**.
- Re-encoded four audio tracks from WAV to broadly supported MP3, ~79 KiB each.
- Added focus-visible styles and refined tactile hover/active feedback, with reduced-motion support.
- Updated README and created the GitHub Actions CI workflow.

## Deployment prerequisites

1. Confirm user has permission to redistribute all generated/uploaded models, textures, and the public CV.
2. On local machine with Node.js 20.19+ or 22.12+: run `npm install`, `npm run check`, and `npm run build`.
3. Test in Chromium, Safari mobile, and Firefox: walk/run animations, press E, inspect three rooms, LinkedIn/CV, mobile joystick, audio toggle and first entrance.
4. Publish to the existing `hassen2208/Nexus-Portfolio` repository: use the standard Git commands below (no Windows-only publishing scripts). Do not force push.
5. Import the GitHub repository into Vercel: choose **Vite**, **npm run build**, **dist**. Select a suitable Node.js version supported by Vite 7.
6. Wait for a successful deployment URL and open it. Add it to the GitHub `About` website field and to the top of README.
7. Check network use and frame rate on real low-/mid-range mobile hardware. The site is not considered production-verified until this is complete.

## Publishing with Git (Windows, macOS or Linux)

NEXUS uses standard Git rather than custom `.cmd` or `.ps1` publishing helpers. Clone the existing repository, then copy the **contents** of this project directory into the clone (not the top-level folder itself). Preserve the clone's `.git` folder and remove obsolete tracked files if needed.

```bash
git clone https://github.com/hassen2208/Nexus-Portfolio.git
cd Nexus-Portfolio
# Copy the updated project files into this folder before the next commands.
npm install
npm run check
npm run build
git add -A
git commit -m "fix: NEXUS v0.13.9 release and CI"
git push origin main
```

Vercel automatically starts a new deployment after the push if its GitHub integration is connected. A failing check should be investigated before publishing. Do not force-push to replace history.

## Limits of validation in this delivery

Source and asset checks can pass without confirming a browser build, actual room audio, device FPS, or animation blending quality. Current internet restrictions prevented installing dependencies and running a full Vite build inside this environment. **No live production URL is claimed.**
