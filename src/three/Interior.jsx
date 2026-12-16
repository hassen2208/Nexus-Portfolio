import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { detectRoom } from '../content/world-logic.js';

// Keep shells, portals and lights mounted. Only skip dense interior meshes
// behind other rooms' walls. Use the camera so guided stops work independently.
export default function Interior({room, children}) {
  const group = useRef();
  useFrame(({camera}) => {
    const {x,y,z} = camera.position;
    const inside = y < 4 ? detectRoom(x,z) : null;
    group.current.visible = !inside || inside === room;
  });
  return <group ref={group}>{children}</group>;
}
