import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { IMPORTED_ROOMS } from '../src/content/imported-rooms.js';
import { STATIONS, WORLD_BOUNDS, PLAYER_SPAWN } from '../src/content/stations.js';
import { MESH_COLLIDER_GRID, isRoomMeshBlocked } from '../src/content/mesh-colliders.js';
import { detectRoom, isWalkable, WALL_COLLIDERS } from '../src/content/world-logic.js';
import { INSPECTION_ANCHORS } from '../src/content/experience-copy.js';
import { shouldShowProjectsHub } from '../src/content/projects-proximity.js';
const read = name => readFileSync(name,'utf8');
assert.ok(['0.13.1','0.13.2','0.13.3','0.13.4','0.13.5','0.13.6','0.13.7','0.13.8','0.13.9','0.14.0'].includes(JSON.parse(read('package.json')).version));
const x=IMPORTED_ROOMS.projects.position[0];
assert.equal(x,12.5);
assert.equal(STATIONS[2].position[0],x);
assert.ok(WORLD_BOUNDS.maxX>x+IMPORTED_ROOMS.projects.width/2);
assert.equal(INSPECTION_ANCHORS.projects.position[0],x);
assert.equal(INSPECTION_ANCHORS.projects.eye[0],x);
assert.ok(shouldShowProjectsHub(x+2.5,-8.2));
assert.ok(!shouldShowProjectsHub(8.5,-8.2));
assert.ok(isRoomMeshBlocked('projects',x,-8.2),'mesh collider must move together with visual asset');
assert.ok(!isRoomMeshBlocked('projects',9,-8.2),'old map position must no longer block the walkway');
assert.ok(isWalkable(PLAYER_SPAWN[0],PLAYER_SPAWN[2]));
for(const [label,px,pz] of [
 ['long east corridor',8.5,-3], ['new portal approach',12.5,-3],
 ['Warm center door',12.5,-3.65], ['Warm left aisle',10,-8.1],
 ['Warm right aisle',15,-8.2], ['Warm rear passage',12.5,-11.7]
]) assert.ok(isWalkable(px,pz),`${label} blocked`);
for(const [label,px,pz] of [
 ['Warm near wall',9.57,-3.5], ['Warm far wall',15.43,-3.5],
 ['Warm central exhibit',12.5,-8.2], ['exterior east edge',17.25,-8.2]
]) assert.ok(!isWalkable(px,pz),`${label} must collide`);
assert.equal(detectRoom(12.5,-8),'projects');
assert.notEqual(detectRoom(8,-8),'projects');
const complex=read('src/three/Complex.jsx');
const fx=read('src/three/AmbientFX.jsx');
const style=read('src/styles.css');
assert.ok(complex.includes('Warm clear-span entrance'));
assert.ok(complex.includes('<AmbientFX reducedMotion={reducedMotion}/>'));
assert.ok(!complex.includes('position={[9,3.7,-8.3]}'));
assert.ok(complex.includes('w={11.5} d={4.2}'));
assert.ok(!complex.includes('position={[6.98,.022,-1.43]}'));
assert.ok(fx.includes('GatePulse') && fx.includes('HubEnergy'));
assert.ok(fx.includes('if(reducedMotion)return'));
assert.ok(style.includes('NEXUS 0.13.1 / Editorial Studio'));
assert.ok(style.includes('background:#fbfaf8'));
assert.ok(style.includes('object-fit:contain'));
assert.ok(read('src/components/EntranceScreen.jsx').includes('ready&&!active&&!failed'));
assert.ok(!read('src/App.jsx').includes('PROTOTYPE v0.13.0'));
console.log('PASS v0.13.1: relocated Warm model/collider/camera, clear-span corridor, open entrance, bilingual editorial gateway, low-cost/reduced-motion lighting FX');
