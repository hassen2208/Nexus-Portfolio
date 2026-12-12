/** Systems command desk footprint, kept in sync with world-logic.js furniture.
 * Measure proximity to the EDGE rather than center: the desk itself is solid,
 * and the avatar approaches along either side or from the entrance.
 */
export const SYSTEMS_CONSOLE = Object.freeze({ x: -9, z: -6.35, width: 3.3, depth: 1.55 });
export const CONSOLE_OPEN_DISTANCE = 0.95;
export const CONSOLE_CLOSE_DISTANCE = 1.48;

export function distanceToSystemsConsole(x, z) {
  const dx = Math.max(0, Math.abs(x - SYSTEMS_CONSOLE.x) - SYSTEMS_CONSOLE.width / 2);
  const dz = Math.max(0, Math.abs(z - SYSTEMS_CONSOLE.z) - SYSTEMS_CONSOLE.depth / 2);
  return Math.hypot(dx, dz);
}

/** Hysteresis prevents flickering at the boundary as the avatar moves. */
export function shouldShowSystemsConsole(x, z, previouslyOpen = false) {
  return distanceToSystemsConsole(x, z) <=
    (previouslyOpen ? CONSOLE_CLOSE_DISTANCE : CONSOLE_OPEN_DISTANCE);
}
