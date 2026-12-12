import { WORLD_BOUNDS } from './stations.js';
import { IMPORTED_ROOMS } from './imported-rooms.js';
import { isRoomMeshBlocked } from './mesh-colliders.js';

/** Conservative static enclosure/corridor collider proxies, in world metres.
 * Mesh-generated colliders below cover REAL furniture and wall shapes inside
 * Rooms 02 and 03. Keep this array to outer structural barriers only.
 */
export const STATIC_WALL_COLLIDERS = [
  // Hub
  [-5.9,5.0,.36,9.5],[5.9,5.0,.36,9.5],[0,10.4,12.1,.4],
  [-4.8,-2.3,1.8,.4],[4.8,-2.3,1.8,.4],
  // Room 01 — unchanged
  [-9,-10.35,7.9,.37],[-12.72,-7.65,.4,5.8],[-5.28,-7.65,.4,5.8],
  // Room 02 now extends back 9.45m instead of 6.55m
  [0,-20.14,8.5,.36],[-4.17,-15.35,.30,9.65],[4.17,-15.35,.30,9.65],
  [-2.91,-10.51,2.5,.28],[2.91,-10.51,2.5,.28], // Analytics closed front, 3.3m central entrance
  // Room 03 is a true 8 x 9.33m room instead of a 4.9m diorama
  [12.5,-12.94,8.5,.36],[8.33,-8.25,.3,9.40],[16.67,-8.25,.3,9.40],
  [9.57,-3.47,2.52,.28],[15.43,-3.47,2.52,.28], // Warm front walls; central 3.34m portal
  // Hub reception console (not included in camera wall clearance)
  [0,5.0,3.7,2.0],
];

/** Keep the proven original Sala 1 workstation collision unchanged.
 * Rooms 02/03 use geometry-derived baked mesh maps, not hand-placed boxes.
 */
export const FURNITURE_COLLIDERS = [
  [-9,-6.35,3.3,1.55],
];
export const WALL_COLLIDERS = [...STATIC_WALL_COLLIDERS, ...FURNITURE_COLLIDERS];

/** The union of connected walkable floors. The avatar cannot leave the level
 * and hover over the dark background; all room floors match world y=0.
 */
export const WALKABLE_FLOORS = [
  [-6.0,6.0,-2.5,10.4],       // main hub
  [-1.85,1.85,-12.3,-2.1],   // corridor toward Analytics
  [-9.25,-1.80,-5.45,-1.23],  // western approach to Systems
  [1.80,13.6,-5.45,-1.23],   // eastern approach: lengthened, column-free Warm corridor
  [-12.9,-5.1,-10.45,-3.46], // Room 01
  [-4.18,4.18,-20.14,-10.48],// Room 02
  [8.33,16.67,-12.94,-3.47],// Room 03, shifted east by +3.5m
];
const PLAYER_RADIUS=0.29;
function hitsBox(x,z,[cx,cz,w,d],radius=PLAYER_RADIUS){
  return Math.abs(x-cx)<w/2+radius&&Math.abs(z-cz)<d/2+radius;
}
export function onWalkableFloor(x,z){
  // Coordinates already account for the walls; don't shrink every doorway
  // a second time by PLAYER_RADIUS or the passages could become too narrow.
  return WALKABLE_FLOORS.some(([minX,maxX,minZ,maxZ])=>
    x>=minX&&x<=maxX&&z>=minZ&&z<=maxZ);
}
export function isWalkable(x,z){
  if(x<WORLD_BOUNDS.minX+PLAYER_RADIUS||x>WORLD_BOUNDS.maxX-PLAYER_RADIUS||
     z<WORLD_BOUNDS.minZ+PLAYER_RADIUS||z>WORLD_BOUNDS.maxZ-PLAYER_RADIUS)return false;
  if(!onWalkableFloor(x,z))return false;
  if(WALL_COLLIDERS.some(b=>hitsBox(x,z,b)))return false;
  // Project-room furniture, walls and data-core shapes extracted from the
  // real GLB surface; this is always active, even while the asset lazy-loads.
  return !isRoomMeshBlocked('data',x,z)&&!isRoomMeshBlocked('projects',x,z);
}
/** Swept, axis-separated displacement: a single frame at running speed can
 * cross a 16cm occupancy cell. Splitting the step keeps solid pillars and
 * thin panels from being tunneled through even on slow mobile frames.
 * Sliding along walls is preserved. `position` and `velocity` are mutable refs.
 */
export function moveWithCollision(position,velocity,dt){
  const dx=velocity.x*dt,dz=velocity.z*dt;
  const steps=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.08));
  const stepX=dx/steps,stepZ=dz/steps;
  let blockedX=false,blockedZ=false;
  for(let i=0;i<steps;i++){
    if(!blockedX&&Math.abs(stepX)>1e-9){
      if(isWalkable(position.x+stepX,position.z))position.x+=stepX;
      else{blockedX=true;velocity.x=0;}
    }
    if(!blockedZ&&Math.abs(stepZ)>1e-9){
      if(isWalkable(position.x,position.z+stepZ))position.z+=stepZ;
      else{blockedZ=true;velocity.z=0;}
    }
  }
  return { blockedX, blockedZ };
}

export function detectRoom(x,z){
  if(Math.abs(x+9)<3.75 && z<-3.55 && z>-10.55)return 'systems';
  const d=IMPORTED_ROOMS.data;
  if(Math.abs(x-d.position[0])<d.width/2+.14&&
     z>d.position[2]-d.depth/2-.12&&z<d.position[2]+d.depth/2+.10)return 'data';
  const p=IMPORTED_ROOMS.projects;
  if(Math.abs(x-p.position[0])<p.width/2+.12&&
     z>p.position[2]-p.depth/2-.12&&z<p.position[2]+p.depth/2+.10)return 'projects';
  return null;
}

/** How far the third-person boom can travel toward a camera target before
 * passing through an enclosure. Avatar collisions are calculated separately.
 */
export function cameraClearance(ax, az, bx, bz){
  let minFraction=1;
  const dx=bx-ax,dz=bz-az;
  for(const [cx,cz,w,d] of STATIC_WALL_COLLIDERS.slice(0,-1)){
    const hw=w/2+0.18,hd=d/2+0.18;
    const left=cx-hw,right=cx+hw,near=cz-hd,far=cz+hd;
    if(ax>left&&ax<right&&az>near&&az<far)continue;
    let t0=0,t1=1;
    for(const [origin,v,lo,hi] of [[ax,dx,left,right],[az,dz,near,far]]){
      if(Math.abs(v)<1e-8){if(origin<lo||origin>hi){t0=2;break;}continue;}
      const a=(lo-origin)/v,b=(hi-origin)/v;
      t0=Math.max(t0,Math.min(a,b));
      t1=Math.min(t1,Math.max(a,b));
    }
    if(t0<=t1&&t0>=0&&t0<=1)minFraction=Math.min(minFraction,Math.max(0.18,t0-0.035));
  }
  return minFraction;
}
