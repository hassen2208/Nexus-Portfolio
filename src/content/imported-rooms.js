/** Coordinate system: +Z is the open front, facing the central approach.
 * Model-space podium extends BELOW the playable y=0 floor; it is not a step.
 * Physical scale is deliberately nonuniform: Meshy diorama floorplans are
 * much wider/deeper than they are tall. A true interior needs ~3.5m headroom.
 * sourceFloorY is measured from the broad interior walkable floor mesh,
 * NOT from the bottom of the decorative foundation.
 */
export const IMPORTED_ROOMS = {
  data: {
    url: '/models/nexus-analytics-platform-web.glb',
    position: [0, 0, -15.25],
    width: 8.0,
    depth: 9.45,
    heightScale: 9.0,
    sourceFloorY: 0.019,
    label: 'Room 02 — Nexus Analytics platform',
  },
  projects: {
    url: '/models/nexus-warm-web.glb',
    position: [12.5, 0, -8.2],
    width: 8.0,
    depth: 9.33,
    heightScale: 7.4,
    sourceFloorY: -0.120,
    label: 'Room 03 — Nexus Warm',
  },
};
