import { useGLTF } from '@react-three/drei';

// Always use the decoder shipped with our installed Three.js version.
// npm run dev / npm run build copies it to public/draco/.
useGLTF.setDecoderPath('/draco/');
