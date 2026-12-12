import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {LANDING_CONTENT,COPY} from '../src/content/experience-copy.js';
import {CAREER_SHEET_MODEL_URL,LINKEDIN_URL,RESUME_PDF} from '../src/content/profile.js';
const read = file => readFileSync(file,'utf8');
assert.match(JSON.parse(read('package.json')).version,/^0\.13\.(5|6|7|8|9)$/);

// The source text is bilingual and consistently evidence-based.
for (const lang of ['en','es']) {
  const landing = LANDING_CONTENT[lang];
  assert.ok(landing.aboutLead.length >= 40);
  assert.equal(landing.aboutPoints.length,3);
  assert.equal(landing.disciplines.length,3);
  assert.ok(landing.disciplines.every(d => d.body.length > 60));
  for (const key of ['soundOn','soundOff','landingEnter','profileLinkedIn'])
    assert.ok(COPY[lang][key]?.length>2,`${lang}: ${key} missing`);
}

// The career asset remains a valid, lightweight GLB rather than a missing
// placeholder, with the published resume and external LinkedIn link.
const glb='public'+CAREER_SHEET_MODEL_URL;
const raw=readFileSync(glb);
assert.equal(raw.toString('ascii',0,4),'glTF');
assert.equal(raw.readUInt32LE(8),raw.length);
const doc=JSON.parse(raw.subarray(20,20+raw.readUInt32LE(12)).toString('utf8'));
assert.ok(doc.meshes?.length>0);
assert.ok(doc.materials?.length>0);
assert.ok(raw.length<9*1024*1024,`Career model exceeds 9 MiB target: ${raw.length}`);
assert.ok(LINKEDIN_URL.startsWith('https://www.linkedin.com/in/'));
assert.equal(readFileSync('public'+RESUME_PDF).toString('ascii',0,4),'%PDF');

// Audios are small independent MP3s and cannot autoplay without opt-in.
const hook=read('src/hooks/useRoomAmbience.js');
assert.ok(hook.includes('useState(false)'));
assert.ok(hook.includes('const toggle = useCallback'));
assert.ok(hook.includes("track.preload = 'none'"));
assert.ok(hook.includes('reading ? 0.045'));
for (const name of ['hub','systems','data','projects']) {
  const bytes=statSync(`public/audio/${name}-ambient.mp3`).size;
  assert.ok(bytes>10000 && bytes<200000,`${name} audio must be small: ${bytes}`);
}

// Shared joystick ref prevents React state commits for every touch move.
const joystick=read('src/components/TouchJoystick.jsx');
assert.ok(joystick.includes('movementRef.current.x = dx'));
assert.ok(joystick.includes('translate3d('));
assert.ok(joystick.includes('onLostPointerCapture={reset}'));
const app=read('src/App.jsx');
const scene=read('src/components/Scene.jsx');
assert.ok(app.includes('touchDirectionRef={touchDirectionRef}'));
assert.ok(scene.includes('touchDirectionRef.current?.x'));
assert.ok(scene.includes('mobile ? [0.85, 1.35]') || scene.includes('mobile ? [0.8, 1.2]'));
assert.ok(app.includes('toggleSound'));
assert.ok(read('src/three/HubCareerSheet.jsx').includes('child.raycast = () => {}'));

// Packaging must include actual source deployment helpers and CI.
for (const name of ['PUBLICAR_EN_GITHUB.cmd','PUBLICAR_EN_GITHUB.ps1','.github/workflows/ci.yml','vercel.json','docs/RELEASE_v0.13.5_AND_DEPLOYMENT.md'])
  assert.ok(statSync(name).size>20,`Missing publication artifact ${name}`);
const vercel=JSON.parse(read('vercel.json'));
assert.equal(vercel.framework,'vite');
assert.equal(vercel.outputDirectory,'dist');
console.log('PASS v0.13.5: bilingual editorial copy, optimized CV, opt-in audio, mobile joystick, mobile DPR and deployment prep');
