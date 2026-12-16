import Interior from './Interior.jsx';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import './gltf-config.js';
import * as THREE from 'three';
import { IMPORTED_ROOMS } from '../content/imported-rooms.js';

/** Real room, not a pedestal placed over a second room.
 * The Meshy floor is aligned to NEXUS y=0 and the 0.8–1.6m foundation is
 * embedded UNDER the common floor. The character walks on one continuous
 * ground plane from the portal through the model's interior. Obstacle maps
 * are baked from the same GLB and transform (see build-room-colliders.py).
 */
function ActualRoom({ id, onLoaded }) {
  const { scene } = useGLTF(IMPORTED_ROOMS[id].url);
  const config = IMPORTED_ROOMS[id];
  useEffect(() => { onLoaded?.(id); }, [id, onLoaded]);
  const anisotropy = useThree(state => Math.min(8, state.gl.capabilities.getMaxAnisotropy()));
  const { model, scale, offset } = useMemo(() => {
    const model = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    // Intentionally size to an explorable room footprint, with proper
    // headroom for the avatar. Uniform scaling left the ceiling below ~2m.
    const scale = [config.width / size.x, config.heightScale, config.depth / size.z];
    const offset = [
      -center.x * scale[0],
      -config.sourceFloorY * scale[1], // interior floor, NOT podium bottom!
      -center.z * scale[2],
    ];
    model.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = false;
      child.receiveShadow = false;
      child.frustumCulled = true;
      // Improve angled floor / display texture sharpness without enlarging GLBs.
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      for (const material of materials) {
        for (const name of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) {
          if (!material?.[name]) continue;
          material[name].anisotropy = anisotropy;
          material[name].needsUpdate = true;
        }
      }
    });
    return { model, scale, offset };
  }, [scene, config.width, config.depth, config.heightScale, config.sourceFloorY, anisotropy]);
  return <group name={config.label} position={config.position}>
    <group position={offset} scale={scale}>
      <Interior room={id}><primitive object={model} /></Interior>
    </group>
  </group>;
}
function RoomPlaceholder({ id }) {
  const config = IMPORTED_ROOMS[id];
  const color = id === 'data' ? '#ab9cf5' : '#f0b579';
  return <group position={[config.position[0], 1.65, config.position[2]]}>
    <mesh><boxGeometry args={[config.width, 3.3, config.depth]}/>
      <meshBasicMaterial color={color} wireframe transparent opacity={0.12}/>
    </mesh>
  </group>;
}
/** Download 8MB/14MB models when approaching, not during the aerial intro.
 * Static floor and colliders exist even while the GLB is still loading.
 */
export default function ImportedRoomAsset({ id, playerRef, onLoaded, preload=false }) {
  const [shouldLoad, setShouldLoad] = useState(preload);
  const position = IMPORTED_ROOMS[id].position;
  useFrame(() => {
    if (shouldLoad) return;
    const p = playerRef.current;
    const dx = p.x - position[0];
    const dz = p.z - position[2];
    if (dx * dx + dz * dz <= 144) setShouldLoad(true);
  });
  if (!shouldLoad) return null;
  return <Suspense fallback={<RoomPlaceholder id={id}/>}> <ActualRoom id={id} onLoaded={onLoaded}/> </Suspense>;
}
