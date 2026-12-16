import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CAREER_SHEET_POSITION, CAREER_ROTATION_SPEED, isNearCareerSheet } from '../src/content/profile.js';
const src = p => readFileSync(p, 'utf8');
const file = src('src/three/HubCareerSheet.jsx');
const hub = src('src/three/Complex.jsx');
const landing = src('src/components/EntranceScreen.jsx');
const css = src('src/styles.css');

assert.match(JSON.parse(src('package.json')).version, /^0\.(14\.0|13\.(6|7|8|9))$/);
assert.deepEqual(CAREER_SHEET_POSITION, [0,2.47,5], 'CV should hover over the central hub console');
assert(CAREER_ROTATION_SPEED >= 0.75 && CAREER_ROTATION_SPEED <= 1.2,
  'CV should complete a readable full turn in roughly 5–8 seconds');
assert(isNearCareerSheet(0,2.6), 'CV must be interactable from the front aisle');
assert(isNearCareerSheet(2.35,5), 'CV must be interactable from the console side aisle');
assert(!isNearCareerSheet(5,5), 'No activation from the far wall');
assert(file.includes('pivot.current.rotation.y +='), 'Model must spin continuously, not oscillate');
assert(file.includes('CAREER_ROTATION_SPEED'), 'Spin speed must use shared constant');
assert(file.includes('<ProjectionRing y={-1.51}') && file.includes('<ProjectionRing y={1.52}'),
  'Career hologram needs upper and lower projection hardware');
assert((file.match(/<cylinderGeometry/g)||[]).length === 2,
  'Upper and lower projection light cones expected');
assert(file.includes('reducedMotion'), 'Respect reduced motion');
assert(hub.includes('position={[0,3.35,-2.05]}'), 'Hub signage should no longer overlap CV');
assert(!hub.includes('position={[0,2.68,3.08]}'), 'Old centered text overlaps hologram');
const heroStart = landing.indexOf('<div className="editorial-hero"');
const heroEnd = landing.indexOf('<section className="editorial-bottom"');
const extendedStart = landing.indexOf('<section className="editorial-panels"');
const version=JSON.parse(src('package.json')).version;
if(version==='0.13.8'||version==='0.13.9'||version==='0.14.0') {
  assert(heroStart>0 && heroStart<heroEnd && extendedStart===-1,
    'Original editorial cover and entry must be preserved without extra sections');
} else {
  assert(heroStart>0 && heroStart<heroEnd && heroEnd<extendedStart,
    'Original editorial hero and entry must remain before additional sections');
}
assert(landing.includes('<div className="editorial-hero-title" aria-hidden="true">NEXUS</div>'));
assert(landing.includes('<img src="/images/hassen-portrait.webp"'));
assert(landing.includes('disabled={!canEnter||exiting}'), 'Entry must remain gated by loading');
assert(css.includes('Keep the entire original editorial cover as-is'));
console.log('PASS v0.13.6: central hub CV, 360° rotation, dual projectors, approach interaction, original editorial hero');
