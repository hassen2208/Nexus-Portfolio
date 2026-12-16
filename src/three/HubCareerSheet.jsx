import Interior from './Interior.jsx';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { CAREER_SHEET_POSITION, CAREER_SHEET_MODEL_URL, CAREER_ROTATION_SPEED } from '../content/profile.js';
import './gltf-config.js';

/** Lightweight web GLB. The imported mesh doesn't perform raycasts: the
 * invisible, fixed-position proxy below is easier to tap on mobile.
 * Rotate ONLY the CV, not the label and projection hardware.
 */
function HoloModel({ nearby=false, reducedMotion=false }) {
  const { scene } = useGLTF(CAREER_SHEET_MODEL_URL);
  const pivot = useRef(null);
  const { model, scale } = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = false;
      child.receiveShadow = false;
      child.frustumCulled = true;
      child.raycast = () => {};
      const apply = (mat) => {
        if (!mat) return mat;
        const next = mat.clone();
        next.transparent = true;
        next.opacity = Math.max(0.70, Math.min(0.95, mat.opacity ?? 0.88));
        next.depthWrite = false;
        if (next.color) next.color = next.color.clone().lerp(new THREE.Color('#8cf7ff'), 0.55);
        if (next.emissive) next.emissive = next.emissive.clone().lerp(new THREE.Color('#67ecff'), 0.8);
        next.emissiveIntensity = 0.65;
        if ('roughness' in next) next.roughness = 0.16;
        if ('metalness' in next) next.metalness = 0.35;
        return next;
      };
      child.material = Array.isArray(child.material) ? child.material.map(apply) : apply(child.material);
    });
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    clone.position.set(-center.x, -center.y, -center.z);
    return { model: clone, scale: 1.55 / Math.max(size.x, size.y, size.z, 0.001) };
  }, [scene]);

  useEffect(() => {
    model.traverse(child => {
      if (!child.isMesh) return;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      for (const mat of materials) {
        if (mat && 'emissiveIntensity' in mat) mat.emissiveIntensity = nearby ? 1.12 : 0.65;
      }
    });
  }, [model, nearby]);

  useFrame((_, delta) => {
    if (!pivot.current || reducedMotion) return;
    // A complete 360-degree turn in ~6.6 seconds, instead of a slight sway.
    pivot.current.rotation.y += Math.min(delta, 0.065) * CAREER_ROTATION_SPEED;
  });

  return <group ref={pivot} scale={scale}><Interior room="hub"><primitive object={model}/></Interior></group>;
}

useGLTF.preload(CAREER_SHEET_MODEL_URL);

function ProjectionRing({ y, upper=false, nearby=false }) {
  const color = upper ? '#b9f6ff' : '#6ceaf5';
  return <group position={[0,y,0]}>
    <mesh rotation={[-Math.PI/2,0,0]}>
      <ringGeometry args={[0.63,0.72,56]}/>
      <meshBasicMaterial color={color} transparent opacity={nearby?0.88:0.62} depthWrite={false} side={THREE.DoubleSide}/>
    </mesh>
    <mesh position={[0,upper?-.012:.012,0]} rotation={[-Math.PI/2,0,0]}>
      <ringGeometry args={[0.83,0.86,56]}/>
      <meshBasicMaterial color="#b7f9ff" transparent opacity={nearby?0.43:0.23} depthWrite={false} side={THREE.DoubleSide}/>
    </mesh>
    <mesh rotation={[-Math.PI/2,0,0]}>
      <circleGeometry args={[0.53,56]}/>
      <meshBasicMaterial color="#73eaf8" transparent opacity={nearby?.18:.09} depthWrite={false} side={THREE.DoubleSide}/>
    </mesh>
  </group>;
}

export default function HubCareerSheet({lang='en', nearby=false, onOpen, reducedMotion=false, onAssetReady}) {
  const group = useRef(null);
  const hint = useRef(null);
  const upperEmitter = useRef(null);
  const lowerEmitter = useRef(null);
  useEffect(() => { onAssetReady?.('profile'); }, [onAssetReady]);

  useFrame(({clock}) => {
    if (!group.current) return;
    const time=clock.elapsedTime;
    // Only the floating assembly bobs; the label remains facing the aisle.
    group.current.position.y=CAREER_SHEET_POSITION[1]+(reducedMotion?0:Math.sin(time*1.3)*.043);
    if (hint.current) hint.current.position.y=1.94+(reducedMotion?0:Math.sin(time*1.1)*.025);
    if (upperEmitter.current) upperEmitter.current.rotation.y=reducedMotion?0:time*.23;
    if (lowerEmitter.current) lowerEmitter.current.rotation.y=reducedMotion?0:-time*.29;
  });

  const isEs=lang==='es';
  return <group ref={group} position={CAREER_SHEET_POSITION} name="Hub center · double-projection CV hologram">
    {/* Bottom and top projectors frame the model rather than obscuring the room. */}
    <group ref={lowerEmitter}>
      <ProjectionRing y={-1.51} nearby={nearby}/>
      <mesh position={[0,-.93,0]}>
        <cylinderGeometry args={[.11,.51,1.14,32,1,true]}/>
        <meshBasicMaterial color="#55e3fc" transparent opacity={nearby?.14:.085} side={THREE.DoubleSide}
          depthWrite={false} blending={THREE.AdditiveBlending}/>
      </mesh>
    </group>
    <group ref={upperEmitter}>
      <ProjectionRing y={1.52} upper nearby={nearby}/>
      <mesh position={[0,.95,0]}>
        <cylinderGeometry args={[.51,.11,1.14,32,1,true]}/>
        <meshBasicMaterial color="#adf7ff" transparent opacity={nearby?.13:.07} side={THREE.DoubleSide}
          depthWrite={false} blending={THREE.AdditiveBlending}/>
      </mesh>
    </group>
    <pointLight position={[0,-1.28,.04]} color="#65dff5" intensity={nearby?1.7:1.0} distance={4.2}/>
    <pointLight position={[0,1.32,.03]} color="#a4f2ff" intensity={nearby?1.7:1.05} distance={4.2}/>
    <pointLight position={[0,0,.28]} color="#78f2ff" intensity={nearby?0.85:0.35} distance={3.1}/>
    <group onClick={e=>{e.stopPropagation(); onOpen?.();}}
      onPointerOver={e=>{e.stopPropagation();document.body.style.cursor='pointer';}}
      onPointerOut={()=>{document.body.style.cursor='';}}>
      <HoloModel nearby={nearby} reducedMotion={reducedMotion}/>
      <mesh position={[0,0,.24]}>
        <planeGeometry args={[1.42,1.9]}/>
        <meshBasicMaterial transparent opacity={0.001} depthWrite={false} side={THREE.DoubleSide}/>
      </mesh>
    </group>
    {/* Labels do not spin with the CV, maintaining legibility from the walkway. */}
    <group ref={hint} position={[0,1.94,.42]}>
      <Text position={[0,.12,0]} fontSize={.125} color={nearby?'#eeffff':'#a9f4ff'} anchorX="center" anchorY="middle" letterSpacing={.13}>
        {isEs?'01 / COMIENZA AQUÍ':'01 / START HERE'}
      </Text>
      <Text position={[0,-.09,0]} fontSize={.103} color="#e8f8fa" anchorX="center" anchorY="middle" maxWidth={2.1}>
        {isEs?'CV · LINKEDIN · PERFIL':'CV · LINKEDIN · PROFILE'}
      </Text>
      <Text position={[0,-.32,0]} fontSize={.083} color={nearby?'#85f6ff':'#8bd4e0'} anchorX="center" anchorY="middle" maxWidth={2.5}>
        {nearby?(isEs?'PRESIONA E / TOCA':'PRESS E / TAP'):(isEs?'ACÉRCATE PARA INTERACTUAR':'APPROACH TO INTERACT')}
      </Text>
    </group>
  </group>;
}
