import type { CaseStudy, NicheId, SiteContentBundle } from '../types/studio';
import { motion } from 'motion/react';
export interface PageProps {
  projects: CaseStudy[]; content: SiteContentBundle;
  onOpenBrief: (niche?:NicheId)=>void;
  onOpenReel:()=>void; onSelectProject:(project:CaseStudy)=>void;
  search?:string; projectId?:string;
}
export function PageHeading({eyebrow,title,children}:{eyebrow:string;title:string;children?:React.ReactNode}) {
  return <header className="page-heading studio-container">
    <motion.p initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="studio-eyebrow">{eyebrow}</motion.p>
    <motion.h1 tabIndex={-1} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.4}}>{title}</motion.h1>
    {children && <div className="page-intro">{children}</div>}
  </header>;
}
