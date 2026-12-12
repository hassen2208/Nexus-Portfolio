import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { IMPORTED_ROOMS } from '../src/content/imported-rooms.js';
import { MESH_COLLIDER_GRID, isRoomMeshBlocked } from '../src/content/mesh-colliders.js';
import { isWalkable, detectRoom, onWalkableFloor, moveWithCollision } from '../src/content/world-logic.js';
import { PLAYER_SPAWN, WORLD_BOUNDS } from '../src/content/stations.js';

function rawGLB(url){
  const buf=readFileSync(new URL('../public'+url,import.meta.url));
  assert.equal(buf.toString('ascii',0,4),'glTF');
  assert.equal(buf.readUInt32LE(4),2);
  assert.equal(buf.readUInt32LE(8),buf.byteLength);
  const length=buf.readUInt32LE(12);
  assert.equal(buf.toString('ascii',16,20),'JSON');
  return { json:JSON.parse(buf.subarray(20,20+length).toString('utf8')),bytes:buf.length };
}
for(const [id,config] of Object.entries(IMPORTED_ROOMS)){
  const {json,bytes}=rawGLB(config.url);
  assert.ok(bytes<16*1048576,`${id}: optimized GLB exceeds 16MiB`);
  assert.ok(json.images?.length===3&&json.materials?.length,`${id}: missing texture/materials`);
  assert.equal(json.extensionsRequired,undefined,`${id}: requires a decoder`);
  const prim=json.meshes[0].primitives[0];
  const triangles=json.accessors[prim.indices].count/3;
  assert.ok(triangles>100000&&triangles<700000,`${id}: geometry count`);
  const pos=json.accessors[prim.attributes.POSITION];
  const span=pos.max.map((v,i)=>v-pos.min[i]);
  const sceneHeight=(pos.max[1]-config.sourceFloorY)*config.heightScale;
  if (id==='data') {
    // The new split Meshy export contains only the stationary PLATFORM.
    // Architecture provides 4.8m room headroom; holograms are a separate
    // animated, non-collidable asset.
    assert.ok(sceneHeight>.35 && sceneHeight<1.8,`data platform should be low and walkable, got ${sceneHeight.toFixed(2)}m`);
  } else {
    assert.ok(sceneHeight>=3.35,`${id}: ${sceneHeight.toFixed(2)}m headroom too small`);
  }
  const foundationDepth=(config.sourceFloorY-pos.min[1])*config.heightScale;
  assert.ok(foundationDepth>.8,`${id}: podium foundation was not submerged`);
  const sx=config.width/span[0],sz=config.depth/span[2];
  assert.ok(sx>0&&sz>0&&sx<7&&sz<7,`${id}: unreasonable resize`);
  assert.ok(Math.abs((pos.min[1]-config.sourceFloorY)*config.heightScale+foundationDepth)<1e-5);
  const grid=MESH_COLLIDER_GRID[id];
  assert.ok(grid.width>40&&grid.height>50&&grid.rows.length===grid.height);
  assert.ok(grid.rows.every(row=>row.length===grid.width),`${id}: corrupt collider rows`);
  const blocked=grid.rows.join('').split('').filter(c=>c==='1').length;
  assert.ok(blocked>250,`${id}: no mesh-derived obstacles`);
  const x=config.position[0],z=config.position[2];
  assert.ok(isWalkable(x,z+config.depth/2-.45),`${id}: entrance is physically blocked`);
  assert.ok(onWalkableFloor(x,z-config.depth/2+.5),`${id}: back half has no floor`);
  assert.equal(detectRoom(x,z-3),id,`${id}: far side not recognized as the same room`);
  console.log(`PASS ${id}: ${Math.round(bytes/1048576*100)/100} MiB, ${triangles.toLocaleString('en-US')} triangles; room ${config.width.toFixed(2)}x${config.depth.toFixed(2)}m, headroom ${sceneHeight.toFixed(2)}m, buried foundation ${foundationDepth.toFixed(2)}m, ${blocked} blocked cells`);
}
assert.ok(isRoomMeshBlocked('data',0,-14.0),'Data core must be a real mesh-based obstacle');
assert.ok(isRoomMeshBlocked('projects',12.5,-8.2),'Project central display must collide');
assert.ok(isWalkable(-3.25,-14.6),'Analytics left perimeter aisle must remain walkable');
assert.ok(isWalkable(3.25,-14.6),'Analytics right perimeter aisle must remain walkable');
assert.ok(!isWalkable(0,-15.25),'The imported analytics core must be solid');
assert.ok(isWalkable(15,-8.2),'Project side aisle must remain walkable');
assert.ok(!isWalkable(0,-20.6),'Do not walk out behind Analytics');
assert.ok(!isWalkable(17.35,-8),'Do not walk out through Projects outer wall');
assert.ok(isWalkable(PLAYER_SPAWN[0],PLAYER_SPAWN[2]),'Player must spawn on the floor');
// Deliberately use a large displacement that would jump clean across the
// Analytics core if the collision were only checked at the final endpoint.
const nearCore={x:0,z:-11.75}, run={x:0,z:-20};
assert.ok(isWalkable(nearCore.x,nearCore.z));
assert.ok(isWalkable(nearCore.x,nearCore.z+run.z*.38),'far side is free (tunneling regression)');
const outcome=moveWithCollision(nearCore,run,.38);
assert.equal(outcome.blockedZ,true,'running must not tunnel through core');
assert.ok(nearCore.z>-12.45,'character must stop before obstacle');
assert.equal(run.z,0,'blocked component of velocity must be cleared');

// Regression: every room and both sides of its central obstacles MUST connect
// to the spawn through open floors, corridors and the doors. No isolated podiums.
const step=.20, x0=WORLD_BOUNDS.minX,z0=WORLD_BOUNDS.minZ;
const nx=Math.ceil((WORLD_BOUNDS.maxX-x0)/step),nz=Math.ceil((WORLD_BOUNDS.maxZ-z0)/step);
const idx=(x,z)=>Math.floor((z-z0)/step)*nx+Math.floor((x-x0)/step);
const floor=new Uint8Array(nx*nz),seen=new Uint8Array(nx*nz);
for(let row=0;row<nz;row++)for(let col=0;col<nx;col++){
  floor[row*nx+col]=+isWalkable(x0+(col+.5)*step,z0+(row+.5)*step);
}
const start=idx(PLAYER_SPAWN[0],PLAYER_SPAWN[2]);
assert.equal(floor[start],1);
const q=[start];seen[start]=1;
for(let j=0;j<q.length;j++){
  const cell=q[j],col=cell%nx;
  for(const delta of [-nx,nx,-1,1]){
    if(delta===1&&col===nx-1||delta===-1&&col===0)continue;
    const next=cell+delta;
    if(next<0||next>=seen.length||seen[next]||!floor[next])continue;
    seen[next]=1;q.push(next);
  }
}
for(const [label,x,z] of [
  ['Systems doorway',-9,-4.8],['Systems left aisle',-11,-7.25],
  ['Analytics doorway',0,-11.45],['Analytics left aisle',-3.25,-14.6],
  ['Analytics right aisle',3.25,-14.6],['Analytics far end',0,-18.75],
  ['Projects doorway',12.5,-4.45],['Projects left aisle',10,-8.1],
  ['Projects right aisle',15,-8.2],['Projects rear central approach',12.5,-10.4],
]){
  assert.ok(isWalkable(x,z),`${label}: geometry collision`);
  assert.equal(seen[idx(x,z)],1,`${label}: cannot be reached from hub`);
}
for(const id of ['data','projects']){
  let passable=0,accessible=0;
  for(let row=0;row<nz;row++)for(let col=0;col<nx;col++){
    const i=row*nx+col;
    if(!floor[i])continue;
    const x=x0+(col+.5)*step,z=z0+(row+.5)*step;
    if(detectRoom(x,z)!==id)continue;
    passable++;if(seen[i])accessible++;
  }
  assert.ok(accessible/passable>.75,`${id}: only ${Math.round(accessible/passable*100)}% of walkable interior is connected`);
  console.log(`PASS ${id}: ${accessible}/${passable} walkable grid cells connected to entrance (${Math.round(accessible/passable*100)}%)`);
}
console.log(`PASS accessible hub → both full-size rooms, all aisles and rear sectors; ${q.length} cells connected`);
