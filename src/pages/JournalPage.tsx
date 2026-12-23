import {ArrowUpRight} from 'lucide-react';
import {ARTICLES,articleForPath,paragraphs,relatedArticles} from '../data/articles';
export function JournalPage(){return <div className="journal-page studio-container"><header className="journal-hero"><p className="studio-eyebrow">Amaanity / Journal</p><h1>Notes from the studio<span>.</span></h1><p>Clear answers on branding, packaging, print and books, for people who are about to hire a designer.</p></header><div className="journal-grid">{ARTICLES.map((a,i)=><a className={`journal-card ${i===0?'journal-card-featured':''}`} href={`/journal/${a.slug}/`} key={a.slug}><div className="journal-card-image"><img src={a.image} alt={a.imageAlt} loading={i===0?'eager':'lazy'}/></div><div className="journal-card-copy"><span>{a.category} / {new Date(a.date+'T12:00:00Z').getUTCFullYear()}</span><h2>{a.title}</h2><p>{a.description}</p><b>Read article <ArrowUpRight size={17}/></b></div></a>)}</div></div>}
const longDate=(date:string)=>new Date(date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
export function ArticlePage(){
  const a=articleForPath(location.pathname.replace(/\/+$/,''));
  if(!a)return null;
  return <article className="article-page">
    <div className="studio-container article-hero">
      <a href="/journal/" className="studio-text-link">← All articles</a>
      <p className="studio-eyebrow">{a.category}</p>
      <h1>{a.title}</h1>
      <p>{a.description}</p>
      <div className="article-byline">Amaanity Studio · <time dateTime={a.updated||a.date}>{a.updated?'Updated ':''}{longDate(a.updated||a.date)}</time></div>
    </div>
    <figure className="studio-container article-figure"><img src={a.image} alt={a.imageAlt}/><figcaption>{a.imageAlt}</figcaption></figure>
    <div className="studio-container article-body">
      <p className="article-intro">{a.intro}</p>
      {a.answer&&<div className="article-answer"><h2>The short answer</h2><p>{a.answer}</p></div>}
      {a.sections.map(s=><section key={s.heading}>
        <h2>{s.heading}</h2>
        {paragraphs(s.body).map(text=><p key={text}>{text}</p>)}
        {s.figure&&<figure className="article-inline-figure"><img src={s.figure.src} alt={s.figure.alt} width={s.figure.width} height={s.figure.height} loading="lazy"/><figcaption>{s.figure.caption}</figcaption></figure>}
        {s.table&&<div className="article-table" tabIndex={0} role="region" aria-label={s.heading}><table><thead><tr>{s.table.head.map((cell,i)=>cell?<th scope="col" key={i}>{cell}</th>:<td key={i}/>)}</tr></thead><tbody>{s.table.rows.map(row=><tr key={row[0]}>{row.map((cell,i)=>i===0?<th scope="row" key={i}>{cell}</th>:<td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>}
        {s.list&&<ul>{s.list.map(item=><li key={item}>{item}</li>)}</ul>}
      </section>)}
      {a.faqs&&<section className="article-faqs"><h2>Common questions</h2>{a.faqs.map(f=><div key={f.question}><h3>{f.question}</h3><p>{f.answer}</p></div>)}</section>}
      <aside><p className="studio-eyebrow">For your next brief</p><p>{a.takeaway}</p></aside>
      <div className="article-related"><a href={a.project}>See the related project <ArrowUpRight size={16}/></a><a href={a.service}>Explore the service <ArrowUpRight size={16}/></a></div>
      {a.note&&<p className="article-note">{a.note}</p>}
      {a.sources&&<section className="article-sources"><h2>Sources</h2><ul>{a.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul></section>}
      <nav className="article-next" aria-labelledby="article-next"><h2 id="article-next">Read next</h2>{relatedArticles(a).map(item=><a href={`/journal/${item.slug}/`} key={item.slug}><span>{item.category}</span>{item.title}</a>)}</nav>
    </div>
  </article>;
}
