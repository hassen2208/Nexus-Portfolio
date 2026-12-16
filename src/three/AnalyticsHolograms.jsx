import Interior from './Interior.jsx';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import './gltf-config.js';

const URL = '/models/nexus-analytics-holograms-web.glb';
const ROOM_CENTER = [0, 0, -15.25];
const COLORS = ['#99b6ff', '#9d8cff', '#7cecff', '#c9afff'];

/** The user supplied a separate holograms-only mesh. It does NOT define
 * individual glTF nodes for its displays, so we rotate that isolated assembly
 * (independently from the static platform) and animate three lightweight,
 * independently rotating procedural rings around it. The platform alone has
 * baked colliders; moving light elements are deliberately non-collidable.
 */
export default function AnalyticsHolograms({ onLoaded, reducedMotion=false, selectedSkill='sql', inspecting=false }) {
  const { scene } = useGLTF(URL);
  const pivot = useRef(null);
  const innerRing = useRef(null);
  const outerRing = useRef(null);
  const crownRing = useRef(null);
  const glow = useRef(null);
  const coreLight = useRef(null);
  const { object, scale, offset } = useMemo(() => {
    const object = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(object);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = [4.10/size.x, 3.55, 3.6/size.z];
    const offset = [-center.x*scale[0], -center.y*scale[1], -center.z*scale[2]];
    object.traverse(child => {
      if (!child.isMesh) return;
      child.castShadow=false;
      child.receiveShadow=false;
      child.frustumCulled=true;
      // An invisible bounding box is used for interaction instead of
      // raycasting the ~500K triangle visual mesh.
      child.raycast=()=>{};
      const materials=Array.isArray(child.material)?child.material:[child.material];
      const transformed=materials.map(m=>{
        const next=m.clone();
        next.transparent=true;
        next.opacity=.88;
        next.depthWrite=false;
        next.emissive=new THREE.Color('#3549ad');
        next.emissiveIntensity=.48;
        next.side=THREE.DoubleSide;
        return next;
      });
      child.material=Array.isArray(child.material)?transformed:transformed[0];
    });
    return {object,scale,offset};
  }, [scene]);
  useEffect(()=>{onLoaded?.();},[onLoaded]);
  useFrame(({clock},delta)=>{
    const t=clock.elapsedTime;
    if(pivot.current){
      if(!reducedMotion) pivot.current.rotation.y+=Math.min(delta,.055)*(inspecting?.16:.28);
      pivot.current.position.y=2.60+(reducedMotion?0:Math.sin(t*.83)*.055);
    }
    if(!reducedMotion){
      if(innerRing.current) innerRing.current.rotation.z+=Math.min(delta,.055)*.43;
      if(outerRing.current) outerRing.current.rotation.z-=Math.min(delta,.055)*.27;
      if(crownRing.current) crownRing.current.rotation.z-=Math.min(delta,.055)*.31;
    }
    if(glow.current) glow.current.opacity=.31+(reducedMotion?0:.18*(.5+.5*Math.sin(t*1.35)));
    if(coreLight.current) coreLight.current.intensity=inspecting?1.5:1.10;
  });
  const idx={sql:0,bi:1,forecast:2,insight:3}[selectedSkill]??0;
  const accent=COLORS[idx];
  return <group position={ROOM_CENTER} name="NEXUS Analytics · independently rotating holograms">
    <pointLight ref={coreLight} position={[0,3.0,0]} color={accent} intensity={1.1} distance={7.4}/>
    <mesh position={[0,.06,0]} rotation={[-Math.PI/2,0,0]}>
      <ringGeometry args={[1.52,1.56,64]}/><meshBasicMaterial ref={glow} color={accent} transparent opacity={.4} depthWrite={false}/>
    </mesh>
    <mesh position={[0,1.95,0]}>
      <cylinderGeometry args={[1.18,1.85,3.0,40,1,true]}/>
      <meshBasicMaterial color={accent} transparent opacity={.055} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide}/>
    </mesh>
    <group ref={pivot} position={[0,2.60,0]}>
      <group position={offset} scale={scale}><Interior room="data"><primitive object={object}/></Interior></group>
    </group>
    <group position={[0,2.45,0]} rotation={[-Math.PI/2,0,0]} ref={innerRing}>
      <mesh><torusGeometry args={[2.20,.024,5,72]}/><meshBasicMaterial color="#a8beff" transparent opacity={.52} depthWrite={false}/></mesh>
      <mesh rotation={[0,0,1.3]}><torusGeometry args={[2.04,.012,4,48,Math.PI*1.4]}/><meshBasicMaterial color="#6be5ff" transparent opacity={.55}/></mesh>
    </group>
    <group position={[0,3.15,0]} rotation={[-Math.PI/2,0,0]} ref={outerRing}>
      <mesh><torusGeometry args={[1.74,.018,5,64]}/><meshBasicMaterial color="#a99bff" transparent opacity={.45} depthWrite={false}/></mesh>
    </group>
    <group position={[0,4.52,0]} rotation={[-Math.PI/2,0,0]} ref={crownRing}>
      <mesh><torusGeometry args={[1.13,.013,5,52]}/><meshBasicMaterial color="#def7ff" transparent opacity={.44} depthWrite={false}/></mesh>
    </group>
  </group>;
}

useGLTF.preload(URL);
