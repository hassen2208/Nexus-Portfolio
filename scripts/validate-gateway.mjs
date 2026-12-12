import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
const source=readFileSync('src/App.jsx','utf8');
const entrance=readFileSync('src/components/EntranceScreen.jsx','utf8');
for(const token of ['<EntranceScreen','allAssetsReady','experienceStarted={entered}','preloadAllAssets={true}','onAssetReady={onAssetReady}'])
 assert.ok(source.includes(token),`Missing app integration: ${token}`);
for(const token of ['canEnter=ready&&!active&&!failed','disabled={!canEnter||exiting}',"onClick={()=>beginEntry('free')}","onLanguageChange('es')",'hassen-portrait.webp'])
 assert.ok(entrance.includes(token),`Missing bilingual gateway: ${token}`);
assert.ok(statSync('public/images/hassen-portrait.webp').size>20000);
for(const token of ["onAssetReady?.('avatar')","new THREE.AnimationMixer"])
 assert.ok(readFileSync('src/three/Avatar.jsx','utf8').includes(token),`Missing avatar load signal: ${token}`);
assert.ok(readFileSync('src/three/SystemsRoomAsset.jsx','utf8').includes("onAssetReady?.('systems')"));
assert.ok(readFileSync('src/three/Complex.jsx','utf8').includes("onAssetReady?.('data')"));
assert.ok(readFileSync('src/three/Complex.jsx','utf8').includes("onAssetReady?.('projects')"));
assert.ok(readFileSync('src/three/gltf-config.js','utf8').includes("useGLTF.setDecoderPath('/draco/')"));
assert.ok(readFileSync('scripts/draco-pipeline.mjs','utf8').includes('KHR_draco_mesh_compression'));
assert.ok(entrance.includes("onClick={()=>beginEntry('guided')}"),'Guided entry must be separately gated');
console.log('PASS: bilingual portrait gateway with free + guided entry and asset-ready gating');
