import { useMemo } from 'react';
import * as THREE from 'three';

/** Lightweight chamfered holo-surface shared by all three labs.
 * Genuine world-space 3D geometry (not a flat HTML rectangle), intended for
 * floating captions around the central inspection UI. Keep real text crisp.
 */
export default function HoloSurface({width=2.1,height=1.12,accent='#68dce9',selected=false}) {
  const {face,outline}=useMemo(()=>{
    const w=width/2,h=height/2,c=Math.min(.19,width*.09,height*.19);
    const points=[[-w+c,h],[w-c,h],[w,h-c],[w,-h+c],[w-c,-h],[-w+c,-h],[-w,-h+c],[-w,h-c]];
    const shape=new THREE.Shape();
    shape.moveTo(...points[0]);points.slice(1).forEach(pt=>shape.lineTo(...pt));shape.closePath();
    const vertices=new Float32Array([...points,points[0]].flatMap(([x,y])=>[x,y,0]));
    const outline=new THREE.BufferGeometry();outline.setAttribute('position',new THREE.BufferAttribute(vertices,3));
    return {face:shape,outline};
  },[width,height]);
  return <group name="NEXUS chamfered holographic surface">
    {/* The shell remains optically translucent, while the type rests in front. */}
    <mesh renderOrder={42}>
      <shapeGeometry args={[face]}/>
      <meshBasicMaterial color={selected?'#133647':'#081d2a'} transparent opacity={.91} side={THREE.DoubleSide} depthWrite={false}/>
    </mesh>
    <line position={[0,0,.018]} geometry={outline} renderOrder={43}>
      <lineBasicMaterial color={accent} transparent opacity={selected?1:.82} depthTest={false} depthWrite={false}/>
    </line>
    <line position={[0,0,.010]} scale={[1.018,1.04,1]} geometry={outline} renderOrder={42}>
      <lineBasicMaterial color={accent} transparent opacity={.16} depthTest={false} depthWrite={false}/>
    </line>
    <mesh position={[0,height*.34,.026]} renderOrder={44}>
      <planeGeometry args={[width*.65,.018]}/>
      <meshBasicMaterial color={accent} transparent opacity={selected?.85:.4} depthTest={false} depthWrite={false}/>
    </mesh>
    <mesh position={[-width*.39,-height*.12,.027]} renderOrder={44}>
      <planeGeometry args={[.026,height*.43]}/>
      <meshBasicMaterial color={accent} transparent opacity={selected?.9:.45} depthTest={false} depthWrite={false}/>
    </mesh>
    <mesh position={[width*.39,-height*.33,.027]} renderOrder={44}>
      <planeGeometry args={[width*.13,.018]}/>
      <meshBasicMaterial color={accent} transparent opacity={.35} depthTest={false} depthWrite={false}/>
    </mesh>
  </group>;
}
