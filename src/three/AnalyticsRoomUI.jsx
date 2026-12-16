import { Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { PORTFOLIO } from '../content/experience-copy.js';
import HoloSurface from './HoloSurface.jsx';

const ACCENT = '#b5a3ff';
const MESH_FRONT = 55;

function Label({ children, position, size = 0.15, width = 3, color = '#f4f1ff', align = 'left' }) {
  return <Text
    position={position} fontSize={size} maxWidth={width}
    anchorX={align} anchorY="middle" lineHeight={1.21}
    color={color} material-depthTest={false} renderOrder={MESH_FRONT + 2}
  >{children}</Text>;
}
function Backplate({ width, height, selected = false }) {
  return <HoloSurface width={width} height={height} accent={selected?'#ded0ff':ACCENT} selected={selected}/>;
}

const PLACEMENTS = [
  // Inner boundary walls. Rotated planes face the walkable circulation aisle.
  { position:[-3.80,2.30,-13.75], rotation:[0, Math.PI/2, 0] },
  { position:[3.80,2.30,-13.75], rotation:[0,-Math.PI/2,0] },
  { position:[-3.80,2.30,-17.55], rotation:[0, Math.PI/2,0] },
  { position:[3.80,2.30,-17.55], rotation:[0,-Math.PI/2,0] },
];

function WallCapability({ skill, index, selected, onSelect, lang }) {
  const layout=PLACEMENTS[index];
  return <group name={`Wall projection ${skill.label}`} position={layout.position} rotation={layout.rotation}
    onClick={event=>{event.stopPropagation();onSelect(skill.id);}}
    onPointerOver={()=>{document.body.style.cursor='pointer';}}
    onPointerOut={()=>{document.body.style.cursor='';}}>
    <Backplate width={2.55} height={1.30} selected={selected}/>
    <mesh position={[-1.13,0.32,0.08]} renderOrder={MESH_FRONT+1}>
      <planeGeometry args={[0.048,0.46]}/>
      <meshBasicMaterial color={selected ? '#e0d0ff':'#8373cd'} depthTest={false} depthWrite={false}/>
    </mesh>
    <Label position={[-1.00,0.37,0.09]} size={0.142} width={2.12} color={selected?'#f7f2ff':'#c9c0ee'}>
      {String(index+1).padStart(2,'0')} / {skill.title}
    </Label>
    <Label position={[-1.00,-0.02,0.09]} size={0.126} width={2.09} color="#f0edff">
      {skill.eyebrow}
    </Label>
    <Label position={[-1.00,-0.39,0.09]} size={0.112} width={2.03} color="#a8a3d2">
      {lang==='es' ? (selected ? 'HABILIDAD ACTIVA' : 'SELECCIONAR HABILIDAD') : (selected ? 'ACTIVE CAPABILITY' : 'SELECT CAPABILITY')}
    </Label>
  </group>;
}

/** All panels live IN the imported room. No 2D modal or panel on the doorway.
 * They fade near the central core and hide on leaving the interaction radius.
 * The readable HTML inspection UI is centered on the model at x=0,z=-15.25;
 * skills sit on the inner boundary walls to keep the circulation paths free.
 */
export default function AnalyticsRoomUI({ active, selectedSkill, onSelectSkill, reducedMotion=false, lang='en' }) {
  const root = useRef(null);
  const progress = useRef(0);
  const skills=PORTFOLIO[lang].data;
  const skill = skills.find(item=>item.id===selectedSkill)||skills[0];

  useFrame(({camera,clock},delta)=>{
    if(!root.current)return;
    progress.current = reducedMotion ? Number(active) :
      THREE.MathUtils.damp(progress.current, active ? 1 : 0, 9, Math.min(0.08,delta));
    const opacity=progress.current;
    const group=root.current;
    group.visible=opacity>0.012;
    if (!group.visible) return;

    // Animation opacity includes troika Text materials. Each object belongs to
    // this subtree: other rooms' materials are never modified.
    group.traverse(node=>{
      if(!node.isMesh)return;
      const mats=Array.isArray(node.material)?node.material:[node.material];
      for(const material of mats){
        if(!material)continue;
        if(material.userData.analyticsBaseOpacity==null){
          material.userData.analyticsBaseOpacity=material.opacity??1;
        }
        material.transparent=true;
        material.opacity=material.userData.analyticsBaseOpacity*opacity;
        material.depthWrite=false;
      }
    });

  });
  return <group ref={root} name="NEXUS Analytics skill projections" visible={false}>
    {skills.map((item,index)=><WallCapability key={item.id} lang={lang}
      skill={item} index={index} selected={item.id===skill.id}
      onSelect={id=>active&&onSelectSkill(id)} />)}
  </group>;
}
