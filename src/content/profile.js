/** Central hub career showcase. Coordinates match the walkable hub footprint.
 * The PDF is the November 2026 Product Operations resume and may be replaced
 * by a more general portfolio CV at the same URL without changing code.
 */
export const CAREER_SHEET_POSITION = [0, 2.47, 5.00];
export const CAREER_SHEET_MODEL_URL = '/models/hassen-cv-hologram.glb';
export const CAREER_ROTATION_SPEED = 0.95; // radians/second (~6.6 seconds per full turn)
export const RESUME_PDF = '/resume/Hassen_Ortiz_Resume.pdf';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/hassen-ortiz/';
export const GITHUB_URL = 'https://github.com/hassen2208/Nexus-Portfolio';

export function isNearCareerSheet(x,z,wasNear=false) {
  if(!Number.isFinite(x)||!Number.isFinite(z)) return false;
  const threshold = wasNear ? 3.15 : 2.70; // Slightly larger so first interaction feels obvious.
  return Math.hypot(x - CAREER_SHEET_POSITION[0], z - CAREER_SHEET_POSITION[2]) <= threshold;
}
