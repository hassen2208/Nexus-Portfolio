import assert from 'node:assert/strict';
import {readFileSync,statSync,readdirSync} from 'node:fs';
import path from 'node:path';
import {TOUR_STOPS,TOUR_COPY} from '../src/content/guided-tour.js';
const read=file=>readFileSync(file,'utf8');
const pkg=JSON.parse(read('package.json'));
assert.match(pkg.version,/^0\.(14\.0|13\.(8|9))$/); // v0.13.8 behavior remains a regression requirement

const landing=read('src/components/EntranceScreen.jsx');
assert.ok(landing.includes('<div className="editorial-hero-title" aria-hidden="true">NEXUS</div>'));
assert.ok(landing.includes('className="editorial-portrait"'));
assert.ok(landing.includes('className="editorial-bottom" id="landing-entry"'));
assert.ok(landing.includes("beginEntry('free')")&&landing.includes("beginEntry('guided')"));
assert.ok(!landing.includes('editorial-panels')&&!landing.includes('landing-about')&&!landing.includes('landing-disciplines'), 'Extra ABOUT/DISCIPLINES sections must be removed');
assert.ok(!landing.includes('LANDING_CONTENT'), 'Landing must not load obsolete page sections');
assert.ok(landing.includes('href="#landing-entry"'), 'Navigation should target actual landing entry');

const app=read('src/App.jsx');
assert.match(app,/const onEndTour=useCallback\(\(\)=>\{[\s\S]*?setTourIndex\(null\);[\s\S]*?setEntered\(false\);/);
assert.ok(app.includes('onExit={onEndTour}'));
assert.ok(app.includes('onStartTour'));
assert.ok(!app.includes('PROTOTYPE v0.13.7'));
assert.match(TOUR_COPY.en.finish.title,/Continue the conversation/);
assert.ok(TOUR_COPY.en.finish.tags.length>=3);
assert.match(TOUR_COPY.en.finish.body,/LinkedIn/);
assert.match(TOUR_COPY.en.finish.body,/CV/);
assert.match(TOUR_COPY.en.exit,/LANDING/);
assert.match(TOUR_COPY.en.finishLabel,/RETURN/);
assert.match(TOUR_COPY.es.exit,/INICIO/);
assert.match(TOUR_COPY.es.finishLabel,/VOLVER/);
assert.equal(TOUR_STOPS.length,5);

const guided=read('src/components/GuidedTour.jsx');
assert.ok(guided.includes('index>=TOUR_STOPS.length-1) onExit()'), 'Auto completion must exit to landing');
assert.ok(guided.includes('onClick={onExit}'), 'Skip should exit to landing');
const scene=read('src/components/Scene.jsx');
assert.ok(scene.includes("import PlayerTrail from '../three/PlayerTrail.jsx'"));
assert.ok(scene.includes('<PlayerTrail playerRef={player}'));
assert.ok(scene.includes('enabled={experienceStarted && !inspectionRoom && !profileOpen && !guideStop}'));
assert.ok(scene.includes('dpr={dpr}') && scene.includes('<AdaptiveResolution'));
assert.ok(scene.includes('if (!experienceStarted) {') && scene.includes('[experienceStarted]'));
const footsteps=read('src/three/PlayerTrail.jsx');
for (const token of ['COUNT = 18','useFrame','playerRef?.current','AdditiveBlending','spot.x','records.current','runningRef','pointLight']){
  assert.ok(footsteps.includes(token),`Missing walking glow token: ${token}`);
}

const glbNames=['nexus-analytics-platform-web.glb','nexus-analytics-holograms-web.glb','nexus-warm-web.glb'];
const desired={ 'nexus-analytics-platform-web.glb':1536,'nexus-analytics-holograms-web.glb':1536,'nexus-warm-web.glb':1280};
for(const name of glbNames){
  const buf=readFileSync(`public/models/${name}`);
  assert.equal(buf.toString('ascii',0,4),'glTF');
  assert.equal(buf.readUInt32LE(8),buf.length);
  const doc=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)).toString('utf8'));
  assert.equal(doc.extras.quality.textures,desired[name]);
  assert.ok(doc.accessors[doc.meshes[0].primitives[0].indices].count/3>100000);
  assert.ok(doc.materials?.length>=1);
  console.log(`PASS high quality ${name}: ${(buf.length/1048576).toFixed(2)} MiB, ${desired[name]}px textures`);
}
function filesUnder(dir){
  return readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
    const p=path.join(dir,e.name);
    return e.isDirectory()?filesUnder(p):[p];
  });
}
const publicMiB=filesUnder('public').reduce((v,p)=>v+statSync(p).size,0)/1048576;
assert.ok(publicMiB<100,`Deployment static asset budget exceeded: ${publicMiB.toFixed(2)} MiB`);
console.log(`PASS v0.13.8: single editorial cover, auto tour-to-home, moving player glow, three higher-detail GLBs, ${publicMiB.toFixed(2)} MiB static assets`);
