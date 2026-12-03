import type { CaseStudy } from '../types/studio';
import { NICHE_TABS } from '../data/studioData';

export function projectNavigation(projects:CaseStudy[],current:CaseStudy,search:string) {
 const requested=new URLSearchParams(search).get('category')||'all';
 const category=NICHE_TABS.some(tab=>tab.id===requested)&&(requested==='all'||requested===current.niche)?requested:'all';
 const items=category==='all'?projects:projects.filter(project=>project.niche===category);
 const index=items.findIndex(project=>project.id===current.id);
 return {category,items,index,previous:items.length>1?items[(index-1+items.length)%items.length]:null,next:items.length>1?items[(index+1)%items.length]:null};
}
