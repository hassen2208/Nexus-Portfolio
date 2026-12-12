import { Text, Float } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SYSTEM_NODES } from '../content/stations.js';

function Txt({ children, position, size = 0.16, width = 4, color = '#ecfbff', bold = false, align = 'left' }) {
  return <Text position={position} color={color} fontSize={size} maxWidth={width}
    anchorX={align} anchorY="middle" lineHeight={1.25} fontWeight={bold ? 700 : 400}>
    {children}
  </Text>;
}

function HoloFrame({ width = 5.25, height = 2.9, accent = '#73e7ee' }) {
  return <group>
    <mesh><planeGeometry args={[width, height]}/><meshBasicMaterial color="#071421" side={THREE.DoubleSide} transparent opacity={0.87} depthWrite={false}/></mesh>
    <mesh position={[0, 0, -0.018]}><planeGeometry args={[width + 0.14, height + 0.14]}/><meshBasicMaterial color={accent} transparent opacity={0.07} depthWrite={false} side={THREE.DoubleSide}/></mesh>
    {[-1, 1].map(side => <group key={side}>
      <mesh position={[side * width/2,0,0.02]}><boxGeometry args={[0.027,height,0.025]}/><meshBasicMaterial color={accent}/></mesh>
      <mesh position={[0,side * height/2,0.02]}><boxGeometry args={[width,0.027,0.025]}/><meshBasicMaterial color={accent}/></mesh>
    </group>)}
    <mesh position={[0,height/2 - 0.11,0.03]}><boxGeometry args={[width-0.22,0.024,0.02]}/><meshBasicMaterial color={accent} transparent opacity={0.65}/></mesh>
    <mesh position={[0,-height/2 + 0.12,0.03]}><boxGeometry args={[width-0.22,0.024,0.02]}/><meshBasicMaterial color={accent} transparent opacity={0.35}/></mesh>
  </group>;
}

/** Four clear capabilities, not generic system diagram placeholders. */
function SkillTab({ node, position, selected, onSelect }) {
  const accent = selected ? '#b5f8ff' : '#749ca9';
  return <group position={position}>
    <mesh onClick={e => { e.stopPropagation(); onSelect(node.id); }}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = ''; }}>
      <planeGeometry args={[1.75, 0.41]} />
      <meshBasicMaterial color={selected ? '#1a5c72' : '#0c2939'} transparent opacity={0.98} side={THREE.DoubleSide}/>
    </mesh>
    <mesh position={[-0.83, 0, 0.014]}>
      <planeGeometry args={[0.035, 0.34]}/>
      <meshBasicMaterial color={accent}/>
    </mesh>
    <Txt position={[-0.75,0,0.037]} size={0.126} width={1.56} color={selected ? '#ffffff' : '#aec5cf'} bold>
      {node.order}  {node.label}
    </Txt>
  </group>;
}

/** The floating card exists in world space and opens ONLY near Sala 1's desk.
 * It turns toward the player camera for readability, and animates its scale
 * without re-rendering React on every frame. Hidden cards are not clickable.
 */
export function SystemsHologram({ selectedNode, onSelectNode, active, reducedMotion = false }) {
  const detail = SYSTEM_NODES.find(n => n.id === selectedNode) || SYSTEM_NODES[0];
  const card = useRef(null);
  const amount = useRef(0);
  const center = [-9, 2.32, -6.37];

  useFrame(({ camera, clock }, delta) => {
    const group = card.current;
    if (!group) return;
    const target = active ? 1 : 0;
    amount.current = reducedMotion ? target : THREE.MathUtils.damp(amount.current, target, 11, Math.min(delta, 0.07));
    const t = amount.current;
    group.visible = t > 0.015;
    group.scale.setScalar(0.83 + t * 0.17);
    group.position.y = center[1] + (reducedMotion ? 0 : Math.sin(clock.elapsedTime * 1.6) * 0.035 * t);
    // The face is on +Z; turn about world Y to face any orbit-camera angle.
    group.rotation.y = Math.atan2(camera.position.x - center[0], camera.position.z - center[2]);
  });

  return <group ref={card} name="Systems skill popup — proximity activated"
      position={center} visible={false}>
    <HoloFrame accent="#65dcf3" width={5.68} height={3.1} />
    <Txt position={[-2.60,1.22,0.10]} size={0.225} width={5.1} bold color="#bbf7ff">
      THE BUILDER  /  MY TECH SKILLS
    </Txt>
    <Txt position={[-2.60,0.92,0.10]} size={0.133} width={5.2} color="#91b8c6">
      SYSTEMS & ARCHITECTURE   •   SELECT A CAPABILITY
    </Txt>
    <mesh position={[0,0.78,0.06]}>
      <planeGeometry args={[5.18,0.016]}/>
      <meshBasicMaterial color="#4aa8bd" transparent opacity={0.72}/>
    </mesh>
    {SYSTEM_NODES.map((node, i) =>
      <SkillTab key={node.id} node={node}
        position={[-1.72, 0.46 - i * 0.49, 0.13]}
        selected={node.id === selectedNode} onSelect={id => active && onSelectNode(id)} />
    )}
    <mesh position={[-0.72,-0.25,0.07]}>
      <planeGeometry args={[0.018,1.98]}/>
      <meshBasicMaterial color="#346679" transparent opacity={0.65}/>
    </mesh>
    <Txt position={[-0.48,0.49,0.10]} size={0.205} width={3.02} bold color="#9eeef9">
      {detail.headline}
    </Txt>
    <Txt position={[-0.48,0.05,0.10]} size={0.145} width={2.98}>
      {detail.responsibility}
    </Txt>
    <Txt position={[-0.48,-0.66,0.10]} size={0.129} width={3.0} color="#abd6e1">
      {detail.proof}
    </Txt>
    <Txt position={[-0.48,-1.17,0.10]} size={0.125} width={3.02} color="#6de1ed">
      TOOLS  /  {detail.technologies.join('  ·  ')}
    </Txt>
    <mesh position={[0,-1.37,0.035]}>
      <planeGeometry args={[5.28,0.015]}/>
      <meshBasicMaterial color="#47a3b9" transparent opacity={0.5}/>
    </mesh>
  </group>;
}

export function DataHologram() {
  return <group position={[0,2.1,-16.0]}>
    <Float floatIntensity={0.11} rotationIntensity={0} speed={0.7}>
      <HoloFrame accent="#ab9cf5" width={5.7} height={3.0}/>
      <Txt position={[-2.55,1.14,0.08]} size={0.25} width={5} bold color="#d0bdff">THE ANALYST  /  DATA & ANALYTICS</Txt>
      <Txt position={[-2.55,0.78,0.08]} size={0.16} width={4.9}>SQL  /  Power BI  /  reporting  /  decision support</Txt>
      {[0.53,0.75,0.37,0.82,0.64,0.9,0.55,0.77].map((h,i)=><mesh key={i} position={[-2.2+i*0.63,-0.53+h/2,0.12]}>
        <boxGeometry args={[0.38,h*1.7,0.075]}/><meshBasicMaterial color={i%2?'#8873ce':'#6cd9d8'} transparent opacity={0.72}/>
      </mesh>)}
      <Txt position={[-2.55,-1.14,0.08]} size={0.14} width={5.0} color="#bdb1e7">Visualization concept • interactive filters planned for Sprint 3</Txt>
    </Float>
  </group>;
}

export function ProjectsHologram() {
  return <group position={[9,2.05,-9.0]}>
    <Float floatIntensity={0.09} rotationIntensity={0} speed={0.74}>
      <HoloFrame accent="#f0b579" width={5.7} height={3.15}/>
      <Txt position={[-2.55,1.2,0.08]} size={0.25} width={5.0} bold color="#ffce92">THE OPERATOR  /  PROJECTS</Txt>
      <Txt position={[-2.55,0.82,0.08]} size={0.15} width={5.0} color="#e4c8aa">Delivering software and improving real operations</Txt>
      <mesh position={[-1.33,0.11,0.08]}><planeGeometry args={[2.42,0.95]}/><meshBasicMaterial color="#4d2c23" transparent opacity={0.85}/></mesh>
      <mesh position={[1.33,0.11,0.08]}><planeGeometry args={[2.42,0.95]}/><meshBasicMaterial color="#453327" transparent opacity={0.85}/></mesh>
      <Txt position={[-2.42,0.34,0.14]} size={0.21} color="#ffd29e" bold width={2.0}>ALFALFA</Txt>
      <Txt position={[-2.42,-0.02,0.14]} size={0.15} width={2.02}>Operations / POS\nPurchasing / workflows</Txt>
      <Txt position={[0.25,0.34,0.14]} size={0.21} color="#ffd29e" bold width={2.0}>ECOVISION</Txt>
      <Txt position={[0.25,-0.02,0.14]} size={0.15} width={2.02}>Software project\nCase study pending</Txt>
      <Txt position={[-2.55,-1.13,0.08]} size={0.14} width={5.0} color="#d4b99d">Verified cases and detailed workflows planned for Sprint 3</Txt>
    </Float>
  </group>;
}
