import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { CASE_STUDIES, DEFAULT_SITE_CONTENT } from '../src/data/studioData';
import { SERVICE_PAGES } from '../src/data/servicePages';
import { ARTICLES, paragraphs, relatedArticles, type ArticleSection } from '../src/data/articles';
import { DEFAULT_SHARE_IMAGE, STATIC_META, pageMeta } from '../src/data/routeMeta';
import { HOME_PROJECTS } from '../src/data/portfolioUpdate';
import { HOME_FAQS } from '../src/data/homeFaqs';
import { responsiveImage } from '../src/lib/responsiveImage';
import { PRIVACY_SECTIONS } from '../src/pages/PrivacyPage';
import { projectHref } from '../src/lib/studioRouter';

const SITE = 'https://amaanity.com';
const LAST_UPDATED = '2026-12-23';
const shell = readFileSync('dist/index.html', 'utf8');
const escape = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const p = (text: string) => `<p>${escape(text)}</p>`;
const h2 = (text: string) => `<h2>${escape(text)}</h2>`;
const list = (items: string[]) => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
const link = (href: string, text: string) => `<a href="${href}">${escape(text)}</a>`;
const { copy, brand, services, metrics, processSteps } = DEFAULT_SITE_CONTENT;
const projectLinks = (items: typeof CASE_STUDIES) => list(items.map(item => `${link(projectHref(item.id), item.title)}: ${escape(item.summary)}`));
const serviceLinks = list(SERVICE_PAGES.map(page => `${link(`/services/${page.slug}/`, page.title)}: ${escape(page.lead)}`));

const paths = [
  ...Object.keys(STATIC_META),
  ...ARTICLES.map(article => `/journal/${article.slug}`),
  ...SERVICE_PAGES.map(page => `/services/${page.slug}`),
  ...CASE_STUDIES.map(project => `/work/${project.id}`),
];

function articleSection(section: ArticleSection): string {
  const { figure, table, list: items } = section;
  return `<section>${h2(section.heading)}${paragraphs(section.body).map(p).join('')}`
    + (figure ? `<figure><img src="${figure.src}" alt="${escape(figure.alt)}" width="${figure.width}" height="${figure.height}" loading="lazy" style="max-width:100%;height:auto"><figcaption>${escape(figure.caption)}</figcaption></figure>` : '')
    + (table ? `<table><thead><tr>${table.head.map(cell => cell ? `<th scope="col">${escape(cell)}</th>` : '<td></td>').join('')}</tr></thead><tbody>${table.rows.map(row => `<tr>${row.map((cell, i) => i === 0 ? `<th scope="row">${escape(cell)}</th>` : `<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '')
    + (items ? list(items.map(escape)) : '') + '</section>';
}

/** The same copy the app shows, readable before (or without) JavaScript. */
function pageBody(path: string): string {
  const service = SERVICE_PAGES.find(page => path === `/services/${page.slug}`);
  if (service) {
    const scope = services.find(item => item.id === service.niche);
    const proof = service.proofIds.flatMap(id => CASE_STUDIES.filter(project => project.id === id));
    return `<h1>${escape(service.title)}</h1>${p(service.lead)}${h2(service.heading)}${p(service.detail)}${h2('What we can deliver')}${list((scope?.deliverables || []).map(escape))}${h2('Relevant work')}${projectLinks(proof)}${h2('How it works')}<ol>${service.steps.map(step => `<li><h3>${escape(step.title)}</h3>${p(step.text)}</li>`).join('')}</ol>${h2('Questions clients ask')}<dl>${service.faqs.map(faq => `<dt>${escape(faq.question)}</dt><dd>${escape(faq.answer)}</dd>`).join('')}</dl>`;
  }
  const article = ARTICLES.find(item => path === `/journal/${item.slug}`);
  if (article) return `<article><h1>${escape(article.title)}</h1><p>Amaanity Studio · <time datetime="${article.updated || article.date}">${article.updated || article.date}</time></p>${p(article.intro)}`
    + (article.answer ? h2('The short answer') + p(article.answer) : '')
    + article.sections.map(articleSection).join('')
    + (article.faqs ? h2('Common questions') + article.faqs.map(faq => `<h3>${escape(faq.question)}</h3>${p(faq.answer)}`).join('') : '')
    + `${p(article.takeaway)}<p>${link(article.project, 'See the related project')} · ${link(article.service, 'Explore the service')}</p>`
    + (article.note ? p(article.note) : '')
    + (article.sources ? h2('Sources') + list(article.sources.map(source => link(source.url, source.label))) : '')
    + h2('Read next') + list(relatedArticles(article).map(item => link(`/journal/${item.slug}/`, item.title))) + '</article>';
  const project = CASE_STUDIES.find(item => path === `/work/${item.id}`);
  if (project) return `<article><p>${escape(project.roleTag)}</p><h1>${escape(project.title)}</h1>${p(project.summary)}<img src="${project.heroImage}" alt="${escape(`${project.title}, ${project.roleTag}`)}" loading="lazy" width="600">${h2('The brief')}${p(project.challenge)}${h2('Our approach')}${p(project.solution)}${p(project.outcomeContext)}${h2('Delivered')}${list(project.deliverables.map(escape))}</article>`;
  switch (path) {
    case '/': return `<h1>${escape(`${copy.heroHeadingMain} ${copy.heroHeadingHighlight}`)}</h1>${p(copy.heroSubtitle)}${p(copy.manifestoText)}${list(metrics.map(metric => escape(`${metric.value ?? `${metric.targetNumber}${metric.suffix}`} ${metric.label}. ${metric.detail}`)))}${h2(copy.workHeading)}${projectLinks(HOME_PROJECTS.flatMap(id => CASE_STUDIES.filter(project => project.id === id)))}${h2('What we do')}${serviceLinks}${h2('How it works')}${list(processSteps.map(step => escape(`${step.title}: ${step.description}`)))}${h2('From the journal')}${list(ARTICLES.map(item => link(`/journal/${item.slug}/`, item.title)))}${h2('Before you start')}<dl>${HOME_FAQS.map(faq => `<dt>${escape(faq.question)}</dt><dd>${escape(faq.answer)}</dd>`).join('')}</dl>`;
    case '/work': return `<h1>Selected work</h1>${projectLinks(CASE_STUDIES)}${h2('Services')}${serviceLinks}`;
    case '/studio': return `<h1>Amaanity Design Studio</h1><p>Amaanity is an online design studio for brand identity, packaging and print. ${escape(brand.founderName)} has worked with clients around the world since 2021 and leads every project, bringing in specialist designers when the work needs them.</p>`;
    case '/contact': return `<h1>Tell us what you’re making</h1><p>Share the type of work, your audience, the formats you need and your timeline. ${escape(brand.founderName)} reads every brief and replies to you directly.</p>`;
    case '/privacy': return `<h1>Privacy policy</h1>${PRIVACY_SECTIONS.map(section => h2(section.heading) + p(section.body)).join('')}`;
    case '/journal': return `<h1>Design journal</h1>${list(ARTICLES.map(item => `${link(`/journal/${item.slug}/`, item.title)}: ${escape(item.description)}`))}`;
    default: return `<h1>${escape(STATIC_META[path].title)}</h1>${p(STATIC_META[path].description)}`;
  }
}

function pageSchema(path: string, url: string): object[] {
  const org = { '@id': `${SITE}/#studio` };
  const crumbs = (items: [string, string][]) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
  const home: [string, string] = ['Home', `${SITE}/`];
  const service = SERVICE_PAGES.find(page => path === `/services/${page.slug}`);
  if (service) return [
    { '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.description, url, provider: org, areaServed: 'Worldwide' },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: service.faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
    crumbs([home, ['Work & services', `${SITE}/work/`], [service.title, url]]),
  ];
  const article = ARTICLES.find(item => path === `/journal/${item.slug}`);
  if (article) return [
    { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: article.title, description: article.description, datePublished: article.date, dateModified: article.updated || article.date, image: SITE + article.image, author: org, publisher: org, mainEntityOfPage: url, articleSection: article.category, inLanguage: 'en', ...(article.sources && { citation: article.sources.map(source => source.url) }) },
    ...(article.faqs ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: article.faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) }] : []),
    crumbs([home, ['Journal', `${SITE}/journal/`], [article.title, url]]),
  ];
  const project = CASE_STUDIES.find(item => path === `/work/${item.id}`);
  if (project) return [
    { '@context': 'https://schema.org', '@type': 'CreativeWork', name: project.title, description: project.summary, image: SITE + project.heroImage, url, creator: org },
    crumbs([home, ['Work', `${SITE}/work/`], [project.title, url]]),
  ];
  if (path === '/') return [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HOME_FAQS.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) }, { '@context': 'https://schema.org', '@type': 'VideoObject', name: 'Meet Muhammad Amaan of Amaanity', description: 'A short introduction to Amaanity and how Muhammad Amaan helps businesses stand out with branding and print design.', thumbnailUrl: `${SITE}/assets/video/amaanity-introduction-v1.webp`, contentUrl: SITE + brand.introVideoUrl, uploadDate: '2026-12-23T09:00:00Z', duration: 'PT41S' }];
  return [];
}

const nav = `<nav>${[['/', 'Home'], ['/work/', 'Work'], ...SERVICE_PAGES.map(page => [`/services/${page.slug}/`, page.title]), ['/studio/', 'About us'], ['/journal/', 'Journal'], ['/contact/', 'Contact'], ['/privacy/', 'Privacy policy'], ['/terms/', 'Terms of use']].map(([href, text]) => link(href, text)).join(' · ')}</nav>`;

/** Lets the browser fetch the home page code and first project image without waiting for the main script. */
function homePreloads(): string {
  const chunk = readdirSync('dist/assets').find(name => /^HomePage-[\w-]+\.js$/.test(name));
  const hero = CASE_STUDIES.find(project => project.id === HOME_PROJECTS[0])!.heroImage;
  const image = responsiveImage(hero, '(min-width: 768px) 245px, 46vw') as { srcSet?: string; sizes?: string };
  if (!chunk || !image.srcSet) throw new Error('Home page preload targets missing');
  return `<link rel="modulepreload" crossorigin href="/assets/${chunk}"><link rel="preload" as="image" fetchpriority="high" href="${hero}" imagesrcset="${image.srcSet}" imagesizes="${image.sizes}">`;
}

for (const path of paths) {
  const meta = pageMeta(path, CASE_STUDIES);
  if (!meta) throw new Error(`No metadata for ${path}`);
  const url = SITE + (path === '/' ? '/' : `${path}/`);
  const set = (source: string, pattern: RegExp, value: string) => {
    if (!pattern.test(source)) throw new Error(`Template tag missing: ${pattern}`);
    return source.replace(pattern, (_match, prefix) => prefix + escape(value));
  };
  let html = shell.replace(/<title>.*?<\/title>/, () => `<title>${escape(meta.title)}</title>`);
  html = set(html, /(<meta name="description" content=")[^"]*/, meta.description);
  html = set(html, /(<meta property="og:title" content=")[^"]*/, meta.title);
  html = set(html, /(<meta property="og:description" content=")[^"]*/, meta.description);
  html = set(html, /(<link rel="canonical" href=")[^"]*/, url);
  html = set(html, /(<meta property="og:url" content=")[^"]*/, url);
  html = set(html, /(<meta property="og:image" content=")[^"]*/, SITE + (meta.image || DEFAULT_SHARE_IMAGE));
  const schema = pageSchema(path, url).map(item => `<script type="application/ld+json">${JSON.stringify(item).replace(/</g, '\\u003c')}</script>`).join('');
  html = html.replace('</head>', () => `${schema}${path === '/' ? homePreloads() : ''}</head>`);
  const body = `<div class="prerender"><main>${pageBody(path)}</main>${nav}<p>Email ${link(`mailto:${brand.email}`, brand.email)}</p></div>`;
  if (!html.includes('<div id="root"></div>')) throw new Error('App root missing from template');
  html = html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  const folder = 'dist' + (path === '/' ? '' : path);
  mkdirSync(folder, { recursive: true });
  writeFileSync(`${folder}/index.html`, html);
}
const lastModified = (path: string) => {
  const article = ARTICLES.find(item => path === `/journal/${item.slug}`);
  return article ? article.updated || article.date : LAST_UPDATED;
};
const guideIndex = `\n## Guides\n${ARTICLES.map(item => `- [${item.title}](${SITE}/journal/${item.slug}/): ${item.description}`).join('\n')}\n`;
for (const file of ['llms.txt', 'index.md']) writeFileSync(`dist/${file}`, readFileSync(`public/${file}`, 'utf8').trimEnd() + '\n' + guideIndex);
writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + paths.map(path => `<url><loc>${SITE}${path === '/' ? '/' : `${path}/`}</loc><lastmod>${lastModified(path)}</lastmod></url>`).join('') + '</urlset>');

// Static fallbacks for hosts that do not read .htaccess; Apache answers these with a 301 first.
for (const [alias, target] of Object.entries({ services: '/work/#capabilities', about: '/studio/', 'services/print-design': '/services/print-packaging/', 'services/books-educational-design': '/services/book-design/', 'services/game-art-assets': '/services/game-art-3d/' })) {
  mkdirSync(`dist/${alias}`, { recursive: true });
  writeFileSync(`dist/${alias}/index.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="${SITE}${target.split('#')[0]}"><title>Opening Amaanity</title></head><body><a href="${target}">Continue to Amaanity</a></body></html>`);
}
console.log(`Prepared ${paths.length} static pages with full text, metadata and structured data.`);
