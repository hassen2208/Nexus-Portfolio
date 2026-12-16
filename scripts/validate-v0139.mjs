import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TRAIL_COLORS, trailThemeAt } from '../src/content/trail-theme.js';
import { TOUR_STOPS } from '../src/content/guided-tour.js';

const read = file => readFileSync(file,'utf8');
const pkg=JSON.parse(read('package.json'));
assert.ok(['0.13.9','0.14.0'].includes(pkg.version));

// 1) Tour regression: React must fully UNMOUNT the landing when entering,
// otherwise its retained exiting=true CSS makes the next visit invisible and
// non-interactive. No invisible overlay is allowed after the tour finishes.
const app=read('src/App.jsx');
const landing=read('src/components/EntranceScreen.jsx');
const guided=read('src/components/GuidedTour.jsx');
const css=read('src/styles.css');
assert.match(app,/\{!entered\s*&&\s*<EntranceScreen\b/,
  'Landing must remount with fresh state when returning from guided tour');
assert.match(app,/const onEndTour=useCallback\(\(\)=>\{[\s\S]*?setTourIndex\(null\);[\s\S]*?setEntered\(false\);/,
  'Tour must clear index AND display landing on exit');
assert.ok(app.includes('onExit={onEndTour}'), 'Tour exit callback must be connected');
assert.ok(landing.includes('const [exiting,setExiting]=useState(false)'), 'Entrance animation starts non-exiting');
assert.ok(landing.includes('if(entered)return null'), 'Landing hides while exploring');
assert.ok(guided.includes('onClick={onExit}') && guided.includes('onExit()'),
  'Skip and completion must both exit tour');
assert.ok(css.includes('.editorial-landing--exit'), 'Exit transition remains supported');
assert.equal(TOUR_STOPS.length,5);

// 2) Step glow regression: near every laboratory door there must be a gradual
// palette change. Strictly increasing proximity should strengthen the target.
assert.notEqual(TRAIL_COLORS.systems,TRAIL_COLORS.data);
assert.notEqual(TRAIL_COLORS.data,TRAIL_COLORS.projects);
assert.notEqual(TRAIL_COLORS.hub,TRAIL_COLORS.systems);
assert.deepEqual(trailThemeAt(0,5,null), {id:'hub',strength:0});
for (const gate of [
  {id:'systems',x:-9,z:-4.25},
  {id:'data',x:0,z:-10.51},
  {id:'projects',x:12.5,z:-3.47},
]) {
  const near=trailThemeAt(gate.x,gate.z+.8,null);
  const far=trailThemeAt(gate.x,gate.z+4.2,null);
  assert.equal(near.id,gate.id);
  assert.equal(far.id,gate.id);
  assert.ok(near.strength>far.strength, `${gate.id}: closer visitor needs stronger tint`);
  assert.ok(near.strength>.6, `${gate.id}: visible near-door color`);
  assert.deepEqual(trailThemeAt(gate.x,gate.z,gate.id),{id:gate.id,strength:1});
}
const fromRoom=trailThemeAt(0,5,'projects');
assert.equal(fromRoom.id,'projects');
assert.equal(fromRoom.strength,1);
const scene=read('src/components/Scene.jsx');
const trail=read('src/three/PlayerTrail.jsx');
assert.ok(scene.includes('activeRoom={roomId}'), 'Trail must receive room identity from scene');
for(const required of ['trailThemeAt(player.x,player.z,activeRoom)',
  'currentTint.current.lerp','lamp.current.color.copy(currentTint.current)',
  'auraMat.current.color.copy(currentTint.current)',
  'rings.current[at]?.material.color.copy(currentTint.current)',
  'discs.current[at]?.material.color.copy(currentTint.current)']) {
  assert.ok(trail.includes(required),`Trail palette disconnected: ${required}`);
}
console.log('PASS v0.13.9: no invisible landing after guided tour; continuous palette transitions at all three room entrances');
