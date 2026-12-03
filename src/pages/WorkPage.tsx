import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, X, Palette, BookOpen, Package, Gamepad2, PenTool, PanelsTopLeft, Grid2X2 } from 'lucide-react';
import { ServicesSection } from '../components/ExpertiseAndProcess';
import { NICHE_TABS } from '../data/studioData';
import { WorkVisual } from '../components/WorkVisual';
import { categoryHref, navigateTo, projectHref } from '../lib/studioRouter';
import { PageHeading, type PageProps } from './shared';
const icons = {'all':Grid2X2,'brand-identity':Palette,'ui-ux':PanelsTopLeft,'books-educational':BookOpen,'print-packaging':Package,'game-assets':Gamepad2,illustration:PenTool};
const labels:Record<string,string> = {'all':'All work','brand-identity':'Branding','ui-ux':'UI/UX','books-educational':'Books','print-packaging':'Print & packaging','game-assets':'Game art & 3D',illustration:'Illustration'};
export default function WorkPage({projects,content,onOpenBrief,search=''}:PageProps) {
 const params=new URLSearchParams(search);const requested=params.get('category')||'all';
 const category=NICHE_TABS.some(t=>t.id===requested) ? requested:'all';
 const query=params.get('q')||'';
 const restoredLimit=()=>{try{return Math.min(projects.length,Math.max(12,Number(sessionStorage.getItem('work-visible:'+category+':'+query))||12));}catch{return 12;}};
 const [input,setInput]=useState(query);const [limit,setLimit]=useState(restoredLimit);
 useEffect(()=>setInput(query),[query]); useEffect(()=>setLimit(restoredLimit()),[category,query]);
 const results=useMemo(()=>projects.filter(p=>(category==='all'||p.niche===category)&&`${p.title} ${p.summary} ${p.roleTag} ${p.nicheLabel}`.toLowerCase().includes(query.toLowerCase())),[projects,category,query]);
 const updateSearch=(value:string)=>{const next=new URLSearchParams();if(category!=='all')next.set('category',category);if(value.trim())next.set('q',value.trim());navigateTo('/work/'+(next.size?'?'+next:''),true);};
 return <>
  <header className="work-hero-v2 studio-container"><div><p className="studio-eyebrow">Amaanity / Work & services</p><h1 tabIndex={-1}>Selected<br/><em>work.</em></h1></div><div className="work-hero-note"><p>Design for brands, books, games and more.</p><a href="#capabilities" className="studio-text-link">Our services</a></div></header>
  <div className="work-browser">
  <section className="work-category-band" aria-label="Find projects by category">
   <div className="studio-container">
    <div className="category-label"><span>Explore by service</span><span>{projects.length} selected projects</span></div>
    <nav className="work-categories" aria-label="Project categories">{NICHE_TABS.map(t=>{const Icon=icons[t.id];const count=t.id==='all'?projects.length:projects.filter(p=>p.niche===t.id).length;return <a key={t.id} href={categoryHref(t.id)} aria-current={category===t.id?'page':undefined}><Icon aria-hidden="true"/><span>{labels[t.id]}</span><small>{count}</small></a>;})}</nav>
   </div>
  </section>
  <section className="studio-container work-collection" aria-label="Project collection">
   <div className="work-tools"><p role="status">{results.length} {results.length===1?'project':'projects'}{category!=='all'?` · ${labels[category]}`:''}</p>
    <form role="search" onSubmit={e=>{e.preventDefault();updateSearch(input);}}><Search aria-hidden="true" size={18}/><input type="search" aria-label="Search projects" placeholder="Search the work" value={input} onChange={e=>{setInput(e.target.value);if(!e.target.value)updateSearch('');}}/><button type="submit">Search</button></form>
   </div>
   {results.length>0?<div className="work-editorial-grid">{results.slice(0,limit).map((p,i)=><motion.article key={p.id} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'100px'}} transition={{duration:.4,delay:Math.min(i%2*.06,.06)}}>
    <a className="work-project-link" href={projectHref(p.id,category)} aria-label={`View ${p.title}`}><div data-niche={p.niche} className="work-project-image edge-art"><WorkVisual src={p.heroImage} alt={`${p.title} — ${p.roleTag}`} sizes="(min-width: 900px) 46vw, 94vw"/></div><div className="work-project-caption"><h2>{p.title}</h2><p>{p.roleTag}</p><span>View project</span></div></a>
   </motion.article>)}</div>:<div className="empty-work"><h2>No projects match that search.</h2><p>Try another phrase or explore the full collection.</p><button className="studio-button" onClick={()=>{setInput('');navigateTo('/work/');}}><X size={16}/>Clear filters</button></div>}
   {limit<results.length&&<div className="work-load-more"><button className="studio-button" onClick={()=>setLimit(n=>{const next=n+12;try{sessionStorage.setItem('work-visible:'+category+':'+query,String(next));}catch{}return next;})}>Show more projects</button><span>{Math.min(limit,results.length)} of {results.length}</span></div>}
  </section>
  </div>
  <section id="capabilities" className="work-capabilities"><ServicesSection onScopeService={onOpenBrief} services={content.services} copy={{...content.copy,specialtiesHeading:'Where we can help.',specialtiesSubtitle:'From a single asset to a full project.'}}/><div className="studio-container pb-16"><p>Something else? <button className="studio-text-link" onClick={()=>onOpenBrief()}>Tell us about it</button></p></div></section>
 </>;
}
