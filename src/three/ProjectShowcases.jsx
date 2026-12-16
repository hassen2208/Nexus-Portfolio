import Interior from './Interior.jsx';
import { Suspense, useEffect, useCallback, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { PROJECT_SHOWCASES, nearestProject } from '../content/project-showcases.js';
import './gltf-config.js';

/** A separate asset and animation transform for each portfolio project.
 * The actual GLB geometry is never rotated globally or moved with the room.
 */
function ProjectArtifact({project,onReady}){
  const {scene}=useGLTF(project.file);
  useEffect(() => onReady(project.id), [project.id,onReady]);
  const { model, scale, offset }=useMemo(()=>{
    const model=scene.clone(true);
    const bounds=new THREE.Box3().setFromObject(model);
    const size=bounds.getSize(new THREE.Vector3());
    const center=bounds.getCenter(new THREE.Vector3());
    const scale=1.42/Math.max(size.x,size.y,size.z,.01);
    model.traverse(child=>{
      if(!child.isMesh) return;
      child.castShadow=false;
      child.receiveShadow=false;
      child.frustumCulled=true;
      // Raycast against one small proxy instead of hundreds of thousands
      // of imported triangles on every pointer movement.
      child.raycast=()=>{};
      // Keep original Meshy textures/materials. A faint emissive lift
      // suggests a hologram without washing out the details.
      const src=Array.isArray(child.material)?child.material:[child.material];
      const safe=src.map(material=>{
        const mat=material?.clone?.() || material;
        if(mat?.isMeshStandardMaterial){
          mat.side=THREE.DoubleSide;
          mat.emissive=new THREE.Color(project.accent);
          mat.emissiveIntensity=.09;
          mat.roughness=Math.max(.29,mat.roughness ?? .5);
        }
        return mat;
      });
      child.material=Array.isArray(child.material)?safe:safe[0];
    });
    return {model,scale,offset:[-center.x,-center.y,-center.z]};
  },[scene,project.accent]);
  return <group scale={scale}><group position={offset}><Interior room="projects"><primitive object={model}/></Interior></group></group>;
}
function LoadingArtifact({color}){
  return <mesh rotation={[0,Math.PI/4,0]}><octahedronGeometry args={[.61,0]}/>
    <meshBasicMaterial color={color} wireframe transparent opacity={.25}/></mesh>;
}
function Exhibit({project,selected,reducedMotion,onInspect,playerRef,shouldLoad,onReady,lang}){
  const modelRef=useRef(null);
  const orbitRef=useRef(null);
  const lightRef=useRef(null);
  const angularSpeed=useRef(.32);
  const [hovered,setHovered]=useState(false);
  useFrame(({clock},delta)=>{
    const dt=Math.min(delta,.065);
    const target=selected||reducedMotion?0:.32;
    angularSpeed.current=THREE.MathUtils.damp(angularSpeed.current,target,7,dt);
    if(modelRef.current){
      modelRef.current.rotation.y+=angularSpeed.current*dt;
      modelRef.current.position.y=1.80+(reducedMotion?0:Math.sin(clock.elapsedTime*1.35+project.x)*.065);
    }
    if(orbitRef.current && !reducedMotion)orbitRef.current.rotation.z+=dt*(selected?.18:.08);
    if(lightRef.current)lightRef.current.intensity=THREE.MathUtils.damp(lightRef.current.intensity,selected?1.65:0.6,6,dt);
  });
  const activate=e=>{
    e.stopPropagation();
    const pos=playerRef.current;
    if(nearestProject(pos.x,pos.z)?.id===project.id)onInspect(project.id);
  };
  return <group name={`Project hologram — ${project.id}`} position={[project.x,project.platformY,project.z]}>
    {/* Cheap raycast proxy; the high-poly GLB itself never handles pointers. */}
    <mesh position={[0,1.80,0]} onClick={activate}
      onPointerOver={()=>{setHovered(true);document.body.style.cursor='pointer';}}
      onPointerOut={()=>{setHovered(false);document.body.style.cursor='';}}>
      <sphereGeometry args={[.96,12,8]}/>
      <meshBasicMaterial color={project.accent} transparent opacity={0} depthWrite={false}/>
    </mesh>
    {/* Emits from the Meshy pedestal's actual upper surface. */}
    <mesh position={[0,.025,0]} rotation={[-Math.PI/2,0,0]}>
      <ringGeometry args={[.39,.49,48]}/>
      <meshBasicMaterial color={project.accent} side={THREE.DoubleSide} transparent
        opacity={selected?.96:.66} depthWrite={false} blending={THREE.AdditiveBlending}/>
    </mesh>
    <mesh position={[0,.87,0]}>
      <cylinderGeometry args={[.12,.54,1.7,32,1,true]}/>
      <meshBasicMaterial color={project.accent} transparent opacity={selected?.18:.11}
        depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending}/>
    </mesh>
    <mesh position={[0,.12,0]} rotation={[-Math.PI/2,0,0]}>
      <circleGeometry args={[.33,40]}/>
      <meshBasicMaterial color={project.accent} transparent opacity={.27}
        depthWrite={false} blending={THREE.AdditiveBlending}/>
    </mesh>
    <group ref={orbitRef} position={[0,1.66,0]} rotation={[-Math.PI/2,0,0]}>
      <mesh><torusGeometry args={[.85,.012,5,44]}/>
        <meshBasicMaterial color={project.accent} transparent opacity={.44} depthWrite={false}/></mesh>
    </group>
    <pointLight ref={lightRef} position={[0,1.42,0]} color={project.accent} intensity={.6} distance={3.4}/>
    <group ref={modelRef} position={[0,1.80,0]}>
      {shouldLoad ? <Suspense fallback={<LoadingArtifact color={project.accent}/> }>
        <ProjectArtifact project={project} onReady={onReady}/>
      </Suspense> : <LoadingArtifact color={project.accent}/>}
    </group>
    <Text position={[0,2.72,.12]} fontSize={.16} color={project.accent}
      anchorX="center" anchorY="middle" maxWidth={2.5} outlineWidth={.005} outlineColor="#07111a">
      {project.id==='thesis' && lang==='es' ? 'TESIS / INVESTIGACIÓN' : project.label}
    </Text>
    {hovered && <Text position={[0,.3,.52]} fontSize={.12} color="#ffffff" anchorX="center">
      {lang==='es' ? 'E / INSPECCIONAR' : 'E / INSPECT'}
    </Text>}
  </group>;
}
/** Spawn detailed project meshes only when the player approaches the Warm wing.
 * This prevents 3 additional GLB parses from competing with the landing reveal.
 */
export default function ProjectShowcases({playerRef,inspectionRoom,activeProjectId,reducedMotion,onInspect,lang='en',forceLoad=false}){
  const [load,setLoad]=useState(false);
  // Stagger parses and texture uploads. Keep artifacts mounted after the tour.
  const [count,setCount]=useState(1);
  const onReady=useCallback(id=>{
    const index=PROJECT_SHOWCASES.findIndex(p=>p.id===id);
    setCount(old=>Math.max(old,Math.min(index+2,PROJECT_SHOWCASES.length)));
  },[]);
  useFrame(()=>{
    if(load)return;
    if(forceLoad){setLoad(true);return;}
    const p=playerRef.current;
    if(Math.hypot(p.x-12.5,p.z+8.2)<14.5)setLoad(true);
  });
  // A guided tour can request exhibits even when the avatar remains in the hub.
  // The three emitter rings are cheap and always show in the room; once near,
  // each model loads under its own Suspense fallback independently.
  return <group name="NEXUS Warm — three project holograms">
    {PROJECT_SHOWCASES.map((project,index)=><Exhibit key={project.id} project={project}
      playerRef={playerRef} selected={inspectionRoom==='projects'&&activeProjectId===project.id}
      reducedMotion={reducedMotion} onInspect={onInspect} onReady={onReady} shouldLoad={(load||forceLoad)&&index<count} lang={lang}/>)}
  </group>;
}
