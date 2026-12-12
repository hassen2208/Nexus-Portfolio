/** Ground glow response for the third-person avatar.
 * Approaching a room smoothly blends from the central hub's pale teal
 * into the target room's distinctive palette. This file is intentionally
 * pure so we can validate the transitions without starting WebGL.
 */
export const TRAIL_COLORS = Object.freeze({
  hub: '#d1f5ed',
  systems: '#39d9ff',
  data: '#ac85ff',
  projects: '#ffb365',
});

export const TRAIL_GATE_POSITIONS = Object.freeze([
  { id: 'systems', x: -9, z: -4.25 },
  { id: 'data', x: 0, z: -10.51 },
  { id: 'projects', x: 12.5, z: -3.47 },
]);

/** @returns {{ id:string, strength:number }} strength 0..1 */
export function trailThemeAt(x, z, room=null) {
  if (room && TRAIL_COLORS[room] && room !== 'hub') {
    return { id:room, strength:1 };
  }
  let closest=null, minDistance=Infinity;
  for (const gate of TRAIL_GATE_POSITIONS) {
    const distance=Math.hypot(x-gate.x,z-gate.z);
    if (distance<minDistance) {minDistance=distance;closest=gate;}
  }
  // A slow, unmistakable shift beginning along the approach corridor.
  const maxRange=7.3;
  if (!closest || minDistance>=maxRange) return { id:'hub', strength:0 };
  const linear=1-minDistance/maxRange;
  const strength=linear*linear*(3-2*linear); // smoothstep avoids popping
  return { id:closest.id, strength };
}
