import ProjectShowcases from './ProjectShowcases.jsx';
import { Text } from '@react-three/drei';
import ImportedRoomAsset from './ImportedRoomAsset.jsx';
import { Suspense, useCallback, useState, useEffect } from 'react';
import SystemsRoomAsset from './SystemsRoomAsset.jsx';
import * as THREE from 'three';
import { STATIONS } from '../content/stations.js';
import { IMPORTED_ROOMS } from '../content/imported-rooms.js';
import InspectionPanel from './InspectionPanel.jsx';
import StationMarkers from './StationMarkers.jsx';
import AnalyticsRoomUI from './AnalyticsRoomUI.jsx';
import AmbientFX from './AmbientFX.jsx';
import AnalyticsHolograms from './AnalyticsHolograms.jsx';
import HubCareerSheet from './HubCareerSheet.jsx';

const palette = {
  hub: { floor: '#202931', wall: '#686861', metal: '#b6b4a5', light: '#d9e8d8', accent: '#75d6df' },
  systems: { floor: '#0b2535', wall: '#1d4354', metal: '#365f73', light: '#5be0ff', accent: '#64e3f8' },
  data: { floor: '#161b3b', wall: '#262452', metal: '#3e3a66', light: '#9d7fff', accent: '#ab9cf5' },
  projects: { floor: '#30251f', wall: '#604335', metal: '#89705b', light: '#f4b773', accent: '#f0b579' }
};

function Block({position, size, color, metalness=0.43, emissive, emissiveIntensity=0}) {
  return <mesh castShadow receiveShadow position={position}>
    <boxGeometry args={size}/>
    <meshStandardMaterial color={color} metalness={metalness} roughness={0.55} emissive={emissive || '#000000'} emissiveIntensity={emissiveIntensity}/>
  </mesh>;
}
function LightBar({position, size, color}) {
  return <mesh position={position}><boxGeometry args={size}/><meshBasicMaterial color={color}/></mesh>;
}
function Floor({x,z,w,d,color,accent}) {
  return <group>
    <Block position={[x,-0.22,z]} size={[w,0.42,d]} color={color} metalness={0.15}/>
    {Array.from({length:Math.floor(w/1.65)},(_,i)=><LightBar key={'w'+i} position={[x-w/2+(i+1)*w/(Math.floor(w/1.65)+1),0.008,z]} size={[0.012,0.014,d-0.1]} color={accent}/>)}
    {Array.from({length:Math.floor(d/1.75)},(_,i)=><LightBar key={'d'+i} position={[x,0.01,z-d/2+(i+1)*d/(Math.floor(d/1.75)+1)]} size={[w-0.1,0.012,0.012]} color={accent}/>)}
  </group>;
}
function Wall({x,z,w,d,h=3.2,color,accent,trim=true}) {
  return <group>
    <Block position={[x,h/2,z]} size={[w,h,d]} color={color}/>
    {trim&&<LightBar position={[x,h-0.12,z+d/2+0.03]} size={[w,0.09,0.03]} color={accent}/>}
  </group>;
}
function Portal({x,z,width=3.8,height=3.45,accent,metal}) {
  return <group position={[x,0,z]}>
    <Block position={[-width/2+0.1,height/2,0]} size={[0.25,height,0.4]} color={metal}/>
    <Block position={[width/2-0.1,height/2,0]} size={[0.25,height,0.4]} color={metal}/>
    <Block position={[0,height-0.12,0]} size={[width,0.24,0.43]} color={metal}/>
    <LightBar position={[0,height-0.28,0.24]} size={[width-0.5,0.08,0.028]} color={accent}/>
    <LightBar position={[-width/2+0.25,1.45,0.25]} size={[0.035,2.55,0.025]} color={accent}/>
    <LightBar position={[width/2-0.25,1.45,0.25]} size={[0.035,2.55,0.025]} color={accent}/>
  </group>;
}
function WorldText({position,children,color='#edf6f4',size=0.25,maxWidth=4}){
  return <Text position={position} fontSize={size} color={color} maxWidth={maxWidth} anchorX="center" anchorY="middle" fontWeight={700}>{children}</Text>;
}
function WallMonitor({position, size=[1.05,0.82], color='#67d8e9'}) {
  return <group position={position}>
    <Block position={[0,0,0]} size={[size[0]+0.11,size[1]+0.09,0.15]} color="#0e1c27" metalness={0.7}/>
    <mesh position={[0,0,0.084]}><planeGeometry args={size}/><meshBasicMaterial color="#0a2632"/></mesh>
    {Array.from({length:5},(_,i)=><LightBar key={i} position={[-size[0]*0.15,0.27-i*0.12,0.092]} size={[i%2?size[0]*0.28:size[0]*0.49,0.025,0.02]} color={color}/>)}
  </group>;
}
function CommandConsole({x,z,accent,scale=1}) {
  return <group position={[x,0,z]} scale={scale}>
    <Block position={[0,0.51,0]} size={[2.0,0.33,0.87]} color="#242c33"/>
    <Block position={[-0.69,0.22,0.06]} size={[0.18,0.55,0.50]} color="#6e7170"/>
    <Block position={[0.69,0.22,0.06]} size={[0.18,0.55,0.50]} color="#6e7170"/>
    <mesh position={[0,0.74,-0.1]} rotation={[-0.38,0,0]}><boxGeometry args={[1.65,0.55,0.08]}/><meshStandardMaterial color="#132f39" metalness={0.3} emissive={accent} emissiveIntensity={0.15}/></mesh>
    <LightBar position={[0,0.55,0.46]} size={[1.6,0.048,0.025]} color={accent}/>
  </group>;
}
function Hub(){
  const p=palette.hub;
  return <group>
    <Floor x={0} z={4} w={12} d={13} color={p.floor} accent="#30444c"/>
    <Wall x={-5.9} z={5} w={0.28} d={9.5} color={p.wall} accent={p.accent}/>
    <Wall x={5.9} z={5} w={0.28} d={9.5} color={p.wall} accent={p.accent}/>
    <Wall x={0} z={10.4} w={12} d={0.28} color={p.wall} accent={p.accent}/>
    <Wall x={-4.8} z={-2.3} w={1.7} d={0.28} color={p.wall} accent={p.accent}/>
    <Wall x={4.8} z={-2.3} w={1.7} d={0.28} color={p.wall} accent={p.accent}/>
    <Portal x={0} z={-2.35} width={4.5} height={3.95} metal={p.metal} accent={p.accent}/>
    {[-4.5,4.5].map(x=><group key={x}>
      <Block position={[x,2.15,5.7]} size={[0.32,4.3,0.44]} color={p.metal}/>
      <LightBar position={[x,2.0,5.95]} size={[0.07,3.0,0.03]} color={p.light}/>
      <WorldText position={[x,3.58,8]} color="#f7e5c2" size={0.17}>DECK 01</WorldText>
      <CommandConsole x={x*.83} z={6.8} accent={p.accent} scale={0.92}/>
      <WallMonitor position={[x,1.75,9.99]} size={[1.12,0.88]} color="#72d7e8"/>
    </group>)}
    <mesh position={[0,4.45,4.3]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[3.0,0.14,8,56]}/><meshStandardMaterial color={p.metal} emissive={p.accent} emissiveIntensity={0.25}/></mesh>
    <mesh position={[0,4.45,4.3]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[2.48,0.035,6,56]}/><meshBasicMaterial color={p.light}/></mesh>
    {[-1,1].map(dir=><group key={dir}>
      <Block position={[dir*3.35,3.56,3.4]} size={[0.44,0.3,7]} color={p.metal}/>
      <LightBar position={[dir*3.35,3.31,3.4]} size={[0.055,0.03,6.4]} color={p.light}/>
    </group>)}
    <Block position={[0,0.54,5.0]} size={[3.5,0.42,1.7]} color="#72736f"/>
    <Block position={[-1.25,0.22,5.0]} size={[0.28,0.6,0.6]} color="#a3a49b"/>
    <Block position={[1.25,0.22,5.0]} size={[0.28,0.6,0.6]} color="#a3a49b"/>
    <mesh position={[0,0.80,4.8]} rotation={[-0.21,0,0]}><boxGeometry args={[2.7,0.15,0.92]}/><meshStandardMaterial color="#0f2a36" emissive="#4d8d9d" emissiveIntensity={0.2}/></mesh>
    <LightBar position={[0,0.8,5.84]} size={[2.4,0.06,0.04]} color={p.light}/>
    <WorldText position={[0,3.35,-2.05]} size={0.25} color="#f3f0e7">N E X U S</WorldText>
    <WorldText position={[0,3.05,-2.05]} size={0.12} color="#9ce0e8">OPERATIONS CORE / SECTOR 00</WorldText>
    <pointLight position={[0,3.3,4]} intensity={2.6} distance={13} color="#d0eeec"/>
  </group>;
}
function ServerRack({x,z,color}){
  return <group position={[x,0,z]}>
    <Block position={[0,1.2,0]} size={[0.75,2.3,1.15]} color="#142a3a" metalness={0.75}/>
    {Array.from({length:8},(_,i)=><group key={i}>
      <Block position={[0,0.35+i*0.26,0.6]} size={[0.62,0.16,0.03]} color="#1d5163"/>
      <LightBar position={[-0.23,0.35+i*0.26,0.64]} size={[0.10,0.03,0.015]} color={color}/>
    </group>)}
  </group>;
}
function Lab({station,children,imported=false}){
  const isData=station.id==='data';
  const layout=imported ? IMPORTED_ROOMS[station.id] : null;
  const w=imported ? layout.width+.18 : (isData?8.3:7.7);
  const d=imported ? layout.depth+.18 : (isData?7.0:6.9);
  const p=palette[station.id];
  const [x,,stationZ]=station.position;
  const roomZ=imported ? layout.position[2] : stationZ;
  // Existing corridor portals retain their exact original world position;
  // the new full-size rooms extend further *back* from those entrances.
  const portalZ=stationZ+(isData?7.0:6.9)/2-0.18;
  return <group>
    {imported ? <>
      {/* Ground-level contiguous slab. The imported GLB's sculpted interior floor
          is y=0; its decorative foundation is buried under this structural base.
          Both areas share the same walkable plane, no raised stage / steps. */}
      <Block position={[x,-0.29,roomZ]} size={[w,0.42,d]} color={p.floor} metalness={0.1}/>
      {/* A floor seam, not a decorative platform: closes gaps at the doorway. */}
      <Block position={[x,-0.075,portalZ+0.16]} size={[isData?3.15:3.45,0.14,0.86]} color={p.floor} metalness={0.13}/>
    </> : <>
      <Floor x={x} z={roomZ} w={w} d={d} color={p.floor} accent={p.wall}/>
      <Wall x={x} z={roomZ-d/2+0.12} w={w} d={0.28} color={p.wall} accent={p.accent}/>
      <Wall x={x-w/2+0.15} z={roomZ-0.65} w={0.3} d={d-1.3} color={p.wall} accent={p.accent}/>
      <Wall x={x+w/2-0.15} z={roomZ-0.65} w={0.3} d={d-1.3} color={p.wall} accent={p.accent}/>
    </>}
    {station.id==='projects'
      ? <group name="Warm clear-span entrance — no freestanding support posts">
          <Block position={[x,3.48,portalZ]} size={[3.45,.22,.32]} color={p.metal} />
          <LightBar position={[x,3.37,portalZ+.18]} size={[3.25,.045,.035]} color={p.accent}/>
        </group>
      : <Portal x={x} z={portalZ} width={3.0} height={3.6} metal={p.metal} accent={p.accent}/>}
    <WorldText position={[x,3.92,portalZ+0.14]} size={0.20} color={p.light}>{station.number}  /  {station.shortName.toUpperCase()}</WorldText>
    {!imported && <mesh position={[x,0.025,roomZ+0.7]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[1.55,1.62,60]}/><meshBasicMaterial color={p.accent} side={THREE.DoubleSide} transparent opacity={0.52}/></mesh>}
    {children}
    <pointLight position={[x,3.3,roomZ-1]} color={p.light} intensity={2.2} distance={9}/>
  </group>;
}
function SystemsRoom({onAssetReady}) {
  const p=palette.systems;
  return <Lab station={STATIONS[0]}>
    {/* Custom user-supplied scene is the architectural centerpiece of Room 01.
        Old racks are removed to avoid clipping through the imported console. */}
    <Suspense fallback={<group position={[-9,1.4,-7.58]}>
      <mesh><boxGeometry args={[5.15,2.8,4.8]}/><meshBasicMaterial color={p.accent} wireframe transparent opacity={0.24}/></mesh>
    </group>}>
      <SystemsRoomAsset onAssetReady={onAssetReady} />
    </Suspense>
    <pointLight position={[-9,3.45,-7]} color="#ffebc6" intensity={1.9} distance={7.5}/>
    <pointLight position={[-9,3.2,-9.4]} color={p.accent} intensity={1.3} distance={6}/>
    {[-11.8,-6.2].map(x => <group key={x}>
      <LightBar position={[x,0.045,-4.56]} size={[0.08,0.03,1.4]} color={p.accent}/>
      <LightBar position={[x,0.045,-7.0]} size={[0.08,0.03,1.5]} color={p.accent}/>
    </group>)}
    {/* Inspection UI is anchored at the actual center of Sala 1, only after E. */}
  </Lab>;
}
/** An enclosed, readable boundary around the actual Analytics GLB footprint.
 * Side and rear walls align with the pre-existing solid world colliders.
 * The front is closed EXCEPT for the central 3.3m corridor doorway.
 * Translucent roof glazing allows the orbit camera to recover when zoomed out.
 */
function AnalyticsEnclosure() {
  const p=palette.data;
  const center=-15.25, depth=9.45, height=4.8;
  const front=-10.51, back=-20.14;
  return <group name="Analytics laboratory architectural enclosure">
    <Wall x={-4.17} z={center} w={0.28} d={depth+0.2} h={height} color="#1b2143" accent={p.accent}/>
    <Wall x={4.17} z={center} w={0.28} d={depth+0.2} h={height} color="#1b2143" accent={p.accent}/>
    <Wall x={0} z={back} w={8.48} d={0.30} h={height} color="#1b2143" accent={p.accent}/>
    <Wall x={-2.91} z={front} w={2.5} d={0.28} h={height} color="#242c54" accent={p.accent}/>
    <Wall x={2.91} z={front} w={2.5} d={0.28} h={height} color="#242c54" accent={p.accent}/>
    {/* Lintel above doorway; no obstruction at walking height. */}
    <Block position={[0,4.35,front]} size={[3.32,0.9,0.28]} color="#34335d" metalness={0.68}/>
    <LightBar position={[0,4.78,front+0.23]} size={[3.35,0.045,0.04]} color="#b8b5ff"/>
    {/* Roof beams and translucent glass cap make a closed laboratory without
        making the third-person camera unusable at large zoom. */}
    <Block position={[-3.99,4.86,center]} size={[0.28,0.18,depth+0.2]} color="#3a3f67"/>
    <Block position={[3.99,4.86,center]} size={[0.28,0.18,depth+0.2]} color="#3a3f67"/>
    {[-18.65,-15.25,-11.85].map((z)=><Block key={z} position={[0,4.87,z]} size={[8.05,0.17,0.25]} color="#474b78"/>)}
    <mesh position={[0,4.89,center]} rotation={[-Math.PI/2,0,0]}>
      <planeGeometry args={[7.7,depth-0.1]}/>
      <meshBasicMaterial color="#636fa9" side={THREE.DoubleSide} opacity={0.14} transparent depthWrite={false}/>
    </mesh>
    {[-3.64,3.64].map(x=><LightBar key={x} position={[x,4.72,center]} size={[0.038,0.036,depth-0.8]} color="#a8a5fa"/>)}
    <pointLight position={[0,4.05,-15.35]} color="#bbb1ff" intensity={1.9} distance={10}/>
    <pointLight position={[-3.25,3.15,-18.1]} color="#8d7dfa" intensity={0.85} distance={5}/>
    <pointLight position={[3.25,3.15,-13.4]} color="#78ddec" intensity={0.8} distance={5}/>
    <WorldText position={[0,4.05,front+0.2]} size={0.19} color="#ddd4ff">NEXUS ANALYTICS / ROOM 02</WorldText>
  </group>;
}
function DataRoom({playerRef,active,selectedSkill,onSelectSkill,reducedMotion,onAssetReady,lang}) {
  const [platformReady,setPlatformReady]=useState(false);
  const [hologramsReady,setHologramsReady]=useState(false);
  const onPlatformLoaded=useCallback(()=>setPlatformReady(true),[]);
  const onHologramsLoaded=useCallback(()=>setHologramsReady(true),[]);
  const analyticsModelReady=platformReady&&hologramsReady;
  useEffect(()=>{if(analyticsModelReady)onAssetReady?.('data');},[analyticsModelReady,onAssetReady]);
  return <Lab station={STATIONS[1]} imported>
    <ImportedRoomAsset id="data" preload playerRef={playerRef} onLoaded={onPlatformLoaded}/>
    <Suspense fallback={null}><AnalyticsHolograms onLoaded={onHologramsLoaded} reducedMotion={reducedMotion} selectedSkill={selectedSkill} inspecting={active}/></Suspense>
    <AnalyticsEnclosure/>
    {/* These components stay invisible until visitors approach from the
        walkable aisles around the central physical analytics core. */}
    <AnalyticsRoomUI active={active && analyticsModelReady} selectedSkill={selectedSkill} onSelectSkill={onSelectSkill} reducedMotion={reducedMotion} lang={lang}/>
  </Lab>;
}
/** Closed NEXUS Warm laboratory with a visible threshold and breathable 3.4m portal.
 * Outer enclosure matches world-logic.js; central podium and pillars remain
 * exactly where Meshy/mesh-collider data place them. Roof is translucent to
 * keep third-person orbital camera usable inside the room.
 */
function ProjectsEnclosure(){
  const p=palette.projects;
  const x=IMPORTED_ROOMS.projects.position[0];
  const center=-8.2, depth=9.33, height=4.8, front=-3.47, back=-12.94;
  return <group name="NEXUS Warm gallery — shifted east, open central approach">
    {/* Actual room walls, not freestanding columns in the walkway. */}
    <Wall x={x-4.17} z={center} w={.28} d={depth+.2} h={height} color="#3c2823" accent={p.accent}/>
    <Wall x={x+4.17} z={center} w={.28} d={depth+.2} h={height} color="#3c2823" accent={p.accent}/>
    <Wall x={x} z={back} w={8.48} d={.3} h={height} color="#3c2823" accent={p.accent}/>
    <Wall x={x-2.93} z={front} w={2.52} d={.28} h={height} color="#47352d" accent={p.accent}/>
    <Wall x={x+2.93} z={front} w={2.52} d={.28} h={height} color="#47352d" accent={p.accent}/>
    <Block position={[x,4.37,front]} size={[3.35,.87,.30]} color="#493a33" metalness={.62}/>
    <LightBar position={[x,4.82,front+.22]} size={[3.40,.06,.045]} color="#ffc888"/>
    {/* A flush threshold; no structural column intercepts the corridor. */}
    <Block position={[x,-.27,-2.92]} size={[3.46,.41,1.06]} color="#302821" metalness={.24}/>
    <LightBar position={[x,0.011,-2.90]} size={[3.13,.024,.025]} color="#f2b877"/>
    {[-3.66,3.66].map(offset=><group key={offset}>
      <LightBar position={[x+offset,.027,center]} size={[.042,.045,depth-.8]} color="#e8a76f"/>
      <LightBar position={[x+offset,4.68,center]} size={[.045,.042,depth-.8]} color="#c68553"/>
    </group>)}
    <Block position={[x-3.95,4.90,center]} size={[.26,.15,depth+.2]} color="#644338"/>
    <Block position={[x+3.95,4.90,center]} size={[.26,.15,depth+.2]} color="#644338"/>
    {[-11.55,-8.2,-4.75].map(z=><Block key={z} position={[x,4.91,z]} size={[8.05,.14,.22]} color="#6b4c3b"/>)}
    <mesh position={[x,4.92,center]} rotation={[-Math.PI/2,0,0]}>
      <planeGeometry args={[7.76,depth-.10]}/>
      <meshBasicMaterial color="#c39169" transparent opacity={.10} side={THREE.DoubleSide} depthWrite={false}/>
    </mesh>
    {/* Illuminated corridor rail markers are flush, not physical obstructions. */}
    {[-1.78,1.78].map(offset=><LightBar key={offset}
      position={[x+offset,0.018,-3.17]} size={[.06,.025,.48]} color="#f5b87c"/>)}
    <pointLight position={[x,4.15,-8.1]} color="#ffd2a0" intensity={1.4} distance={11}/>
    <WorldText position={[x,4.05,front+.22]} size={.18} color="#ffdfae">NEXUS WARM / ROOM 03</WorldText>
  </group>;
}
function ProjectsRoom({playerRef,onAssetReady,inspectionRoom,activeProjectId,reducedMotion,onRequestProject,lang,forceLoad=false}) {
  const p = palette.projects;
  return <Lab station={STATIONS[2]} imported>
    <ImportedRoomAsset id="projects" preload playerRef={playerRef} onLoaded={()=>onAssetReady?.('projects')}/>
    <ProjectsEnclosure/>
    <pointLight position={[12.5,3.7,-8.3]} color="#ffc27c" intensity={2.4} distance={10}/>
    <pointLight position={[10.5,3.0,-10.1]} color={p.accent} intensity={1.0} distance={7}/>
    {/* Three separately optimized project GLBs hover over their existing
        Meshy display pillars. Press E or click when close to inspect one. */}
    <ProjectShowcases playerRef={playerRef} inspectionRoom={inspectionRoom}
      activeProjectId={activeProjectId} reducedMotion={reducedMotion}
      onInspect={onRequestProject} lang={lang} forceLoad={forceLoad}/>

  </Lab>;
}
/** Illuminated circulation paths leading from the hub into all three labs.
 * These have no colliders and remain level with the existing floor.
 */
function GuidancePaths(){
  const routes=[
    {color:'#53d8ef',label:'01 / SYSTEMS  ←',x:-5.3,z:-3.2,len:5.4,axis:'x'},
    {color:'#a994f8',label:'02 / ANALYTICS  ↑',x:0,z:-8.2,len:7.8,axis:'z'},
    {color:'#f0b579',label:'→  03 / WARM',x:8.2,z:-3.2,len:8.4,axis:'x'},
  ];
  return <group name="Illuminated accessible wayfinding to all three laboratories">
    {routes.map(r=><group key={r.label}>
      <mesh position={[r.x,0.012,r.z]} rotation={[-Math.PI/2,0,0]}>
        <planeGeometry args={r.axis==='x'?[r.len,0.045]:[0.045,r.len]}/>
        <meshBasicMaterial color={r.color} transparent opacity={0.76} side={THREE.DoubleSide}/>
      </mesh>
      {[-1,0,1].map(k=><mesh key={k} position={[r.axis==='x'?r.x+k:0,0.017,r.axis==='z'?r.z+k:r.z]} rotation={[-Math.PI/2,0,r.axis==='x'?-Math.PI/2:0]}>
        <coneGeometry args={[0.16,0.26,3]}/><meshBasicMaterial color={r.color} transparent opacity={0.64} side={THREE.DoubleSide}/>
      </mesh>)}
      <Text position={[r.x,0.055,r.z]} rotation={[-Math.PI/2,0,0]} fontSize={0.21} color={r.color} anchorX="center" anchorY="middle">{r.label}</Text>
    </group>)}
  </group>;
}
export default function Complex({prepareProjects,selectedNode,onSelectNode,activeRoom,consoleNearby,analyticsNearby,projectsNearby,inspectionRoom,lang,onCloseInspection,onSelectSlide,selectedSlides,selectedAnalyticsSkill,onSelectAnalyticsSkill,reducedMotion,playerRef,onAssetReady,onRequestProject,activeProjectId,profileNearby,onOpenProfile}){
  return <group>
    <color attach="background" args={['#070b13']}/>
    <fog attach="fog" args={['#070b13',33,65]}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.49,-3]} receiveShadow><planeGeometry args={[80,80]}/><meshStandardMaterial color="#080f18" roughness={0.92}/></mesh>
    <gridHelper args={[54,54,'#274254','#142738']} position={[0,-0.476,-3]}/>
    <Floor x={0} z={-7.2} w={3.7} d={10.0} color="#213646" accent="#4b6672"/>
    <Floor x={-5.55} z={-3.35} w={7.4} d={4.2} color="#233a47" accent="#506775"/>
    <Floor x={7.6} z={-3.35} w={11.5} d={4.2} color="#233a47" accent="#506775"/>
    <Hub/>
    <Suspense fallback={null}>
      <HubCareerSheet lang={lang} nearby={profileNearby} onOpen={onOpenProfile} reducedMotion={reducedMotion} onAssetReady={onAssetReady}/>
    </Suspense>
    <GuidancePaths/>
    <AmbientFX reducedMotion={reducedMotion} playerRef={playerRef} activeRoom={activeRoom}/>
    <SystemsRoom onAssetReady={onAssetReady}/>
    <DataRoom playerRef={playerRef} active={inspectionRoom==='data'} selectedSkill={selectedAnalyticsSkill} onSelectSkill={onSelectAnalyticsSkill} reducedMotion={reducedMotion} onAssetReady={onAssetReady} lang={lang}/>
    <ProjectsRoom playerRef={playerRef} onAssetReady={onAssetReady} reducedMotion={reducedMotion}
      inspectionRoom={inspectionRoom} activeProjectId={activeProjectId} onRequestProject={onRequestProject} lang={lang} forceLoad={prepareProjects||activeRoom==='projects'}/>
    {['systems'].map(id=><StationMarkers key={id} room={id} lang={lang}
      active={inspectionRoom===id} selected={selectedSlides[id]} onSelect={onSelectSlide}/>)}
    {inspectionRoom&&<InspectionPanel room={inspectionRoom} lang={lang} slide={selectedSlides[inspectionRoom]}
      onSlide={onSelectSlide} onClose={onCloseInspection}/>}
  </group>;
}
