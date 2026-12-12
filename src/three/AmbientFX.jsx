import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

/** Deliberately lightweight environmental animation. Only 3 pulsing accent
 * materials + 3 small point lights + 12 energy motes: no bloom dependency,
 * particle textures, shadow passes or extra GLB downloads. */
const STATIONS = [
  { id:'systems', x:-9, z:-4.25, color:'#55dce8', phase:0 },
  { id:'data', x:0, z:-11.1, color:'#a699ff', phase:1.4 },
  { id:'projects', x:12.5, z:-3.15, color:'#ffba7a', phase:2.7 },
];
function GatePulse({id,x,z,color,phase,reducedMotion,playerRef,activeRoom}) {
  const ring=useRef();
  const lamp=useRef();
  const arrival=useRef();
  const arrivalMaterial=useRef();
  const strips=useRef([]);
  const lastNear=useRef(false);
  const lastActive=useRef(false);
  const triggerAt=useRef(-100);
  useFrame(({clock})=>{
    const now=clock.elapsedTime;
    const pos=playerRef?.current;
    const near=Boolean(pos) && Math.hypot(pos.x-x,pos.z-z)<2.55;
    const visiting=activeRoom===id;
    if((near&&!lastNear.current)||(visiting&&!lastActive.current))triggerAt.current=now;
    lastNear.current=near;
    lastActive.current=visiting;
    const t=now-triggerAt.current;
    const burst=reducedMotion?0:(t>=0&&t<2.3?Math.sin(Math.PI*t/2.3):0);
    const wave=reducedMotion?.42:(.5+.5*Math.sin(now*1.45+phase));
    if(ring.current)ring.current.opacity=.17+.2*wave+.25*burst;
    if(lamp.current)lamp.current.intensity=.24+.39*wave+(near?.23:0)+1.14*burst;
    if(arrival.current){ arrival.current.visible=burst>.015; arrival.current.scale.setScalar(1+Math.max(0,t)*.45); }
    if(arrivalMaterial.current)arrivalMaterial.current.opacity=Math.max(0,.48*burst);
    strips.current.forEach((m,i)=>{if(m)m.opacity=.17+.14*wave+burst*.46*Math.max(0,1-Math.abs(i-2)*.16);});
  });
  return <group position={[x,0,z]} name={`${id} responsive arrival gate`}>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,.045,0]}>
      <ringGeometry args={[1.15,1.23,40]}/>
      <meshBasicMaterial ref={ring} color={color} transparent opacity={.38} depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending}/>
    </mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,.041,0]}>
      <ringGeometry args={[1.34,1.355,40]}/>
      <meshBasicMaterial color={color} transparent opacity={.35} depthWrite={false} blending={THREE.AdditiveBlending}/>
    </mesh>
    <group ref={arrival} position={[0,.056,0]} visible={false}>
      <mesh rotation={[-Math.PI/2,0,0]}>
        <ringGeometry args={[1.04,1.10,48]}/>
        <meshBasicMaterial ref={arrivalMaterial} color="#ecfbff" transparent opacity={.3} depthWrite={false} blending={THREE.AdditiveBlending}/>
      </mesh>
    </group>
    {Array.from({length:5},(_,i)=><mesh key={i} rotation={[-Math.PI/2,0,0]} position={[(i-2)*.54,.027,-.66]}>
      <planeGeometry args={[.22,.05]}/>
      <meshBasicMaterial ref={material=>{strips.current[i]=material;}} color={color} transparent opacity={.23} depthWrite={false} blending={THREE.AdditiveBlending}/>
    </mesh>)}
    <pointLight ref={lamp} position={[0,1.55,0]} color={color} intensity={.6} distance={4.7} decay={2}/>
  </group>;
}
function HubEnergy({reducedMotion}){
  const core=useRef(), rays=useRef();
  const positions=Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return [Math.sin(a)*2.1, 3.2+((i%3)*.16), 4.3+Math.cos(a)*2.1];
  });
  useFrame(({clock})=>{
    if(reducedMotion)return;
    if(core.current)core.current.rotation.y=clock.elapsedTime*.08;
    if(rays.current)rays.current.rotation.y=-clock.elapsedTime*.12;
  });
  return <group name="Subtle NEXUS hub energy field">
    <group ref={core} position={[0,3.26,4.3]}>
      <mesh rotation={[-Math.PI/2,0,0]}>
        <torusGeometry args={[2.14,.017,6,56]}/>
        <meshBasicMaterial color="#76dae1" transparent opacity={.47} depthWrite={false}/>
      </mesh>
    </group>
    <group ref={rays} position={[0,3.23,4.3]}>
      {[0,1,2,3].map(i=><mesh key={i} rotation={[-Math.PI/2,0,i*Math.PI/2]}>
        <torusGeometry args={[1.9,.012,4,16,Math.PI/2]}/>
        <meshBasicMaterial color="#e8f5f0" transparent opacity={.29} depthWrite={false}/>
      </mesh>)}
    </group>
    {positions.map((pos,i)=><mesh key={i} position={pos}>
      <sphereGeometry args={[.024,6,6]}/>
      <meshBasicMaterial color={i%3===0?'#d6f0f5':'#5abec8'} transparent opacity={.72} depthWrite={false}/>
    </mesh>)}
  </group>;
}
export default function AmbientFX({reducedMotion,playerRef,activeRoom}){
  return <group name="NEXUS ambient lighting — low-cost pulses">
    <HubEnergy reducedMotion={reducedMotion}/>
    {STATIONS.map(point=><GatePulse key={point.id} {...point} reducedMotion={reducedMotion} playerRef={playerRef} activeRoom={activeRoom}/>)}
  </group>;
}
