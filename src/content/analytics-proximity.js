/** NEXUS Analytics hub interaction, meters in world space.
 * A radial zone around the interior nucleus. Avoid activation from the corridor.
 */
export const ANALYTICS_CORE = Object.freeze({ x: 0, z: -15.25 });
export const ANALYTICS_OPEN_RADIUS = 3.35;
export const ANALYTICS_CLOSE_RADIUS = 4.05;

export function distanceToAnalyticsCore(x, z) {
  return Math.hypot(x - ANALYTICS_CORE.x, z - ANALYTICS_CORE.z);
}
export function shouldShowAnalyticsHub(x, z, previouslyOpen = false) {
  return distanceToAnalyticsCore(x,z) <=
    (previouslyOpen ? ANALYTICS_CLOSE_RADIUS : ANALYTICS_OPEN_RADIUS);
}
