import assert from 'node:assert/strict';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { TOUR_STOPS, TOUR_COPY, TOUR_TOTAL_SECONDS } from '../src/content/guided-tour.js';
import { IMPORTED_ROOMS } from '../src/content/imported-rooms.js';
import { isWalkable, detectRoom, moveWithCollision } from '../src/content/world-logic.js';
import { isRoomMeshBlocked } from '../src/content/mesh-colliders.js';

const read=p=>readFileSync(p,'utf8');
assert.ok(['0.13.7','0.13.8','0.13.9','0.14.0'].includes(JSON.parse(read('package.json')).version));
assert.equal(IMPORTED_ROOMS.data.url,'/models/nexus-analytics-platform-web.glb');
assert.ok(!existsSync('public/models/nexus-analytics-hub-web.glb'),'Superseded combined room must not be shipped');
function checkGLB(name,maxMB,maxFaces){
  const file='public/models/'+name;
  const buf=readFileSync(file);
  assert.equal(buf.toString('ascii',0,4),'glTF');
  assert.equal(buf.readUInt32LE(4),2);
  assert.equal(buf.readUInt32LE(8),buf.length);
  assert.ok(buf.length<maxMB*1048576,`${name}: size budget`);
  const json=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)).toString('utf8'));
  assert.ok(json.images?.length>=1&&json.materials?.length>=1,`${name}: textures/materials missing`);
  assert.ok(!json.extensionsRequired?.includes('KHR_draco_mesh_compression'),`${name}: false Draco claim`);
  const primitive=json.meshes[0].primitives[0];
  const tris=json.accessors[primitive.indices].count/3;
  assert.ok(tris>50000&&tris<maxFaces,`${name}: polygon budget`);
  return {bytes:buf.length,triangles:tris};
}
const platform=checkGLB('nexus-analytics-platform-web.glb',12,450000);
const holograms=checkGLB('nexus-analytics-holograms-web.glb',15,600000);
assert.ok(platform.bytes<76856861*.2, 'Platform optimization ratio target');
assert.ok(holograms.bytes<131993919*.13, 'Hologram optimization ratio target');
for(const [label,x,z] of [
 ['front entry',0,-11.3],['left aisle',-3.25,-14.6],['right aisle',3.25,-14.6],['back',0,-19.1]
]){
  assert.ok(isWalkable(x,z),`Analytics ${label} blocked`);
  assert.equal(detectRoom(x,z),'data');
}
assert.ok(isRoomMeshBlocked('data',0,-15.25),'New platform center must collide');
const moving={x:0,z:-11.75},v={x:0,z:-20};
assert.ok(isWalkable(moving.x,moving.z));
moveWithCollision(moving,v,.38);
assert.ok(moving.z>-12.5,'Running must not tunnel through new central core');
const complex=read('src/three/Complex.jsx');
const assembly=read('src/three/AnalyticsHolograms.jsx');
const asset=read('src/three/ImportedRoomAsset.jsx');
for(const token of ['AnalyticsHolograms','<ImportedRoomAsset id="data"','onHologramsLoaded','analyticsModelReady'])assert.ok(complex.includes(token),`Missing data integration ${token}`);
for(const token of ["'/models/nexus-analytics-holograms-web.glb'",'pivot.current.rotation.y+=','Math.min(delta','.28','innerRing.current.rotation.z','outerRing.current.rotation.z','crownRing.current.rotation.z'])assert.ok(assembly.includes(token),`Holograms missing ${token}`);
assert.ok(!assembly.includes('meshCollider'),'Moving visuals must not be baked into collision grid');
assert.ok(asset.includes('IMPORTED_ROOMS[id].url'),'Platform loader still resolves room config');
assert.equal(TOUR_STOPS.length,5);
assert.equal(TOUR_TOTAL_SECONDS,74);
assert.deepEqual(TOUR_STOPS.map(s=>s.id),['intro','systems','data','projects','finish']);
for(const stop of TOUR_STOPS){
  assert.equal(stop.eye.length,3);assert.equal(stop.target.length,3);
  assert.ok(stop.eye.every(Number.isFinite)&&stop.target.every(Number.isFinite));
  for(const locale of ['en','es']){
    const item=TOUR_COPY[locale][stop.id];
    assert.ok(item.title.length>10&&item.body.length>65,`${locale}/${stop.id} missing substantive content`);
    assert.ok(item.tags.length>=3);
  }
}
assert.ok(TOUR_COPY.en.projects.body.includes('thesis'));
assert.ok(TOUR_COPY.es.projects.body.includes('Alfalfa'));
assert.ok(TOUR_COPY.en.projects.body.includes('in progress'));
const entry=read('src/components/EntranceScreen.jsx');
assert.ok(entry.includes("beginEntry('guided')")&&entry.includes("beginEntry('free')"));
assert.ok(entry.includes('disabled={!canEnter||exiting}'),'Guided tour must not bypass asset readiness');
const app=read('src/App.jsx');
for(const key of ['tourIndex','<GuidedTour','guideStop={tourStop}','setTourIndex(null)','onStartTour','GuidedTour'])assert.ok(app.includes(key),`Missing App tour wiring ${key}`);
const scene=read('src/components/Scene.jsx');
assert.ok(scene.includes('if (guideStop) {'),'Tour must get camera control');
assert.ok(scene.includes('|| guideStop) {'),'Avatar must not move while touring');
assert.ok(read('src/three/ProjectShowcases.jsx').includes('load||forceLoad'),'Tour must show project models');
const fx=read('src/three/AmbientFX.jsx');
for(const k of ['playerRef','triggerAt','arrivalMaterial','activeRoom===id'])assert.ok(fx.includes(k),`Reactive lighting missing ${k}`);
assert.ok(read('src/styles.css').includes('prefers-reduced-motion:reduce'),'Honor reduced motion');
console.log(`PASS v0.13.7: platform ${(platform.bytes/1048576).toFixed(2)} MiB / ${platform.triangles} triangles, holograms ${(holograms.bytes/1048576).toFixed(2)} MiB / ${holograms.triangles} triangles, connected paths, 5-step bilingual guided tour, reactive entry lights`);
