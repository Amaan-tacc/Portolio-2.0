import { strict as assert } from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { CASE_STUDIES, REEL_GALLERY } from '../src/data/studioData';
import records from '../src/data/teamProjects.json';
import presentations from '../src/data/workPresentations.json';
import responsive from '../src/data/responsiveImages.json';

const ids = CASE_STUDIES.map(p => p.id);
assert.equal(new Set(ids).size, ids.length, 'Duplicate project IDs');
assert.equal(CASE_STUDIES.length, 37, 'Expected the full curated collection');
const expected = [1,3,6,7,8,9,11,13,14,17,19,20,21,24,30,31,32,33,34,35,39,43,44,45,46,48,49,50,54,55,56,57,60,61,65,66].map(n=>'P'+String(n).padStart(2,'0'));
const represented = records.flatMap(p => p.reviewProjectIds);
assert.deepEqual([...represented].sort(), expected.sort(), 'Recommended project coverage');
assert(CASE_STUDIES.find(p=>p.id==='de-fontein-print')!.galleryImages.includes('/assets/team/f1703.webp'), 'Reading aids missing');
for (const p of CASE_STUDIES) {
  assert(p.galleryImages.length > 0 && p.galleryImages.length <= 12, p.id+' gallery bounds');
  assert.equal(new Set(p.galleryImages).size,p.galleryImages.length,p.id+' repeated gallery URLs');
  const hashes = p.galleryImages.map(url=> {
    assert(existsSync('public'+url),p.id+' missing '+url);
    return createHash('sha256').update(readFileSync('public'+url)).digest('hex');
  });
  assert.equal(new Set(hashes).size,hashes.length,p.id+' duplicate artwork exports');
  assert(existsSync('public'+p.heroImage),p.id+' missing hero');
  assert(!JSON.stringify(p).toLowerCase().includes('cheezious'),'Excluded work');
}
for (const item of REEL_GALLERY) assert(ids.includes(item.caseStudyId),'Reel opens wrong/missing project '+item.title);
for (const path of Object.keys(presentations)) {
  assert(existsSync('public'+path),'Presentation source missing '+path);
  assert(path in responsive,'Responsive image missing '+path);
}
const far=CASE_STUDIES.find(p=>p.id==='far-organics-packaging')!;
assert(!far.galleryImages.some(url=>url.includes('ennoshi')),'Mixed-brand FAR gallery');
console.log(JSON.stringify({projects:CASE_STUDIES.length,recommendedGroups:represented.length+1,galleryViews:CASE_STUDIES.reduce((n,p)=>n+p.galleryImages.length,0),reelItems:REEL_GALLERY.length,coverage:'passed',assets:'passed',duplicates:'passed'}));
