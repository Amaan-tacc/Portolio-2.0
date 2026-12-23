import { HeroSection } from '../components/HeroSection';
import { ManifestoAndMetrics } from '../components/ManifestoAndMetrics';
import { SelectedWorks } from '../components/SelectedWorks';
import { ReviewsSection } from '../components/ExpertiseAndProcess';
import { ProcessFlow } from '../components/ProcessFlow';
import { servicePageHref, SERVICE_PAGES } from '../data/servicePages';
import { HOME_FAQS } from '../data/homeFaqs';
import { ARTICLES } from '../data/articles';
import { HOME_PROJECTS } from '../data/portfolioUpdate';
import type { PageProps } from './shared';
export default function HomePage({content,projects,onOpenBrief,onOpenReel,onSelectProject}:PageProps) {
 const featured=HOME_PROJECTS.flatMap(id=>projects.filter(project=>project.id===id));
 return <>
  <HeroSection featured={featured} onOpenBrief={()=>onOpenBrief()} onOpenShowreel={onOpenReel} copy={content.copy} brand={content.brand}/>
  <ManifestoAndMetrics manifestoText={content.copy.manifestoText} metrics={content.metrics} sectors={content.sectors}/>
  <SelectedWorks featured activeFilter="all" onFilterChange={()=>{}} onSelectCaseStudy={onSelectProject} onRequestSimilar={onOpenBrief} projects={projects} reelGallery={content.reelGallery} copy={content.copy}/>
  <section className="studio-container service-preview" aria-labelledby="home-services"><div><p className="studio-eyebrow">What we do</p><h2 id="home-services">Branding, print and everything around it.</h2><a href="/work/#capabilities" className="studio-text-link">See all services</a></div>
   <div>{content.services.filter(service=>service.id!=='ui-ux').map(service=><a key={service.id} href={servicePageHref(service.id)}><span>{service.title}<small>{SERVICE_PAGES.find(page=>page.niche===service.id)?.lead}</small></span><span className="service-preview-label">Explore service</span></a>)}</div>
  </section>
  <section id="process" className="studio-container home-process" aria-labelledby="home-process"><div className="studio-section-heading"><p className="studio-eyebrow">The process</p><h2 id="home-process">How it works.</h2></div><ProcessFlow steps={content.processSteps}/></section>
  <section className="studio-container service-page-close" aria-labelledby="home-questions"><div><p className="studio-eyebrow">Good to know</p><h2 id="home-questions">Before you start.</h2></div><section aria-labelledby="home-questions" className="home-faq">{HOME_FAQS.map((faq,i)=><details key={faq.question} open={i===0}><summary>{faq.question}<span aria-hidden="true"/></summary><p>{faq.answer}</p></details>)}</section></section>
  <section className="studio-container home-journal" aria-labelledby="home-journal"><div className="service-page-section-head"><div><p className="studio-eyebrow">Ideas from the studio</p><h2 id="home-journal">A closer look at the work.</h2></div><a href="/journal/" className="studio-text-link">All studio notes</a></div><div className="home-journal-grid">{ARTICLES.slice(0,2).map(article=><a href={`/journal/${article.slug}/`} key={article.slug}><img src={article.image} alt={article.imageAlt} loading="lazy"/><span>{article.category}</span><h3>{article.title}</h3></a>)}</div></section>
  {content.testimonials.length>0&&<ReviewsSection onScopeService={onOpenBrief} copy={content.copy} testimonials={content.testimonials}/>}
 </>;
}
