import { Text } from '@react-three/drei';
import { PORTFOLIO, INSPECTION_ANCHORS } from '../content/experience-copy.js';
import HoloSurface from './HoloSurface.jsx';
/** Smaller in-world capability beacons: mounted on peripheral walls / pillars,
 * avoiding the old 5.7-meter panel that obscured the imported room models.
 * The main readable panel is Html anchored at the real room's center.
 */
const MARKERS={
  systems:[
    {position:[-12.27,1.65,-6.4],rotation:[0,Math.PI/2,0]},
    {position:[-5.78,1.65,-6.4],rotation:[0,-Math.PI/2,0]},
    {position:[-12.27,1.65,-8.8],rotation:[0,Math.PI/2,0]},
    {position:[-5.78,1.65,-8.8],rotation:[0,-Math.PI/2,0]},
  ],
  projects:[
    {position:[9.80,1.8,-6.5],rotation:[0,Math.PI/2,0]},
    {position:[15.20,1.8,-6.5],rotation:[0,-Math.PI/2,0]},
    {position:[9.80,1.8,-10.0],rotation:[0,Math.PI/2,0]},
    {position:[15.20,1.8,-10.0],rotation:[0,-Math.PI/2,0]},
  ],
};
export default function StationMarkers({room,lang,active,onSelect,selected}){
  if(!active || !MARKERS[room])return null;
  const color=INSPECTION_ANCHORS[room].accent;
  const slides=PORTFOLIO[lang][room];
  return <group name={`${room} interior capability projections`}>
    {MARKERS[room].map((layout,index)=>{
      const item=slides[index];
      const activeItem=item.id===selected;
      return <group key={item.id} position={layout.position} rotation={layout.rotation}>
        <group onClick={e=>{e.stopPropagation();onSelect(item.id);}}
          onPointerOver={()=>document.body.style.cursor='pointer'}
          onPointerOut={()=>document.body.style.cursor=''}>
          <HoloSurface width={1.82} height={.94} accent={color} selected={activeItem}/>
          <Text position={[-0.69,0.17,0.043]} fontSize={0.115} maxWidth={1.31} anchorX="left" color={color}>{`NEXUS / 0${index+1}`}</Text>
          <Text position={[-0.69,-0.025,0.047]} fontSize={0.13} maxWidth={1.32} anchorX="left" color="#f2f7ff">{item.title}</Text>
          <Text position={[-0.69,-0.30,0.047]} fontSize={0.088} maxWidth={1.31} anchorX="left" color={color}>{item.eyebrow}</Text>
        </group>
      </group>;
    })}
  </group>;
}
