import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TRAIL_COLORS, trailThemeAt } from '../content/trail-theme.js';

/** Grounded energy response that follows the avatar—not only the room gates.
 * Ring marks use a fixed reusable mesh pool (no geometry allocations per frame).
 * Each mark fades on its own, even as the player changes direction. No bloom pass.
 */
const COUNT = 18;
const RING = new THREE.RingGeometry(0.12,0.225,28);
const DISC = new THREE.CircleGeometry(0.275,28);
const UP = [-Math.PI/2,0,0];
const clamp = (x,min,max)=>Math.max(min,Math.min(max,x));

export default function PlayerTrail({playerRef,movingRef,speedRef,runningRef,activeRoom=null,reducedMotion=false,enabled=true}) {
  const rings=useRef([]);
  const discs=useRef([]);
  const records=useRef(Array.from({length:COUNT},()=>({born:-99,x:0,z:0})));
  const index=useRef(0);
  const last=useRef({x:0,z:0,valid:false});
  const accumulator=useRef(0);
  const pool=useRef(null);
  const aura=useRef(null);
  const auraMat=useRef(null);
  const lamp=useRef(null);
  const palette=useMemo(()=>Object.fromEntries(
    Object.entries(TRAIL_COLORS).map(([id,color])=>[id,new THREE.Color(color)])
  ),[]);
  const currentTint=useRef(new THREE.Color(TRAIL_COLORS.hub));
  const desiredTint=useRef(new THREE.Color(TRAIL_COLORS.hub));

  useFrame(({clock},dtRaw)=>{
    const now=clock.elapsedTime;
    const dt=Math.min(dtRaw,0.065);
    const player=playerRef?.current;
    if(!player)return;
    const active=enabled&&movingRef?.current&&speedRef?.current>0.15;
    const running=Boolean(runningRef?.current);
    const speed=clamp(speedRef?.current||0,0,7);
    const theme=trailThemeAt(player.x,player.z,activeRoom);
    desiredTint.current.copy(palette.hub).lerp(palette[theme.id],theme.strength);
    currentTint.current.lerp(desiredTint.current,1-Math.exp(-dt*4.0));

    if(aura.current){aura.current.position.set(player.x,.052,player.z);}
    if(lamp.current){
      lamp.current.position.set(player.x,0.39,player.z);
      lamp.current.intensity=active?(running?1.65:1.05):0.06;
      lamp.current.color.copy(currentTint.current);
    }
    if(auraMat.current){
      auraMat.current.opacity=active?(running ? .23 : .15):.025;
      auraMat.current.color.copy(currentTint.current);
    }
    if(!last.current.valid){
      last.current={x:player.x,z:player.z,valid:true};
    }
    const dx=player.x-last.current.x;
    const dz=player.z-last.current.z;
    const travel=Math.hypot(dx,dz);
    last.current.x=player.x;
    last.current.z=player.z;

    if(active && !reducedMotion && travel>.0001 && travel<1.0){
      accumulator.current+=travel;
      const interval=running ? .36 : .29;
      if(accumulator.current>=interval){
        accumulator.current%=interval;
        const nx=-dz/travel;
        const nz=dx/travel;
        const side=(index.current%2===0?1:-1)*.15;
        const spot={born:now,x:player.x+nx*side,z:player.z+nz*side};
        const at=index.current%COUNT;
        records.current[at]=spot;
        // Store the hue of each footstep as it is generated. Previously all
        // footprints used hard-coded cyan regardless of the laboratory.
        rings.current[at]?.material.color.copy(currentTint.current);
        discs.current[at]?.material.color.copy(currentTint.current);
        index.current++;
      }
    }else if(!active){accumulator.current=0;}

    for(let i=0;i<COUNT;i++){
      const spot=records.current[i];
      const age=now-spot.born;
      const maxAge=running ? 1.12 : 1.0;
      const alpha=enabled&&!reducedMotion?clamp(1-age/maxAge,0,1):0;
      const ring=rings.current[i];
      const disc=discs.current[i];
      if(ring){
        ring.visible=alpha>.008;
        ring.position.set(spot.x,.065,spot.z);
        ring.material.opacity=.56*alpha*alpha;
        const scale=1+clamp(age,0,1)*.42;
        ring.scale.setScalar(scale);
      }
      if(disc){
        disc.visible=alpha>.008;
        disc.position.set(spot.x,.046,spot.z);
        disc.material.opacity=.17*alpha*alpha;
        disc.scale.setScalar(1+clamp(age,0,1)*.38);
      }
    }
  });

  return <group name="Visible player movement energy / reactive footsteps" ref={pool}>
    <mesh ref={aura} rotation={UP}>
      <circleGeometry args={[0.52,36]}/>
      <meshBasicMaterial ref={auraMat} color={TRAIL_COLORS.hub} transparent opacity={.02} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide}/>
    </mesh>
    <pointLight ref={lamp} color={TRAIL_COLORS.hub} distance={3.5} decay={2} intensity={0.04}/>
    {Array.from({length:COUNT},(_,i)=><group key={i}>
      <mesh ref={m=>rings.current[i]=m} rotation={UP} geometry={RING} visible={false}>
        <meshBasicMaterial color={TRAIL_COLORS.hub} transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending}/>
      </mesh>
      <mesh ref={m=>discs.current[i]=m} rotation={UP} geometry={DISC} visible={false}>
        <meshBasicMaterial color={TRAIL_COLORS.hub} transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending}/>
      </mesh>
    </group>)}
  </group>;
}
