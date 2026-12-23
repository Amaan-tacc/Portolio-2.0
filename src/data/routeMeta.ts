import type { CaseStudy, NicheId } from '../types/studio';
import { ARTICLES } from './articles';
import { SERVICE_PAGES } from './servicePages';

/** One source for page titles and descriptions, used by the app and the static page builder. */
export interface PageMeta { title: string; description: string; image?: string }
export const DEFAULT_SHARE_IMAGE = '/assets/refined/westvue-wide-v2.webp';

export const STATIC_META: Record<string, PageMeta> = {
  '/': { title: 'Brand Identity, Packaging & Print Design | Amaanity', description: 'Amaanity designs brand identities, packaging and print for businesses worldwide. Work online directly with Muhammad Amaan, from first idea to final files.' },
  '/work': { title: 'Branding, Packaging & Print Portfolio | Amaanity', description: 'See 27 Amaanity projects in brand identity, packaging, print, book design, illustration and 3D, with the brief and approach behind each one.' },
  '/studio': { title: 'About Muhammad Amaan & the Studio | Amaanity', description: 'Meet Muhammad Amaan, who leads every Amaanity project. An online design studio for branding, packaging and print, working worldwide since 2021.' },
  '/contact': { title: 'Start a Branding or Print Project | Amaanity', description: 'Send Amaanity a short project brief, an email or a WhatsApp message. Share what you are making, your timeline and your budget if you have one.' },
  '/journal': { title: 'Branding, Packaging & Print Advice | Amaanity', description: 'Practical advice from Amaanity on brand identity, packaging, print, book design and illustration, written for the people commissioning the work.' },
  '/terms': { title: 'Website Terms | Amaanity', description: 'The terms for using the Amaanity website, its portfolio images and its project enquiry form.' },
  '/privacy': { title: 'Privacy Policy | Amaanity', description: 'What the Amaanity website records, how visitor statistics stay anonymous and how your project enquiry details are used.' },
};

const NICHE_SUFFIX: Record<NicheId, string> = {
  'brand-identity': 'Brand Identity Design',
  'print-packaging': 'Print & Packaging Design',
  'books-educational': 'Book Design',
  illustration: 'Illustration',
  'game-assets': '3D & Game Art',
  'ui-ux': 'Product Design',
};

export function projectMeta(project: CaseStudy): PageMeta {
  const suffix = NICHE_SUFFIX[project.niche];
  const label = project.title.toLowerCase().includes(suffix.toLowerCase()) ? project.title : `${project.title}: ${suffix}`;
  const full = `${project.summary} ${project.solution}`;
  const description = full.length <= 158 ? full : `${full.slice(0, 157).replace(/\s+\S*$/, '').replace(/[,;:]$/, '')}…`;
  return { title: `${label} | Amaanity`, description, image: project.heroImage };
}

/** `pathname` has no trailing slash, except for the homepage. */
export function pageMeta(pathname: string, projects: CaseStudy[]): PageMeta | null {
  if (STATIC_META[pathname]) return STATIC_META[pathname];
  const service = SERVICE_PAGES.find(page => pathname === `/services/${page.slug}`);
  if (service) return { title: service.metaTitle, description: service.description, image: projects.find(project => project.id === service.proofIds[0])?.heroImage };
  const article = ARTICLES.find(item => pathname === `/journal/${item.slug}`);
  if (article) return { title: article.metaTitle ?? `${article.title} | Amaanity`, description: article.description, image: article.image };
  const project = projects.find(item => pathname === `/work/${item.id}`);
  return project ? projectMeta(project) : null;
}
