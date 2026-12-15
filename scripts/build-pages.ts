import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { CASE_STUDIES } from '../src/data/studioData';
import { SERVICE_PAGES } from '../src/data/servicePages';
import { ARTICLES } from '../src/data/articles';

const shell=readFileSync('dist/index.html','utf8');
const escape=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const routes=[
 {path:'/',title:'Branding, Illustration, Packaging & Books — Amaanity Studio',description:'Amaanity creates brand identities, illustration, packaging and book design, plus 3D and game art. Led in Lahore, working with clients worldwide.'},
 {path:'/work/',title:'Branding, Illustration & Design Portfolio — Amaanity Studio',description:'Explore Amaanity projects in brand identity, illustration, packaging, books, 3D and game art, with clear briefs and finished work.'},
 {path:'/studio/',title:'About Amaanity Studio — Creative Team & Contact',description:'Meet Muhammad Amaan and the specialist team behind Amaanity. Discuss a branding, illustration, packaging, book, 3D or game art project from anywhere.'},
 {path:'/about/',title:'About Amaanity — Design Studio in Pakistan',description:'Amaanity is a design studio in Lahore, Pakistan, led by Muhammad Amaan and working with clients internationally.'},
 {path:'/contact/',title:'Contact Amaanity — Start a Design Project',description:'Contact Amaanity about branding, illustration, packaging, book design, 3D or game art. Email the studio or start a project brief.'},
 {path:'/journal/',title:'Design Journal — Amaanity Studio',description:'Practical notes from Amaanity on brand identity, illustration, packaging, books and game art.'},
 {path:'/terms/',title:'Website Terms & Privacy — Amaanity Studio',description:'Website terms, inquiry privacy and contact information for Amaanity, a design studio based in Pakistan.'},
 ...ARTICLES.map(article=>({path:`/journal/${article.slug}/`,title:`${article.title} — Amaanity Studio`,description:article.description,image:article.image})),
 ...SERVICE_PAGES.map(page=>({path:`/services/${page.slug}/`,title:page.metaTitle,description:page.description,image:CASE_STUDIES.find(project=>project.id===page.proofIds[0])?.heroImage||'/assets/refined/westvue-wide-v2.webp'})),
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
 const article=ARTICLES.find(a=>route.path===`/journal/${a.slug}/`);
 if(article){const schema={'@context':'https://schema.org','@type':'BlogPosting',headline:article.title,description:article.description,datePublished:article.date,dateModified:article.date,image:'https://amaanity.com'+article.image,author:{'@type':'Organization',name:'Amaanity Studio'},publisher:{'@type':'Organization',name:'Amaanity Studio'},mainEntityOfPage:canonical};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);}
 const links=route.path==='/journal/'?ARTICLES.map(a=>`<li><a href="/journal/${a.slug}/">${escape(a.title)}</a></li>`).join(''):route.path==='/work/'?CASE_STUDIES.map(p=>`<li><a href="/work/${p.id}/">${escape(p.title)}</a></li>`).join(''):'';
 html=html.replace('<div id="root"></div>',()=>`<div id="root"></div><noscript><main><h1>${escape(route.title)}</h1><p>${escape(route.description)}</p><nav><a href="/">Home</a> · <a href="/work/">Work</a> · <a href="/work/#capabilities">Services</a> · <a href="/about/">About</a> · <a href="/contact/">Contact</a> · <a href="/journal/">Journal</a> · <a href="/terms/">Terms &amp; privacy</a></nav>${links?`<ul>${links}</ul>`:''}${article?`<article><p>${escape(article.intro)}</p>${article.sections.map(section=>`<section><h2>${escape(section.heading)}</h2><p>${escape(section.body)}</p></section>`).join('')}<p>${escape(article.takeaway)}</p></article>`:''}<p>Contact <a href="mailto:amaan@amaanity.com">amaan@amaanity.com</a>.</p></main></noscript>`);
 const folder='dist'+(route.path==='/'?'':route.path.slice(0,-1));mkdirSync(folder,{recursive:true});writeFileSync(folder+'/index.html',html);
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(r=>`<url><loc>https://amaanity.com${r.path}</loc><lastmod>2026-12-16</lastmod></url>`).join('')+'</urlset>');
console.log(`Prepared ${routes.length} static entry pages with individual metadata. Local preview only; no deployment.`);

for(const [alias,target] of Object.entries({'services':'/work/#capabilities'})){mkdirSync('dist/'+alias,{recursive:true});writeFileSync('dist/'+alias+'/index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="https://amaanity.com${target.split('#')[0]}"><title>Opening Amaanity</title></head><body><a href="${target}">Continue to Amaanity</a></body></html>`);}
