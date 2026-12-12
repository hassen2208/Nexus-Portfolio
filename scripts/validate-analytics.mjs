import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { IMPORTED_ROOMS } from '../src/content/imported-rooms.js';
import { ANALYTICS_SKILLS } from '../src/content/stations.js';
import { shouldShowAnalyticsHub, ANALYTICS_OPEN_RADIUS, ANALYTICS_CLOSE_RADIUS } from '../src/content/analytics-proximity.js';
import { isWalkable, detectRoom } from '../src/content/world-logic.js';
import { MESH_COLLIDER_GRID } from '../src/content/mesh-colliders.js';

const data=IMPORTED_ROOMS.data;
assert.equal(data.url, '/models/nexus-analytics-platform-web.glb');
assert.equal(data.position[0], 0, 'Analytics is centered on corridor X=0');
assert.equal(data.position[2], -15.25);
assert.ok(data.heightScale>8.0&&data.heightScale<10.0,'Platform base is buried, not raised above the floor');
assert.equal(ANALYTICS_SKILLS.length, 4);
assert.equal(new Set(ANALYTICS_SKILLS.map(s=>s.id)).size,4);
for(const s of ANALYTICS_SKILLS){
  for(const key of ['id','label','headline','detail','evidence','wall'])
    assert.ok(s[key]?.length>=2,`Missing ${key} for ${s.id}`);
  assert.ok(s.tags.length>=3);
}
assert.ok(ANALYTICS_CLOSE_RADIUS>ANALYTICS_OPEN_RADIUS);
assert.ok(!shouldShowAnalyticsHub(0,-10.5), 'No projection while still outside the room');
assert.ok(shouldShowAnalyticsHub(3.1,-15.25), 'Left/right side aisle should activate core');
assert.ok(shouldShowAnalyticsHub(-3.1,-15.25), 'Opposite side aisle should activate core');
assert.ok(!shouldShowAnalyticsHub(3.1,-10.7), 'No projection through exterior walls');
assert.ok(!isWalkable(0,-15.25), 'Central imported console is a physical obstacle');
for(const [label,x,z] of [['entry',0,-11.25],['left',-3.25,-15.25],['right',3.25,-15.25],['back',0,-19.0]]){
  assert.ok(isWalkable(x,z),`${label} must have walkable space`);
  assert.equal(detectRoom(x,z),'data',`${label} belongs to Analytics`);
}
assert.ok(!isWalkable(-2.95,-10.51),'Front wall left of the portal must collide');
assert.ok(!isWalkable(2.95,-10.51),'Front wall right of the portal must collide');
assert.ok(isWalkable(0,-10.51),'Front entrance must remain accessible');
assert.ok(MESH_COLLIDER_GRID.data.rows.join('').includes('1'),'GLB collisions must exist');
const asset=readFileSync('public/models/nexus-analytics-platform-web.glb');
assert.equal(asset.toString('ascii',0,4),'glTF');
assert.ok(asset.length < 16 * 1048576, 'Platform runtime asset must be compact');
const holo=readFileSync('public/models/nexus-analytics-holograms-web.glb');
assert.equal(holo.toString('ascii',0,4),'glTF');
assert.ok(holo.length < 16 * 1048576,'Animated hologram asset must be compact');
const files={
  'src/three/Complex.jsx':['AnalyticsEnclosure','<ImportedRoomAsset id="data"','<AnalyticsRoomUI','<AnalyticsHolograms'],
  'src/three/AnalyticsRoomUI.jsx':['WallCapability','useFrame','onSelectSkill'],
  'src/components/Scene.jsx':['shouldShowAnalyticsHub','onAnalyticsProximityChange','analyticsNearRef'],
  'src/App.jsx':['analyticsNearby','selectedAnalyticsSkill','onSelectSlide','inspectionRoom'],
};
for(const [name,tokens] of Object.entries(files)){
  const source=readFileSync(name,'utf8');
  for(const token of tokens)assert.ok(source.includes(token),`${name}: missing ${token}`);
}
console.log('PASS: separately optimized Analytics platform/holograms, wall capabilities, collisions and doorway');
