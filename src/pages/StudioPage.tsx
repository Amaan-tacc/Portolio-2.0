import { motion } from 'motion/react';
import { MessageCircle, Layers, FolderCheck } from 'lucide-react';
import { ProcessFlow } from '../components/ProcessFlow';
import { responsiveImage } from '../lib/responsiveImage';
import type { PageProps } from './shared';
export default function StudioPage({content,onOpenBrief}:PageProps) {
 const b=content.brand;
 return <>
  <section className="studio-intro studio-container">
   <div className="studio-intro-copy"><p className="studio-eyebrow">Studio & contact</p><h1 tabIndex={-1}>Amaanity<br/><em>Design Studio.</em></h1><p className="studio-lede">Our team. Your project.</p><p>Amaanity is an online design studio for brand identity, packaging and print. Muhammad Amaan has worked with clients around the world since 2021 and leads every project, bringing in specialist designers when the work needs them.</p><a href="#contact" className="studio-button">Get in touch</a></div>
   <div className="studio-founder"><div className="studio-founder-portrait"><motion.img initial={{y:15,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.5}} src={b.founderAvatar} {...responsiveImage(b.founderAvatar,'(min-width: 900px) 400px, 70vw')} alt="Muhammad Amaan, founder and creative lead of Amaanity"/></div><div className="studio-founder-caption"><strong>{b.founderName}</strong><span>Founder & Creative Lead</span><a href={b.linkedinUrl} target="_blank" rel="noreferrer">Meet Amaan on LinkedIn</a></div></div>
  </section>
  <section className="studio-principles studio-container" aria-label="Working with Amaanity">{[
   [MessageCircle,'Direct communication','Work directly with Amaan.'],
   [Layers,'The right team','Specialists chosen for your project.'],
   [FolderCheck,'Ready to use','Organized source files and final exports.'],
  ].map(([Icon,title,text]:any)=><div key={title}><Icon aria-hidden="true" size={24}/><h2>{title}</h2><p>{text}</p></div>)}</section>
  <section id="process" className="studio-process studio-container"><div className="studio-section-heading"><p className="studio-eyebrow">How we work</p><h2>How it works.</h2></div><ProcessFlow steps={content.processSteps}/></section>
  <section id="contact" className="studio-contact studio-container"><div><p className="studio-eyebrow">Start a conversation</p><h2>What are you<br/>working on?</h2><p>Share your idea, references and timeline.</p><button onClick={()=>onOpenBrief()} className="studio-button studio-button--gold">Send a brief</button></div><div className="studio-contact-details"><span>Prefer to talk first?</span><a href={`mailto:${b.email}`}>{b.email}</a><a href={b.whatsappUrl} target="_blank" rel="noreferrer">Message on WhatsApp</a><a href={`tel:${b.phone.replace(/\s/g,'')}`}>{b.phone}</a><p>Working online with clients worldwide</p><div><a href={b.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a><a href={b.instagramUrl} target="_blank" rel="noreferrer">Instagram</a><a href="https://www.youtube.com/@amaanity" target="_blank" rel="noreferrer">YouTube</a></div></div></section>
 </>;
}
