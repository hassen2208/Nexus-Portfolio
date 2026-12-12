import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PORTFOLIO,COPY,INSPECTION_ANCHORS} from '../src/content/experience-copy.js';
import {isWalkable,detectRoom} from '../src/content/world-logic.js';
import {shouldShowSystemsConsole} from '../src/content/console-proximity.js';
import {shouldShowAnalyticsHub} from '../src/content/analytics-proximity.js';
import {nearestProject, projectView} from '../src/content/project-showcases.js';
for(const lang of ['en','es']){
 assert.ok(Object.keys(COPY[lang]).length>40);
 for(const room of ['systems','data','projects']){
  const slides=PORTFOLIO[lang][room];
  assert.equal(slides.length,room==='projects'?3:4);
  assert.equal(new Set(slides.map(s=>s.id)).size,slides.length);
  slides.forEach(s=>{
   for(const key of ['eyebrow','title','body','evidence'])assert.ok(s[key]?.length>3,`${lang}/${room} ${key}`);
   assert.ok(s.tags.length>=3);
  });
  assert.equal(INSPECTION_ANCHORS[room].position.length,3);
  assert.equal(INSPECTION_ANCHORS[room].eye.length,3);
 }
}
// Enclosed, connected doors and extended corridor shoulders.
for(const [r,x,z] of [['systems',-9,-4.3],['data',0,-11.2],['projects',12.5,-4.3]]){
 assert.equal(detectRoom(x,z),r);
 assert.ok(isWalkable(x,z),`Portal to ${r} blocked`);
}
assert.ok(shouldShowSystemsConsole(-9,-4.65), 'Systems can be opened at its approach');
assert.ok(shouldShowAnalyticsHub(-3.1,-15.25), 'Analytics aisle access');
assert.equal(nearestProject(11.65,-5.32)?.id,'ecovision','EcoVision pillar is reachable');
assert.equal(projectView('alfalfa').position[0],14.7);
const scene=readFileSync('src/components/Scene.jsx','utf8');
for(const check of ['if (inspectionRoom && INSPECTION_ANCHORS[inspectionRoom])','keys.current.clear()','nearestProject','inspectionRoom={inspectionRoom}'])
 assert.ok(scene.includes(check),`Scene missing ${check}`);
const app=readFileSync('src/App.jsx','utf8');
for(const check of ["k==='e'", "k==='escape'",'setInspectionRoom(roomId)','cycleSlide','onSelectSlide','setLanguage'])
 assert.ok(app.includes(check),`App missing ${check}`);
const ui=readFileSync('src/three/InspectionPanel.jsx','utf8');
for(const check of ['<Html position={anchor.position} center','key={`${lang}-${room}-${info.id}`}','onClose','aria-selected'])
 assert.ok(ui.includes(check),`Inspection slide missing ${check}`);
assert.ok(!readFileSync('src/three/Complex.jsx','utf8').includes('<SystemsHologram'), 'Old giant display still mounted');
console.log('PASS: all rooms E to inspect, Escape close, first-person view, bilingual slides, connected doors');
