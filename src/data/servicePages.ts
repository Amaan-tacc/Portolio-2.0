import type { NicheId } from '../types/studio';

export interface ServicePageInfo {
  slug: string;
  niche: NicheId;
  title: string;
  metaTitle: string;
  description: string;
  heading: string;
  lead: string;
  detail: string;
  proofIds: string[];
  steps: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
}

const PRICE = {
  question: 'How much does it cost?',
  answer: 'There is no fixed price list. The quote depends on the scope, the formats you need and the budget you have. Share your budget if you have one and we will tell you what fits it.',
};
const REMOTE = {
  question: 'Can we work together from another country?',
  answer: 'Yes. The studio works entirely online with clients around the world. Briefs, reviews and final files are handled by email or WhatsApp, whichever suits you.',
};

export const SERVICE_PAGES: ServicePageInfo[] = [
  {
    slug: 'brand-identity', niche: 'brand-identity', title: 'Brand identity',
    metaTitle: 'Brand Identity Design for Businesses Worldwide | Amaanity',
    description: 'Logo design, brand guidelines and applications for new and growing businesses. See real identity projects and send Amaanity your brief online.',
    heading: 'One identity, everywhere your business appears.',
    lead: 'A logo, clear rules and ready-to-use files for businesses that want to look established.',
    detail: 'For WestVue, the work went from the main logo to a full set of brand guidelines covering type, colour, stationery and signage. For The Clean Genius, a scientist mascot became the face of a service business, designed to work from a small badge to the side of a van. You get a design that suits your business and the files to use it properly.',
    proofIds: ['westvue-identity', 'team-the-clean-genius', 'bluoom-identity'],
    steps: [
      { title: 'Brief', text: 'You tell us about the business, its customers and where the brand will be used. We agree the scope and quote.' },
      { title: 'Direction', text: 'We present a visual direction and explain the thinking. You give feedback before details are finalised.' },
      { title: 'Design', text: 'The logo, colours, type and key applications are developed together so they feel like one brand.' },
      { title: 'Handover', text: 'You receive organised files for print and screen, with guidelines if they are part of the scope.' },
    ],
    faqs: [
      { question: 'How long does a logo or brand identity take?', answer: 'A logo on its own takes 3 days. Complete brand guidelines take 7 to 10 days. If you also need stationery, signage or other items, the timeline comes with your quote.' },
      { question: 'What is included in a brand identity project?', answer: 'It can include the main logo and its variations, colours, typography, brand guidelines, stationery, signage and social graphics. We agree the exact list in the brief, so you only pay for what you need.' },
      { question: 'Can you refresh an existing brand?', answer: 'Yes. Send what you have now and tell us what is not working. Sometimes a logo needs a full redesign, and sometimes it needs better rules and cleaner files.' },
      { question: 'Which files will I receive?', answer: 'Usually vector files for print and signage, plus PNG or SVG files for screens. Tell us about any special use, such as embroidery or vehicle graphics, before we start.' },
      PRICE, REMOTE,
    ],
  },
  {
    slug: 'print-packaging', niche: 'print-packaging', title: 'Packaging and print',
    metaTitle: 'Packaging & Print Design for Product Brands | Amaanity',
    description: 'Label, box, menu, brochure and large-format design with print-ready files. See packaging work for product brands and send your brief online.',
    heading: 'Designed for the shelf and the printer.',
    lead: 'Labels, boxes, brochures and menus that look right in the hand, not only on screen.',
    detail: 'FAR Organics needed one label system that could stretch across oils, clays and gels while keeping each product easy to tell apart. EnnoShi needed the same restrained look on cartons, stationery and signs. We design around the real size, the full product range and your printer’s specifications.',
    proofIds: ['far-organics-packaging', 'ennoshi-bluoom-print', 'cafe-menu-design'],
    steps: [
      { title: 'Brief', text: 'Share your product range, text, sizes and printer template if you have one. We tell you what is missing.' },
      { title: 'Layout direction', text: 'We design one lead item first, so you can approve the look before it spreads across the range.' },
      { title: 'Full range', text: 'The approved design is applied to every size, flavour or format, with the longest names and smallest labels checked.' },
      { title: 'Print files', text: 'You receive files set up to your printer’s specifications, ready for a proof.' },
    ],
    faqs: [
      { question: 'How long does packaging design take?', answer: 'It depends on the number of products and sizes, and whether your printer has supplied a dieline. Send those details and you will get a timeline with your quote.' },
      { question: 'What do you need to start a packaging project?', answer: 'The product list, label text, dimensions, a dieline if your printer has supplied one, and any legal or ingredient information. If you do not have everything yet, we can start by listing what is needed.' },
      { question: 'Can you design a whole product range?', answer: 'Yes. A range works best when the logo, type and layout stay consistent and colour or illustration separates the variants. That also makes it easier to add products later.' },
      { question: 'Do you print the packaging as well?', answer: 'We design and prepare the files. Your printer produces the packaging, and we can adjust the files to match their technical requirements.' },
      PRICE, REMOTE,
    ],
  },
  {
    slug: 'book-design', niche: 'books-educational', title: 'Book design',
    metaTitle: 'Textbook & Book Design for Publishers | Amaanity',
    description: 'Textbook layout, book covers, interior grids and diagrams for publishers, schools and authors. See published work and send your brief online.',
    heading: 'From the cover to the last page.',
    lead: 'Covers, interiors and learning materials that stay consistent across a whole series.',
    detail: 'For Creating Talents, textbooks, covers and brochures were brought into one visual family over a publishing partnership of more than a year. For De Fontein, the work covered classroom posters, reading aids and illustrated print. Both needed clear pages for learners and dependable files for the printer.',
    proofIds: ['creating-talents', 'de-fontein-print', 'team-fear-of-failure'],
    steps: [
      { title: 'Brief', text: 'Tell us the trim size, page count, number of titles and the state of the manuscript.' },
      { title: 'Sample pages', text: 'We design a few real spreads, including a difficult one, so you can approve the system early.' },
      { title: 'Full layout', text: 'The approved style is applied to every page, with rounds for corrections agreed in advance.' },
      { title: 'Print files', text: 'You receive press-ready PDFs and the source files agreed in the scope.' },
    ],
    faqs: [
      { question: 'Do you design both covers and interiors?', answer: 'Yes. A project can be a single cover, a full interior or a complete series with matching covers, inside pages and supporting print.' },
      { question: 'Can you work on a textbook series?', answer: 'Yes. We build shared grids and styles first, so new titles and levels can be added without redesigning each book.' },
      { question: 'Can you create diagrams and illustrations too?', answer: 'Yes. Learning diagrams, posters and custom illustrations can be included in the same project so everything matches.' },
      PRICE, REMOTE,
    ],
  },
  {
    slug: 'illustration', niche: 'illustration', title: 'Illustration',
    metaTitle: 'Custom Illustration for Brands & Books | Amaanity',
    description: 'Original illustration for brands, books, posters and learning materials, supplied for print or screen. See the artwork and send your brief.',
    heading: 'Artwork with a job to do.',
    lead: 'Original drawings for brands, books, posters and products.',
    detail: 'Our illustration work includes classroom materials for De Fontein, mascots for product and service brands, and lettering. We agree the audience, message and final size before drawing, so the artwork fits the page, poster or product it was made for.',
    proofIds: ['de-fontein-print', 'team-illustration-lettering', 'team-zia-chicken'],
    steps: [
      { title: 'Brief', text: 'Tell us the subject, where the artwork will be used and the style you like.' },
      { title: 'Sketch', text: 'You review the idea and composition while changes are still easy.' },
      { title: 'Final artwork', text: 'Colour, detail and finish are developed from the approved sketch.' },
      { title: 'Files', text: 'You receive versions for print, screen or both, as agreed.' },
    ],
    faqs: [
      { question: 'Can I use the artwork in print and online?', answer: 'Yes, when both uses are in the brief. Tell us the sizes and formats early so the artwork is built to suit them.' },
      { question: 'Can you match a style I already use?', answer: 'Send a few examples and explain what you like about each one. We will tell you honestly whether the style is a good fit for us.' },
      PRICE, REMOTE,
    ],
  },
  {
    slug: 'game-art-3d', niche: 'game-assets', title: '3D and game art',
    metaTitle: '3D & Game Art for Indie Studios | Amaanity',
    description: 'Characters, environments, props and product renders for indie games and brands. See 3D and concept work and send Amaanity your asset list.',
    heading: 'Pieces that belong to the same world.',
    lead: 'Characters, environments, props and product renders in one consistent style.',
    detail: 'Saltanat of Dust, a thesis project, connects characters, streets and architecture in one setting. The helmet concept works one prop through shape, colour and material. We agree the style, technical limits and file formats before production starts.',
    proofIds: ['team-helmet-concept', 'team-glacier-canyon', 'game-art-pipeline'],
    steps: [
      { title: 'Asset list', text: 'Share the platform, engine, references and the list of assets you need.' },
      { title: 'Style test', text: 'We complete one asset first, so you can approve the look and the technical setup.' },
      { title: 'Production', text: 'The rest of the list follows the approved asset, with regular reviews.' },
      { title: 'Delivery', text: 'You receive organised files in the formats agreed at the start.' },
    ],
    faqs: [
      { question: 'What should I send for a game art quote?', answer: 'The engine or platform, asset list, art references, technical limits and required formats. A rough list is enough to begin.' },
      { question: 'Do you make product renders?', answer: 'Yes. Tell us the product, the number of views, the background and the resolution you need.' },
      PRICE, REMOTE,
    ],
  },
];

export const servicePageHref = (niche: NicheId) => {
  const page = SERVICE_PAGES.find(item => item.niche === niche);
  return page ? `/services/${page.slug}/` : `/work/?category=${encodeURIComponent(niche)}`;
};

export const servicePageForPath = (pathname: string) =>
  SERVICE_PAGES.find(page => pathname === `/services/${page.slug}`);
