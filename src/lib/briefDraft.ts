import type { ProjectBriefForm } from '../types/studio';
const fields=['name','email','organization','timeline','budget','customBudget','details'] as const;
const niches=new Set(['brand-identity','ui-ux','books-educational','print-packaging','game-assets','illustration']);
/** Local drafts are untrusted and may come from an older form version. */
export function restoreBriefDraft(raw:string|null,fallback:ProjectBriefForm):ProjectBriefForm {
 const clean={...fallback,niches:[...fallback.niches]};
 if(!raw)return clean;
 try{const saved=JSON.parse(raw);if(!saved||typeof saved!=='object'||Array.isArray(saved))return clean;
 for(const field of fields)if(typeof saved[field]==='string')clean[field]=saved[field].slice(0,field==='details'?8000:254);
 if(Array.isArray(saved.niches))clean.niches=[...new Set(saved.niches.filter((id:unknown)=>typeof id==='string'&&niches.has(id)))] as ProjectBriefForm['niches'];
 }catch{/* A damaged draft must never prevent opening the contact form. */}
 return clean;
}
export function briefPayloadFits(payload:{name:string;email:string;brief:string}) {
 const bytes=(value:string)=>new TextEncoder().encode(value).length;
 return bytes(payload.name)<=150&&bytes(payload.email)<=254&&bytes(payload.brief)<=12000&&bytes(JSON.stringify(payload))<=16000;
}
