/** Aisle-level interaction radius around the project pillars. */
export const PROJECTS_CORE={x:12.5,z:-8.2};
export const PROJECTS_ENTER_RADIUS=3.55;
export const PROJECTS_EXIT_RADIUS=4.3;
export function shouldShowProjectsHub(x,z,previously=false){
  return Math.hypot(x-PROJECTS_CORE.x,z-PROJECTS_CORE.z)<=(previously?PROJECTS_EXIT_RADIUS:PROJECTS_ENTER_RADIUS);
}
