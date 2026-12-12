import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { isNearCareerSheet, CAREER_SHEET_POSITION, LINKEDIN_URL, RESUME_PDF } from '../src/content/profile.js';
import { COPY } from '../src/content/experience-copy.js';
const read=file=>fs.readFileSync(file,'utf8');
const pdf=path.join(process.cwd(),'public',RESUME_PDF);
const buffer=fs.readFileSync(pdf);
assert.equal(buffer.toString('ascii',0,4),'%PDF');
assert(buffer.length>10000,'PDF should contain a real resume');
assert(LINKEDIN_URL.endsWith('/hassen-ortiz/'));
assert.equal(isNearCareerSheet(0,5.00),true);
assert.equal(isNearCareerSheet(-3.5,5.00),false);
assert.equal(isNearCareerSheet(2.83,5.00,false),false);
assert.equal(isNearCareerSheet(2.83,5.00,true),true);
assert(CAREER_SHEET_POSITION[1]>1);
for(const language of ['en','es']){
  for(const key of ['profileNear','profileAction','profileTitle','profileDownload','profileLinkedIn','profileClose'])
    assert(COPY[language][key],`${language} missing ${key}`);
}
const app=read('src/App.jsx'),scene=read('src/components/Scene.jsx'),complex=read('src/three/Complex.jsx');
assert(app.includes('<ProfileDialog')&&app.includes('profileNearby')&&app.includes("k==='e'&&roomId===null"));
assert(scene.includes('isNearCareerSheet')&&scene.includes('|| profileOpen'));
assert(complex.includes('<HubCareerSheet'));
console.log('NEXUS career sheet: PDF, LinkedIn, hub proximity, E interaction and localization OK');
