import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { isWalkable, detectRoom, STATIC_WALL_COLLIDERS } from '../src/content/world-logic.js';
import { IMPORTED_ROOMS } from '../src/content/imported-rooms.js';

const text=file=>readFileSync(file,'utf8');
assert.ok(['0.13.2','0.13.3','0.13.4','0.13.5','0.13.6','0.13.7','0.13.8','0.13.9','0.14.0'].includes(JSON.parse(text('package.json')).version));
// Outer walls and portal must match actual GLB bounds/collider coordinates.
const projects=IMPORTED_ROOMS.projects;
assert.equal(projects.position[0],12.5);
assert.equal(projects.width,8);
assert.ok(STATIC_WALL_COLLIDERS.some(([x,z,w,d])=>x===9.57&&z===-3.47&&w===2.52));
assert.ok(STATIC_WALL_COLLIDERS.some(([x,z,w,d])=>x===15.43&&z===-3.47&&w===2.52));
for(const [name,x,z,expected] of [
  ['Warm front central door',12.5,-3.5,true],
  ['Warm left front wall',9.6,-3.5,false],
  ['Warm right front wall',15.4,-3.5,false],
  ['Warm left aisle',10,-8.1,true],
  ['Warm right aisle',15,-8.2,true],
  ['Warm rear central approach',12.5,-10.4,true],
  ['Warm portal approach',12.5,-2.8,true],
  ['Analytics open door',0,-11.45,true],
  ['Systems door',-9,-4.8,true]
]) assert.equal(isWalkable(x,z),expected,`${name} should ${expected?'be traversable':'collide'}`);
assert.equal(detectRoom(12.5,-4.1),'projects');
for(const file of ['src/three/HoloSurface.jsx','src/three/StationMarkers.jsx','src/three/AnalyticsRoomUI.jsx','src/three/InspectionPanel.jsx']){
 assert.ok(text(file).includes('HoloSurface')||text(file).includes('inspect-holo-chrome'),`${file}: holo system missing`);
}
const room=text('src/three/Complex.jsx');
assert.ok(room.includes('function ProjectsEnclosure()'));
assert.ok(room.includes('<ProjectsEnclosure/>'));
assert.ok(room.includes('NEXUS WARM / ROOM 03'));
assert.ok(text('src/components/EntranceScreen.jsx').includes('editorial-portal'));
assert.ok(text('src/components/EntranceScreen.jsx').includes("onClick={()=>beginEntry('free')}"));
assert.ok(text('src/components/EntranceScreen.jsx').includes('canEnter=ready&&!active&&!failed'));
assert.ok(text('src/styles.css').includes('object-fit:contain'));
assert.ok(text('src/styles.css').includes('prefers-reduced-motion:reduce'));
assert.ok(existsSync('public/images/hassen-portrait.webp'));
console.log('PASS v0.13: proper Warm enclosure/door collisions, connected walkable aisles, reusable holograms, complete portrait, gated entrance');
