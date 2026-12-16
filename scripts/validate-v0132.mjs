import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {isWalkable,detectRoom} from '../src/content/world-logic.js';
import {PROJECT_SHOWCASES,nearestProject,projectView} from '../src/content/project-showcases.js';
import {PORTFOLIO} from '../src/content/experience-copy.js';
const read=name=>readFileSync(name,'utf8');
const app=read('src/App.jsx'),scene=read('src/components/Scene.jsx');
const showroom=read('src/three/ProjectShowcases.jsx');
const complex=read('src/three/Complex.jsx');
const css=read('src/styles.css');
assert.ok(['0.13.2','0.13.3','0.13.4','0.13.5','0.13.6','0.13.7','0.13.8','0.13.9','0.14.0'].includes(JSON.parse(read('package.json')).version));
assert.deepEqual(PROJECT_SHOWCASES.map(p=>p.id),['ecovision','alfalfa','thesis']);
for(const [lang,slides] of Object.entries({en:PORTFOLIO.en.projects,es:PORTFOLIO.es.projects})){
  assert.deepEqual(slides.map(s=>s.id),PROJECT_SHOWCASES.map(p=>p.id),`${lang} content matches physical models`);
  for(const slide of slides){
    assert.ok(slide.body.length>100,`${lang}/${slide.id} must provide meaningful role description`);
    assert.ok(slide.evidence.length>50,`${lang}/${slide.id} must provide evidence/context`);
  }
}
assert.ok(PORTFOLIO.en.projects.find(p=>p.id==='thesis').evidence.toLowerCase().includes('development'));
assert.ok(PORTFOLIO.es.projects.find(p=>p.id==='thesis').evidence.toLowerCase().includes('curso'));
const targets=[
  ['sala-1.glb',20,950000],
  ['nexus-analytics-platform-web.glb',16,700000],
  ['nexus-analytics-holograms-web.glb',16,700000],
  ['nexus-warm-web.glb',16,700000],
  ['ecovision-web.glb',9,550000],
  ['alfalfa-web.glb',5,300000],
  ['tesis-web.glb',8,450000],
];
for(const [file,maxMB,maxTris] of targets){
  const bytes=statSync('public/models/'+file).size;
  const raw=readFileSync('public/models/'+file);
  assert.equal(raw.toString('ascii',0,4),'glTF');
  assert.equal(raw.readUInt32LE(8),bytes,'GLB declared bytes mismatch for '+file);
  assert.ok(bytes<maxMB*1048576,`${file}: ${Math.round(bytes/1048576*100)/100} MiB exceeds budget`);
  const length=raw.readUInt32LE(12);
  const doc=JSON.parse(raw.subarray(20,20+length).toString('utf8'));
  assert.ok(doc.meshes?.length>0&&doc.materials?.length>0);
  const primitive=doc.meshes[0].primitives[0];
  const faces=doc.accessors[primitive.indices].count/3;
  assert.ok(faces<maxTris,`${file}: ${faces} triangles exceed web target`);
  assert.ok(faces>1000,`${file}: suspicious missing geometry`);
  assert.ok(!doc.extensionsRequired?.includes('KHR_draco_mesh_compression'),'Draco was not actually encoded; do not mislabel output');
  console.log(`PASS ${file}: ${(bytes/1048576).toFixed(2)} MiB / ${faces.toLocaleString('en-US')} triangles`);
}
// Accessible inspection locations are in the free aisle adjacent to each
// physically blocked display podium — the visitor must never enter a mesh.
const walkPoints={ecovision:[11.65,-5.32],alfalfa:[13.35,-5.32],thesis:[11.15,-9.65]};
for(const p of PROJECT_SHOWCASES){
  const [x,z]=walkPoints[p.id];
  assert.ok(isWalkable(x,z),`${p.id}: cannot reach interaction aisle`);
  assert.equal(detectRoom(x,z),'projects');
  assert.equal(nearestProject(x,z)?.id,p.id,`${p.id}: nearest-pillar hint incorrect`);
  assert.equal(projectView(p.id).eye.length,3);
}
assert.equal(nearestProject(0,-15.25),null,'Cannot trigger project from Analytics');
for(const token of ['ProjectShowcases','onRequestProject={onRequestProject}','inspectionRoom={inspectionRoom}'])assert.ok(complex.includes(token),`Complex missing ${token}`);
for(const token of ['angularSpeed.current','selected||reducedMotion?0','useGLTF(project.file)','cylinderGeometry','shouldLoad','Suspense'])assert.ok(showroom.includes(token),`Exhibit missing ${token}`);
for(const token of ['nearestProject(p.x,p.z','onProjectFocusChange(nearestId)','projectView(activeProjectId)','frameloop={props.experienceStarted'])assert.ok(scene.includes(token),`Scene missing ${token}`);
for(const token of ['nearProjectId','setSelectedSlides(old=>({...old,projects:nearProjectId}))','onRequestProject=useCallback','boot3D','1200'])assert.ok(app.includes(token),`App missing ${token}`);
for(const token of ['nexus-intro-fade','nexus-intro-portrait','nexus-intro-backdrop','nexus-world-enter'])assert.ok(css.includes(token),`Landing missing ${token}`);
const smoothCss=css.slice(css.indexOf('@keyframes nexus-intro-fade'));
for(const keyframe of smoothCss.match(/@keyframes nexus-[^{]+\{[^}]*\}[^}]*\}/g)||[])assert.ok(!keyframe.includes('filter:'),`Landing must avoid animated GPU blur: ${keyframe.slice(0,65)}`);
console.log('PASS v0.13.2 project podium proximity, bilingual case studies, independent hologram motion and staged low-cost landing');
