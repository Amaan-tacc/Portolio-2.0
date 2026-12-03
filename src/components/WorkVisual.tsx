import React from 'react';
import { responsiveImage } from '../lib/responsiveImage';
import presentations from '../data/workPresentations.json';

type Presentation = { kind: string; label?: string };
const library: Record<string, Presentation> = presentations;

/** Every placement uses the same 3:2 stage and 8% artwork safe area. */
export function WorkVisual({ src, alt, sizes, className = '', thumbnail = false, priority=false }: {
  src: string; alt: string; sizes: string; className?: string; thumbnail?: boolean; priority?:boolean;
}) {
  const path = src.replace(/^https:\/\/(?:www\.)?amaanity\.com(?=\/)/, '');
  const kind = library[path]?.kind || 'photo';
  return (
    <div className={`work-visual work-visual--${kind} ${thumbnail ? 'work-visual--thumb' : ''} ${className}`}>
      <div className="work-canvas"><div className="work-visual-object">
        {kind === 'browser' && <div className="work-browser-chrome" aria-hidden="true"><i /><i /><i /><span>Design preview</span></div>}
        <img src={src} {...responsiveImage(src, sizes)} alt={alt} loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} draggable={false} />
      </div></div>
    </div>
  );
}
