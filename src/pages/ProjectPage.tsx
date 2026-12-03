import { projectNavigation } from '../lib/projectNavigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WorkVisual } from '../components/WorkVisual';
import { categoryHref, projectHref } from '../lib/studioRouter';
import { PageHeading, type PageProps } from './shared';
export default function ProjectPage({projectId,projects,onOpenBrief,search=''}:PageProps) {
 const study=projects.find(p=>p.id===projectId);const [active,setActive]=useState(0);const start=useRef({x:0,y:0});const thumbs=useRef<HTMLDivElement>(null);
 useEffect(()=>setActive(0),[projectId]);
 useEffect(()=>{const rail=thumbs.current;const item=rail?.children[active] as HTMLElement|undefined;if(!rail||!item)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const horizontal=matchMedia('(max-width: 767px)').matches;rail.scrollTo({top:horizontal?0:item.offsetTop-rail.clientHeight/2+item.clientHeight/2,left:horizontal?item.offsetLeft-rail.clientWidth/2+item.clientWidth/2:0,behavior:reduced?'instant':'smooth'});},[active,projectId]);
 if(!study)return <><PageHeading eyebrow="Project not found" title="Let’s find the right work."><p>This project link is unavailable.</p></PageHeading><div className="studio-container pb-24"><a href="/work/" className="studio-button">Browse all projects</a></div></>;
 const image=study.galleryImages[active]||study.heroImage;const browse=projectNavigation(projects,study,search);const next=browse.next;
 const turn=(delta:number)=>setActive(i=>(i+delta+study.galleryImages.length)%study.galleryImages.length);
 return <article className="project-detail">
  <div className="studio-container project-breadcrumb"><a className="project-back" href={categoryHref(browse.category)} aria-label="Back to projects"><ArrowLeft size={17}/>Back to projects</a><nav className="project-switcher" aria-label="Browse projects"><span className="project-browse-count">{browse.category==='all'?'All work':study.nicheLabel} · {browse.index+1} / {browse.items.length}</span>{browse.previous&&<a className="project-switch-prev" href={projectHref(browse.previous.id,browse.category)} aria-label={`Previous project: ${browse.previous.title}`} title={browse.previous.title}><ArrowLeft size={16}/><span>Previous</span></a>}{next&&<a className="project-switch-next" href={projectHref(next.id,browse.category)} aria-label={`Next project: ${next.title}`} title={next.title}><span>Next project</span><ArrowRight size={16}/></a>}</nav></div>
  <PageHeading eyebrow={study.roleTag} title={study.title}><p>{study.summary}</p></PageHeading>
  <section className="studio-container project-stage" aria-label={`${study.title} gallery`}>
   <div className="project-gallery-layout"><div className="project-gallery-primary"><div className="project-main-image" tabIndex={0} aria-label="Project image, use left and right arrow keys to change view" onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1);}}} onTouchStart={e=>{start.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current.x;const dy=e.changedTouches[0].clientY-start.current.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)turn(dx<0?1:-1);}}>
    <AnimatePresence mode="wait" initial={false}><motion.div className="project-active-art" key={image} initial={{opacity:0,scale:.99}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:.22}}><WorkVisual priority src={image} alt={`${study.title}, view ${active+1}`} sizes="(min-width: 1440px) 1100px, 90vw"/></motion.div></AnimatePresence>
   </div>
   <div className="project-gallery-tools"><a href={image} target="_blank" rel="noreferrer" className="studio-text-link">Full size</a><span aria-live="polite">{active+1} / {study.galleryImages.length}</span><div><button aria-label="Previous image" onClick={()=>turn(-1)}>Previous</button><button aria-label="Next image" onClick={()=>turn(1)}>Next</button></div></div>
   </div>
   {study.galleryImages.length>1&&<div ref={thumbs} data-lenis-prevent className="project-thumbnails" aria-label="Choose a project view">{study.galleryImages.map((src,i)=><button key={src} aria-label={`Show view ${i+1}`} aria-pressed={active===i} onClick={()=>setActive(i)}><WorkVisual src={src} alt={`${study.title} thumbnail ${i+1}`} sizes="(min-width: 768px) 140px, 110px" thumbnail/></button>)}</div>}
   </div>
  </section>
  <section className="studio-container project-story"><div><p className="studio-eyebrow">The brief</p><h2>{study.challenge}</h2></div><div><p className="studio-eyebrow">Our approach</p><p>{study.solution}</p><p className="project-context">{study.outcomeContext}</p><ul>{study.deliverables.map(d=><li key={d}>{d}</li>)}</ul><button className="studio-button" onClick={()=>onOpenBrief(study.niche)}>Start a project</button></div></section>
  <section className="studio-container project-next">{next?<div><p className="studio-eyebrow">Next {browse.category==='all'?'project':`in ${study.nicheLabel}`}</p><a href={projectHref(next.id,browse.category)}><h2>{next.title}</h2><span>{next.roleTag}</span></a></div>:<p>You’ve seen the project in this category.</p>}<a href={categoryHref(browse.category)} className="studio-text-link">Back to {browse.category==='all'?'all work':study.nicheLabel}</a></section>
 </article>;
}
