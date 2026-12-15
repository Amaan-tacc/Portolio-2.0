import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { CASE_STUDIES } from '../src/data/studioData';

const shell=readFileSync('dist/index.html','utf8');
const escape=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const routes=[
 {path:'/',title:'Branding, Illustration, Packaging & Books — Amaanity Studio',description:'Amaanity creates brand identities, illustration, packaging and book design, plus 3D and game art. Led in Lahore, working with clients worldwide.'},
 {path:'/work/',title:'Branding, Illustration & Design Portfolio — Amaanity Studio',description:'Explore Amaanity projects in brand identity, illustration, packaging, books, 3D and game art, with clear briefs and finished work.'},
 {path:'/studio/',title:'About Amaanity Studio — Creative Team & Contact',description:'Meet Muhammad Amaan and the specialist team behind Amaanity. Discuss a branding, illustration, packaging, book, 3D or game art project from anywhere.'},
 ...CASE_STUDIES.map(p=>({path:`/work/${p.id}/`,title:`${p.title} — Amaanity Studio`,description:p.summary,image:p.heroImage})),
];
for (const route of routes) {
 const canonical='https://amaanity.com'+route.path;
 let html=shell.replace(/<title>.*?<\/title>/,()=>`<title>${escape(route.title)}</title>`)
 .replace(/(<meta name="description" content=")[^"]*/,(_match,prefix)=>`${prefix}${escape(route.description)}`)
 .replace(/(<meta property="og:title" content=")[^"]*/,(_match,prefix)=>`${prefix}${escape(route.title)}`)
 .replace(/(<meta property="og:description" content=")[^"]*/,(_match,prefix)=>`${prefix}${escape(route.description)}`)
 .replace(/(<link rel="canonical" href=")[^"]*/,(_match,prefix)=>`${prefix}${canonical}`)
 .replace(/(<meta property="og:url" content=")[^"]*/,(_match,prefix)=>`${prefix}${canonical}`);
 if('image' in route) html=html.replace(/(<meta property="og:image" content=")[^"]*/,(_match,prefix)=>`${prefix}https://amaanity.com${route.image}`);
 if(route.path!=='/')html=html.replace(/\s*<link rel="preload" as="image"[^>]*>/,'');
 const links=route.path==='/work/'?CASE_STUDIES.map(p=>`<li><a href="/work/${p.id}/">${escape(p.title)}</a></li>`).join(''):'';
 html=html.replace('<div id="root"></div>',()=>`<div id="root"></div><noscript><main><h1>${escape(route.title)}</h1><p>${escape(route.description)}</p><nav><a href="/">Home</a> · <a href="/work/">Work</a> · <a href="/work/#capabilities">Services</a> · <a href="/studio/">Studio &amp; contact</a></nav>${links?`<ul>${links}</ul>`:''}<p>Contact <a href="mailto:amaan@amaanity.com">amaan@amaanity.com</a>.</p></main></noscript>`);
 const folder='dist'+(route.path==='/'?'':route.path.slice(0,-1));mkdirSync(folder,{recursive:true});writeFileSync(folder+'/index.html',html);
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(r=>`<url><loc>https://amaanity.com${r.path}</loc></url>`).join('')+'</urlset>');
console.log(`Prepared ${routes.length} static entry pages with individual metadata. Local preview only; no deployment.`);

for(const [alias,target] of Object.entries({'services':'/work/#capabilities','about':'/studio/','contact':'/studio/#contact'})){mkdirSync('dist/'+alias,{recursive:true});writeFileSync('dist/'+alias+'/index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="https://amaanity.com${target.split('#')[0]}"><title>Opening Amaanity</title></head><body><a href="${target}">Continue to Amaanity</a></body></html>`);}
