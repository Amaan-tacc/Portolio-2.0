import { HeroSection } from '../components/HeroSection';
import { ManifestoAndMetrics } from '../components/ManifestoAndMetrics';
import { SelectedWorks } from '../components/SelectedWorks';
import { ReviewsSection } from '../components/ExpertiseAndProcess';
import { categoryHref } from '../lib/studioRouter';
import type { PageProps } from './shared';
export default function HomePage({content,projects,onOpenBrief,onOpenReel,onSelectProject}:PageProps) {
 return <>
  <HeroSection onOpenBrief={()=>onOpenBrief()} onOpenShowreel={onOpenReel} copy={content.copy} brand={content.brand}/>
  <ManifestoAndMetrics manifestoText={content.copy.manifestoText} metrics={content.metrics} sectors={content.sectors}/>
  <SelectedWorks featured activeFilter="all" onFilterChange={()=>{}} onSelectCaseStudy={onSelectProject} onRequestSimilar={onOpenBrief} projects={projects} reelGallery={content.reelGallery} copy={content.copy}/>
  <section className="studio-container service-preview" aria-labelledby="home-services"><div><p className="studio-eyebrow">What we do</p><h2 id="home-services">What we do.</h2><a href="/work/#capabilities" className="studio-text-link">See our work & services</a></div>
   <div>{content.services.map(service=><a key={service.id} href={categoryHref(service.id)}><span>{service.title}</span><span className="service-preview-label">See the work</span></a>)}</div>
  </section>
  <ReviewsSection onScopeService={onOpenBrief} copy={content.copy} testimonials={content.testimonials}/>
 </>;
}
