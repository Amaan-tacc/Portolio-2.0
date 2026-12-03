import {strict as assert} from 'node:assert';
import {readFileSync,existsSync} from 'node:fs';
import {CASE_STUDIES} from '../src/data/studioData';
import manifest from '../src/data/responsiveImages.json';
const base='http://127.0.0.1:8767';
const paths=['/','/work/','/studio/',...CASE_STUDIES.map(p=>`/work/${p.id}/`)];
for(const path of paths){const r=await fetch(base+path);assert.equal(r.status,200,path);const html=await r.text();assert(html.includes(`href="https://amaanity.com${path}"`),path+' canonical');assert(html.includes('<noscript>'),path+' crawlable fallback');assert(html.includes('<title>'),path+' title');}
const images=[...new Set(CASE_STUDIES.flatMap(p=>[p.heroImage,...p.galleryImages]))];
for(let i=0;i<images.length;i+=8)await Promise.all(images.slice(i,i+8).map(async url=>{const r=await fetch(base+url,{method:'HEAD'});assert.equal(r.status,200,url);assert(r.headers.get('content-type')?.startsWith('image/'),url+' content type');}));
for(const item of Object.values(manifest))for(const entry of item.srcSet.split(', ')){assert(existsSync('public'+entry.split(' ')[0]),'Missing responsive asset '+entry);}
const sitemap=readFileSync('dist/sitemap.xml','utf8');assert.equal((sitemap.match(/<loc>/g)||[]).length,40);assert(!sitemap.includes('/services/'));
assert(!readFileSync('dist/api/brief.php','utf8').includes('preview:true'),'Mock leaked into live API');
console.log(JSON.stringify({canonicalPages:paths.length,projectImages:images.length,responsiveAssets:'all present',sitemap:'passed',productionApi:'unchanged; no mock delivery',status:'passed'}));
