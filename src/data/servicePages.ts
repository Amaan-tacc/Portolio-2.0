import type { NicheId } from '../types/studio';

export interface ServicePageInfo {
  slug: string;
  niche: NicheId;
  title: string;
  metaTitle: string;
  description: string;
  lead: string;
  detail: string;
  proofIds: string[];
  question: string;
  answer: string;
}

export const SERVICE_PAGES: ServicePageInfo[] = [
  {
    slug: 'brand-identity', niche: 'brand-identity', title: 'Brand identity',
    metaTitle: 'Brand Identity Design Studio — Amaanity',
    description: 'Logo systems, visual guidelines and rollout design by Amaanity. Explore real brand identity projects and discuss your brief with the studio.',
    lead: 'An identity has to work beyond the first logo presentation.',
    detail: 'For WestVue, the brief extended from a primary mark to signage, stationery and digital applications. For The Clean Genius, a scientist mascot carried the identity onto a service vehicle. We build the rules and files that help a visual idea stay coherent across those uses.',
    proofIds: ['westvue-identity', 'team-the-clean-genius', 'team-zia-chicken'],
    question: 'What can a brand identity project include?',
    answer: 'Scope can include a mark and variants, typography and colour rules, application examples, guidelines and editable source files. We define the required formats at the start of the brief.',
  },
  {
    slug: 'illustration', niche: 'illustration', title: 'Illustration',
    metaTitle: 'Custom Illustration Studio — Amaanity',
    description: 'Original illustration for brands, books and learning materials. See Amaanity artwork and share the subject, format and use of your project.',
    lead: 'Artwork should fit the story and the surface it appears on.',
    detail: 'Our illustrated work spans De Fontein classroom materials, character-led learning products and lettering. We establish the audience, visual references and final size before drawing so the artwork can serve a page, poster, product or campaign.',
    proofIds: ['de-fontein-print', 'team-learning-through-character', 'team-illustration-lettering'],
    question: 'Can illustration be supplied for print and digital use?',
    answer: 'Yes. The handoff can include print-ready and screen-ready exports when both are in the brief. Tell us the intended sizes, material and usage so the artwork is prepared correctly.',
  },
  {
    slug: 'print-packaging', niche: 'print-packaging', title: 'Print and packaging',
    metaTitle: 'Print & Packaging Design Studio — Amaanity',
    description: 'Packaging labels, menus, brochures and print design by Amaanity. Explore production-focused work and plan the formats your project needs.',
    lead: 'A design has to survive the move from screen to physical object.',
    detail: 'FAR Organics needed a consistent label family across oils, clays and gels. At the table needed a menu customers could scan easily. We design around the actual format, reading distance, variant system and printer handoff instead of treating print as a flat mockup.',
    proofIds: ['far-organics-packaging', 'cafe-menu-design', 'ennoshi-bluoom-print'],
    question: 'What should I provide for a packaging brief?',
    answer: 'Share the product range, copy, dimensions, dielines if available, printer specifications and any legal information. If some inputs are missing, we can identify them during scoping.',
  },
  {
    slug: 'book-design', niche: 'books-educational', title: 'Book design',
    metaTitle: 'Book Design & Typesetting Studio — Amaanity',
    description: 'Book covers, interior grids, educational diagrams and print-ready files. See Amaanity publishing work and discuss your book design brief.',
    lead: 'A book series needs a system that holds together from cover to last page.',
    detail: 'Creating Talents brought textbooks, covers and brochures into one visual family over a long publishing partnership. The work called for interior grids, series covers and press-ready files. We can define the reading hierarchy and production details before rolling design across volumes.',
    proofIds: ['creating-talents', 'de-fontein-print', 'technical-guides'],
    question: 'Do you work on both covers and interiors?',
    answer: 'Yes. A brief can cover a single cover, interior typesetting, a multi-volume design system or supporting educational print. Page count, trim size, manuscript status and printer requirements shape the scope.',
  },
  {
    slug: 'game-art-3d', niche: 'game-assets', title: '3D and game art',
    metaTitle: '3D & Game Art Studio — Amaanity',
    description: 'Characters, environments, product renders and interface assets from Amaanity. Explore 3D and game art work and discuss the asset pipeline.',
    lead: 'A world feels complete when its parts share a visual language.',
    detail: 'Saltanat of Dust connected character, environment and architecture studies. Product in focus explored material and lighting across perfume, audio and eyewear renders. We scope style, dimensions and final asset formats around how the work will actually be used.',
    proofIds: ['game-art-pipeline', 'team-product-in-focus', 'team-fashion-districts'],
    question: 'What details help scope a 3D or game art project?',
    answer: 'Tell us the engine or destination, target platform, asset list, technical limits, art references and required source formats. Those constraints determine the right production approach.',
  },
];

export const servicePageHref = (niche: NicheId) => {
  const page = SERVICE_PAGES.find(item => item.niche === niche);
  return page ? `/services/${page.slug}/` : `/work/?category=${encodeURIComponent(niche)}`;
};

export const servicePageForPath = (pathname: string) =>
  SERVICE_PAGES.find(page => pathname === `/services/${page.slug}`);
