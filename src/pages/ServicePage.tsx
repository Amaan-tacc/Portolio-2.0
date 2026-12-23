import { ArrowUpRight } from 'lucide-react';
import { WorkVisual } from '../components/WorkVisual';
import { projectHref } from '../lib/studioRouter';
import { servicePageForPath } from '../data/servicePages';
import { SERVICE_DISCIPLINES } from '../data/studioData';
import type { PageProps } from './shared';

export default function ServicePage({ content, projects, onOpenBrief }: PageProps) {
  const page = servicePageForPath(window.location.pathname.replace(/\/+$/, ''));
  if (!page) return null;
  const service = content.services.find(item => item.id === page.niche) || SERVICE_DISCIPLINES.find(item => item.id === page.niche);
  const related = page.proofIds.map(id => projects.find(project => project.id === id)).filter((project): project is NonNullable<typeof project> => Boolean(project));
  return <div className="service-page">
    <header className="studio-container service-page-hero">
      <p className="studio-eyebrow">Amaanity / Services</p>
      <h1>{page.title}<span className="service-page-dot">.</span></h1>
      <div className="service-page-intro"><p>{page.lead}</p><button className="studio-button" onClick={() => onOpenBrief(page.niche)}>Discuss your project <ArrowUpRight size={17}/></button></div>
    </header>
    <section className="studio-container service-page-context" aria-labelledby="service-approach">
      <div><p className="studio-eyebrow">The approach</p><h2 id="service-approach">{page.heading}</h2></div>
      <p>{page.detail}</p>
    </section>
    <section className="studio-container service-page-delivery" aria-labelledby="service-deliverables">
      <div><p className="studio-eyebrow">Typical scope</p><h2 id="service-deliverables">What we can deliver</h2><p>We agree the final list during your brief, based on format and use.</p></div>
      <ul>{service?.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    <section className="studio-container service-page-work" aria-labelledby="service-work">
      <div className="service-page-section-head"><div><p className="studio-eyebrow">Relevant work</p><h2 id="service-work">See the craft in context.</h2></div><a href={`/work/?category=${page.niche}`} className="studio-text-link">All related projects</a></div>
      <div className="service-page-projects">{related.map(project => <a key={project.id} href={projectHref(project.id)}><div className="service-page-project-image"><WorkVisual src={project.heroImage} alt={`${project.title} — ${project.roleTag}`} sizes="(min-width: 900px) 32vw, 90vw" thumbnail/></div><h3>{project.title}</h3><p>{project.summary}</p></a>)}</div>
    </section>
    <section className="studio-container service-page-context" aria-labelledby="service-process">
      <div><p className="studio-eyebrow">How it works</p><h2 id="service-process">From first message to final files.</h2></div>
      <ol className="service-steps">{page.steps.map((step, i) => <li key={step.title}><span aria-hidden="true">{i + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>
    </section>
    <section className="studio-container service-page-close" aria-labelledby="service-questions"><div><p className="studio-eyebrow">Questions clients ask</p><h2 id="service-questions">Before you start.</h2><dl className="service-faq">{page.faqs.map(faq => <div key={faq.question}><dt>{faq.question}</dt><dd>{faq.answer}</dd></div>)}</dl></div><div><h2>Tell us what you’re making.</h2><p>Share the format, audience and timeline. Muhammad Amaan will read it and reply to you directly.</p><button className="studio-button" onClick={() => onOpenBrief(page.niche)}>Start a project brief <ArrowUpRight size={17}/></button></div></section>
  </div>;
}
