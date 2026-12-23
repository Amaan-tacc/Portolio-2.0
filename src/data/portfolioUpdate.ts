import teamRecords from './teamProjects.json';
import type { CaseStudy, ReelVisualItem } from '../types/studio';

export const TEAM_CASE_STUDIES: CaseStudy[] = teamRecords.map(({ reviewProjectIds: _source, ...project }) => project as CaseStudy);

const gallery = '/assets/amaanity/gallery/';
const additions: CaseStudy[] = [
  { id: 'bluoom-identity', title: 'Bluoom', niche: 'brand-identity', nicheLabel: 'Brand Identity', roleTag: 'Identity & applications', summary: 'A bold identity carried through signs, stationery and apparel.', client: 'Bluoom', challenge: 'Keep the mark recognizable across different physical applications.', solution: 'We carried the identity through a reception sign, business cards and headwear.', outcomeMetric: 'Identity applications', outcomeContext: 'Signage, stationery and product scenes are concept mockups.', deliverables: ['Signage applications', 'Business cards', 'Headwear'], heroImage: gallery+'bluoom-01__bluoom-reception-sign.webp', galleryImages: [gallery+'bluoom-01__bluoom-reception-sign.webp',gallery+'bluoom-01__02.webp',gallery+'bluoom-01__03.webp'] },
  { id: 'copacetic-identity', title: 'Copacetic Connections', niche: 'brand-identity', nicheLabel: 'Brand Identity', roleTag: 'Identity & applications', summary: 'A friendly identity across glass, stationery and merchandise.', client: 'Copacetic Connections', challenge: 'Make the identity feel welcoming across physical and everyday surfaces.', solution: 'We applied the mark to glass signage, a coordinated stationery set and tote bags.', outcomeMetric: 'Identity applications', outcomeContext: 'Signage, stationery and product scenes are concept mockups.', deliverables: ['Glass signage', 'Stationery', 'Tote bags'], heroImage: gallery+'social-01__copacetic-glass-sign.webp', galleryImages: [gallery+'social-01__copacetic-glass-sign.webp',gallery+'social-01__copacetic-mockup.webp',gallery+'social-01__05.webp'] },
  { id: 'cafe-menu-design', title: 'At the table', niche: 'print-packaging', nicheLabel: 'Print & Packaging', roleTag: 'Café menu design', summary: 'Clear categories and an easy reading rhythm for a café menu.', client: 'Hospitality design', challenge: 'Help customers scan a varied drinks menu without losing the café’s character.', solution: 'We organized the choices through consistent type, spacing and category hierarchy.', outcomeMetric: 'Coordinated menu layouts', outcomeContext: 'Menu designs shown in concept mockups.', deliverables: ['Menu layout', 'Typography', 'Print design'], heroImage: '/assets/refined/cafe-menus-wide-v2.webp', galleryImages: ['/assets/refined/cafe-menus-wide-v2.webp',gallery+'menu-01__cafe-menu-table.webp',gallery+'menu-01__cafe-menu-detail.webp'] },
  { id: 'technical-guides', title: 'Technical, made readable', niche: 'print-packaging', nicheLabel: 'Information Design', roleTag: 'Technical document design', summary: 'NGINX and Azure concepts organized for clear reading.', client: 'Technical communication', challenge: 'Give technical information a clear hierarchy across diagrams and supporting text.', solution: 'We built structured pages that connect headings, diagrams and explanations.', outcomeMetric: 'Technical guide layouts', outcomeContext: 'Document design; product names identify the subject matter.', deliverables: ['Document layout', 'Diagram hierarchy', 'Information design'], heroImage: gallery+'technical-01__technical-overview.webp', galleryImages: [gallery+'technical-01__technical-overview.webp',gallery+'technical-01__technical-guide.webp',gallery+'technical-01__technical-desk.webp'] },
].map((p, i) => ({ ...p, indexNumber: String(i+40), sortOrder: 60+i, accentHex:'#F8B033', specs:[p.roleTag, 'Selected work'] } as CaseStudy));

/** Retired from the site at the owner's request. Their old addresses redirect to /work/ in .htaccess. */
const REMOVED = new Set(['team-trancio-siciliano','team-branding-in-motion','technical-guides','team-porcelain-study','team-product-in-focus','team-made-for-the-road','team-saber-pixel','team-solitaire-ui','team-learning-through-character','team-monster-of-land']);
export const isRemovedProject = (id: string) => REMOVED.has(id);

/** Work shown on the home page, independent of the portfolio order. */
export const HOME_PROJECTS = ['westvue-identity','ennoshi-bluoom-print','creating-talents','de-fontein-print'];

/** Order of "All work". Each category keeps the same relative order. */
const PROJECT_ORDER = ['westvue-identity','creating-talents','team-the-clean-genius','team-fear-of-failure','de-fontein-print','team-zia-chicken','team-helmet-concept','ennoshi-bluoom-print','team-thunder-birds','team-glacier-canyon','team-meras-e-zil','bluoom-identity','game-art-pipeline','copacetic-identity','team-mascotboy','quickgrade-product','cafe-menu-design','team-cat-clinic-at-cherry-hill','team-corner-supermarket','team-bolter-auto-service','far-organics-packaging','team-dragon-village','team-urban-neighbourhood','team-boulder','team-illustration-lettering','team-fashion-districts','team-onetrip'];

export function buildPortfolio(base: CaseStudy[]): CaseStudy[] {
  const saltanat = TEAM_CASE_STUDIES.find(p => p.id === 'team-saltanat-of-dust')!;
  const existing = base.map(p => {
    if (p.id === 'game-art-pipeline') return { ...saltanat, id:p.id, sortOrder:4, indexNumber:'04' };
    if (p.id === 'de-fontein-print') return { ...p, roleTag:'Educational print & illustration', galleryImages:[p.galleryImages[0], '/assets/team/f1703.webp','/assets/team/f1705.webp','/assets/team/f1704.webp', ...p.galleryImages.slice(1)], deliverables:[...p.deliverables,'Reading guides & bookmarks'], summary:'Maths posters and reading aids that children can follow from across the classroom, made for a returning client.' };
    if (p.id === 'far-organics-packaging') return { ...p, galleryImages:p.galleryImages.filter(url => !url.includes('ennoshi')), sortOrder:6 };
    if (p.id === 'ennoshi-bluoom-print') return { ...p, title:'EnnoShi', client:'EnnoShi', roleTag:'Identity & retail applications', summary:'One calm, recognisable look carried across retail cartons, showroom signs and stationery.', challenge:'Carry one identity across retail and showroom applications.', solution:'We applied the identity to retail cartons, signage and stationery.', outcomeMetric:'Coordinated identity applications', outcomeContext:'Carton, signage and stationery scenes are concept mockups.', deliverables:['Retail carton presentation','Showroom signage','Stationery'], galleryImages:[gallery+'enno-01__ennoshi-retail-cartons.webp',gallery+'enno-01__ennoshi-showroom-sign.webp',gallery+'enno-01__05.webp'] };
    return p;
  });
  const clean = TEAM_CASE_STUDIES.find(p => p.id === 'team-the-clean-genius')!;
  const merged = [...existing, ...TEAM_CASE_STUDIES.filter(p => p.id !== saltanat.id).map(p => p.id === clean.id ? {...p,sortOrder:5}:p), ...additions];
  const rank = (p: CaseStudy) => { const i = PROJECT_ORDER.indexOf(p.id); return i < 0 ? 100 + (p.sortOrder ?? 99) : i + 1; };
  return merged.filter(p => !isRemovedProject(p.id)).map(p => ({...p,sortOrder:rank(p)})).sort((a,b) => a.sortOrder-b.sortOrder).map((p,i) => ({...p,indexNumber:String(i+1).padStart(2,'0')}));
}

export function updateReel(items: ReelVisualItem[]): ReelVisualItem[] {
  const fixed = items.map(item => {
    if (item.caseStudyId === 'quickgrade-product') return {...item,title:'EnnoShi Cartons',nicheLabel:'Packaging',image:gallery+'enno-01__ennoshi-retail-cartons.webp',caseStudyId:'ennoshi-bluoom-print'};
    if (item.id === 'reel-1') return {...item,caseStudyId:'bluoom-identity'};
    if (item.id === 'reel-6') return {...item,caseStudyId:'copacetic-identity'};
    if (item.id === 'reel-7') return {...item,caseStudyId:'cafe-menu-design'};
    if (item.id === 'reel-4' || item.image.endsWith('/game-art.jpg')) return {...item,title:'Saltanat of Dust',image:'/assets/team/f0659.webp',caseStudyId:'game-art-pipeline'};
    return item;
  });
  const picks = ['team-fashion-districts','team-the-clean-genius','team-helmet-concept','team-thunder-birds','team-illustration-lettering'];
  const extra = picks.map(id => TEAM_CASE_STUDIES.find(p => p.id===id)!).filter(Boolean).map(p => ({id:'reel-'+p.id,title:p.title,nicheLabel:p.nicheLabel,image:p.heroImage,caseStudyId:p.id}));
  return [...fixed,...extra.filter(p => !fixed.some(item => item.id===p.id))].slice(0,20);
}
