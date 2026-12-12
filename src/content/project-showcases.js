/** Three evidence-based portfolio showcases, positioned on the existing
 * raised display furniture inside NEXUS Warm. World-space meters (Y up).
 * These are NOT walkable floor targets; approach from adjacent aisles.
 */
export const PROJECT_SHOWCASES = [
  {id:'ecovision', label:'ECOVISION', file:'/models/ecovision-web.glb',
   x:10.30, z:-6.50, platformY:0.94, eye:[11.65,1.78,-5.32], accent:'#8be7dd'},
  {id:'alfalfa', label:'ALFALFA', file:'/models/alfalfa-web.glb',
   x:14.70, z:-6.50, platformY:0.94, eye:[13.35,1.78,-5.32], accent:'#f5cf89'},
  {id:'thesis', label:'THESIS / RESEARCH', file:'/models/tesis-web.glb',
   x:12.50, z:-10.60, platformY:0.84, eye:[11.15,1.78,-9.65], accent:'#b2a0ff'},
];
export const PROJECT_INTERACTION_RADIUS=2.35;
/** The 2.35m approach radius is measured from the platform, not its center
 * collider; a visitor can still inspect the model from the free aisle. */
export function nearestProject(x,z,previous=null){
  let result=null,closest=Infinity;
  for(const project of PROJECT_SHOWCASES){
    const distance=Math.hypot(x-project.x,z-project.z);
    const radius=PROJECT_INTERACTION_RADIUS+(project.id===previous?.id ? 0.33 : 0);
    if(distance<radius && distance<closest){result=project;closest=distance;}
  }
  return result;
}
export function projectView(id){
  const project=PROJECT_SHOWCASES.find(x=>x.id===id)||PROJECT_SHOWCASES[0];
  return {
    position:[project.x,project.platformY+1.80,project.z],
    eye:project.eye,
    accent:project.accent,
  };
}
