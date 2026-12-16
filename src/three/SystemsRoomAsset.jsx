import Interior from './Interior.jsx';
import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import './gltf-config.js';
import * as THREE from 'three';

// User-provided custom command-bridge model for Systems / Station 01.
// The file is normalized to ~1 unit in each dimension, so scale it to a
// physical-world size and align its feet/base to the walkable floor (Y = 0).
export const SYSTEMS_BRIDGE_POSITION = [-9, 0, -7.58];
export const SYSTEMS_BRIDGE_FIT = [4.70,3.20,3.40];
// User-supplied v0.13.2 Sala 1 has a deep foundation at Y~-0.74,
// and its actual walkable surface is approximately -0.66.
export const SYSTEMS_BRIDGE_FLOOR_Y = -0.66;
export const SYSTEMS_BRIDGE_URL = '/models/sala-1.glb';

export default function SystemsRoomAsset({ onAssetReady }) {
  const { scene } = useGLTF(SYSTEMS_BRIDGE_URL);
  const anisotropy = useThree(state => Math.min(8, state.gl.capabilities.getMaxAnisotropy()));
  const { model, offset, scale } = useMemo(() => {
    const model = scene.clone(true); // static mesh, not a skinned character
    const bounds = new THREE.Box3().setFromObject(model);
    const center = bounds.getCenter(new THREE.Vector3());
    const size=bounds.getSize(new THREE.Vector3());
    const scale=SYSTEMS_BRIDGE_FIT.map((fit,i)=>fit/size.getComponent(i));
    const offset=[
      -center.x*scale[0],
      -SYSTEMS_BRIDGE_FLOOR_Y*scale[1],
      -center.z*scale[2],
    ];
    model.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = false;
      child.receiveShadow = true;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      for (const material of materials) {
        for (const name of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) {
          if (!material?.[name]) continue;
          material[name].anisotropy = anisotropy;
          material[name].needsUpdate = true;
        }
      }
    });
    return { model, offset, scale };
  }, [scene, anisotropy]);

  useEffect(() => { onAssetReady?.('systems'); }, [onAssetReady]);
  return (
    <group name="Imported Systems Room - Sala 1" position={SYSTEMS_BRIDGE_POSITION}>
      <group position={offset} scale={scale}>
        <Interior room="systems"><primitive object={model} /></Interior>
      </group>
    </group>
  );
}

useGLTF.preload(SYSTEMS_BRIDGE_URL);
