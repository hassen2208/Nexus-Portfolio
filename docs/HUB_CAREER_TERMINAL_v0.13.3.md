# v0.13.3 — Hub career terminal

## Interaction
- New floating physical document centered at (0, 2.12, 8.10) in the main hub, away from the original reception-console collider. No collision added; the avatar can walk around it.
- Near the document: a context hint appears. Press E or click the document to open a readable HTML profile window. Escape / Close returns to exploration without changing camera orientation.
- The modal embeds a local, one-page PDF, with working View PDF, Download Resume, LinkedIn and GitHub links.
- PDF path: `/public/resume/Hassen_Ortiz_Resume.pdf` (published at `/resume/Hassen_Ortiz_Resume.pdf`). The supplied document is a November 2026 English Product Operations CV; replace it with a general, updated portfolio CV at the *same filename* when available.
- LinkedIn: https://www.linkedin.com/in/hassen-ortiz/
- Controls and overlay translated into English and Spanish; PDF remains English.
- Animation and player movement pause while the modal is open, preserving the 3D world and third-person camera.

## QA
- `npm run check` includes structural regression checks for PDF, URLs, locale keys, distance and app wiring.
- Manual browser QA: initial hub -> approach sheet -> E -> PDF renders -> LinkedIn opens safely in new tab -> Escape -> resume walk. Repeat with touch controls, language switch and reduced motion.
- No production build or end-to-end WebGL render has been verified in this authoring environment.

## Privacy and distribution
The PDF includes contact information intended for recruiter visibility. Review contents before deploying the repository publicly. Do not use arbitrary resume-scraping or data-exfiltration endpoints.
