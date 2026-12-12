#!/usr/bin/env python3
"""Generate browser-cheap 2D avatar colliders directly from the optimized GLB.

Meshy exports the room floor, pedestal, perimeter, consoles, hologram stands
and pillars as one textured mesh; a handful of hand-authored box colliders
cannot describe those obstacles. Bake a fine X/Z occupancy map instead.

Only triangles intersecting the avatar's body height above the playable floor
are considered. The pedestal and walkable floor are excluded automatically.
Output has no runtime dependencies or heavy geometry/physics computations.

Run: python scripts/build-room-colliders.py
Requires numpy, same as scripts/optimize_meshy_rooms.py.
"""
import sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent))
from optimize_meshy_rooms import open_glb, accessor_array

ROOT=Path(__file__).resolve().parents[1]
STEP=.16
RADIUS=.27
CONFIG={
    'data': dict(file='nexus-analytics-platform-web.glb', centerX=0, centerZ=-15.25, width=8.0, depth=9.45, scaleY=9.0, floorY=.019),
    'projects': dict(file='nexus-warm-web.glb', centerX=12.5, centerZ=-8.2, width=8.0, depth=9.33, scaleY=7.4, floorY=-.12),
}


def get_grid(id,config):
    g,b=open_glb(ROOT/'public/models'/config['file'])
    mesh=g['meshes'][0]['primitives'][0]
    src=accessor_array(g,b,mesh['attributes']['POSITION'])
    tris=accessor_array(g,b,mesh['indices']).reshape(-1,3)
    bounds_min=src.min(axis=0); bounds_max=src.max(axis=0); center=(bounds_min+bounds_max)*.5
    sx=config['width']/(bounds_max[0]-bounds_min[0]); sz=config['depth']/(bounds_max[2]-bounds_min[2]); sy=config['scaleY']
    pos=np.column_stack(((src[:,0]-center[0])*sx,
                         (src[:,1]-config['floorY'])*sy,
                         (src[:,2]-center[2])*sz))
    a=pos[tris]
    # Standing character collision, not floor or buried foundation.
    y_min=np.min(a[:,:,1],axis=1);y_max=np.max(a[:,:,1],axis=1)
    valid=(y_min<1.75)&(y_max>.32)
    a=a[valid]
    x_min=-config['width']/2-.16;z_min=-config['depth']/2-.16
    columns=int(np.ceil((config['width']+.32)/STEP))+1
    rows=int(np.ceil((config['depth']+.32)/STEP))+1
    grid=np.zeros((rows,columns),dtype=np.bool_)
    # Sample triangle centers, corners and edges in plane; due to the mesh
    # density this captures faceted walls, curved furniture and pedestals.
    # A 0.27m dilation below accounts for the avatar's collision capsule.
    for pts in (a.mean(axis=1),a[:,0],a[:,1],a[:,2],(a[:,0]+a[:,1])*.5,(a[:,1]+a[:,2])*.5,(a[:,2]+a[:,0])*.5):
        ix=np.floor((pts[:,0]-x_min)/STEP).astype(np.int32)
        iz=np.floor((pts[:,2]-z_min)/STEP).astype(np.int32)
        valid=(ix>=0)&(ix<columns)&(iz>=0)&(iz<rows)
        grid[iz[valid],ix[valid]]=True
    offsets=[]
    for dz in range(-2,3):
        for dx in range(-2,3):
            if np.hypot(dx*STEP,dz*STEP)<=RADIUS+1e-6:offsets.append((dz,dx))
    inflated=np.zeros_like(grid)
    for dz,dx in offsets:
        source=grid[max(0,-dz):min(rows,rows-dz),max(0,-dx):min(columns,columns-dx)]
        dest=inflated[max(0,dz):min(rows,rows+dz),max(0,dx):min(columns,columns+dx)]
        dest|=source
    # Mark disconnected pockets behind the sculpted Meshy foundations as
    # non-walkable. They cannot be reached from the room doorway and should
    # never be reported as traversable room floor by collision validation.
    front_seed=(np.array([0.0, config['depth']/2-.50])-np.array([x_min,z_min]))/STEP
    seed_col=int(np.clip(front_seed[0],0,columns-1))
    seed_row=int(np.clip(front_seed[1],0,rows-1))
    if inflated[seed_row,seed_col]:
        candidates=np.argwhere(~inflated)
        order=np.sum((candidates-np.array([seed_row,seed_col]))**2,axis=1)
        seed_row,seed_col=candidates[np.argmin(order)]
    visited=np.zeros_like(inflated)
    queue=[(seed_row,seed_col)];visited[seed_row,seed_col]=True
    for rr,cc in queue:
        for dr,dc in ((-1,0),(1,0),(0,-1),(0,1)):
            nr,nc=rr+dr,cc+dc
            if 0<=nr<rows and 0<=nc<columns and not inflated[nr,nc] and not visited[nr,nc]:
                visited[nr,nc]=True
                queue.append((nr,nc))
    disconnected=(~inflated)&(~visited)
    print(f'  inaccessible decorative pockets: {int(disconnected.sum())} cells (treated as solid)')
    inflated |= disconnected
    # Coordinates in the project space; mapping is shared with Three.js.
    data={
      'originX': round(x_min+config['centerX'],6),
      'originZ': round(z_min+config['centerZ'],6),
      'cell':STEP,
      'width':columns,'height':rows,
      'rows':[''.join('1' if v else '0' for v in row) for row in inflated],
    }
    print(f'{id}: {len(tris):,} triangles, {len(a):,} body-height triangles, grid {columns}x{rows}, occupied {inflated.mean()*100:.1f}%')
    return data


def main():
    grids={k:get_grid(k,v) for k,v in CONFIG.items()}
    out=ROOT/'src/content/mesh-colliders.js'
    lines=[
      '/* Auto-generated from optimized Meshy models by scripts/build-room-colliders.py.',
      ' * 16cm cells are padded for a 27cm player radius; 1=blocked, 0=free.',
      ' * The floor/podium below y=0 is intentionally excluded.',
      ' * Rebuild when room size or GLB geometry changes. */',
      'export const MESH_COLLIDER_GRID = {',
    ]
    for id,d in grids.items():
      lines.append(f'  {id}: {{ originX: {d["originX"]}, originZ: {d["originZ"]}, cell: {d["cell"]}, width: {d["width"]}, height: {d["height"]}, rows: [')
      lines.extend('    "'+row+'",' for row in d['rows'])
      lines.append('  ] },')
    lines.extend(['};','',
      'export function isRoomMeshBlocked(id,x,z) {',
      '  const grid=MESH_COLLIDER_GRID[id];',
      '  if (!grid) return false;',
      '  const col=Math.floor((x-grid.originX)/grid.cell);',
      '  const row=Math.floor((z-grid.originZ)/grid.cell);',
      '  if (col<0||row<0||col>=grid.width||row>=grid.height) return false;',
      "  return grid.rows[row]?.charAt(col)==='1';",
      '}',''])
    out.write_text('\n'.join(lines))
    print('Saved:',out)

if __name__=='__main__':main()
