import { useEffect, useState } from 'react';

export function routeLocation() {
  return { pathname: window.location.pathname.replace(/\/+$/, '') || '/', search:window.location.search, hash:window.location.hash };
}
export function navigateTo(href: string, replace = false) {
  const url = new URL(href, location.href);
  history.replaceState({...history.state, studioScroll:scrollY}, '', location.href);
  history[replace ? 'replaceState' : 'pushState']({studioScroll:0}, '', url.pathname+url.search+url.hash);
  window.dispatchEvent(new Event('studio:navigate'));
}
export function useStudioRouter() {
  const [route,setRoute] = useState(routeLocation);
  useEffect(() => {
    const update = () => setRoute(routeLocation());
    const click = (event: MouseEvent) => {
      if(event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const a=(event.target as Element)?.closest<HTMLAnchorElement>('a[href]');
      if(!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const raw=a.getAttribute('href')!;
      if(raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:')) return;
      const url=new URL(a.href);
      if(url.origin !== location.origin || url.pathname.startsWith('/assets/') || url.pathname.startsWith('/api/')) return;
      event.preventDefault(); navigateTo(url.pathname+url.search+url.hash);
    };
    const loaders:Record<string,()=>Promise<unknown>>={'/':()=>import('../pages/HomePage'),'/work':()=>import('../pages/WorkPage'),'/studio':()=>import('../pages/StudioPage'),'/about':()=>import('../pages/AboutEntityPage'),'/contact':()=>import('../pages/ContactPage'),'/journal':()=>import('../pages/JournalPage'),'/terms':()=>import('../pages/TermsPage')};
    const warmed=new Set<string>();
    const prefetch=(event:Event)=>{const anchor=(event.target as Element)?.closest<HTMLAnchorElement>('a[href]');if(!anchor||anchor.origin!==location.origin)return;const pathname=anchor.pathname.replace(/\/+$/,'')||'/';const key=pathname.startsWith('/work/')?'/project':pathname.startsWith('/services/')?'/service':pathname.startsWith('/journal/')?'/article':pathname;if(warmed.has(key))return;const loader=key==='/project'?()=>import('../pages/ProjectPage'):key==='/service'?()=>import('../pages/ServicePage'):key==='/article'?()=>import('../pages/JournalPage'):loaders[key];if(loader){warmed.add(key);loader().catch(()=>warmed.delete(key));}};
    document.addEventListener('pointerover',prefetch,{passive:true});document.addEventListener('focusin',prefetch);
    history.scrollRestoration='manual';
    window.addEventListener('popstate',update); window.addEventListener('studio:navigate',update);
    document.addEventListener('click',click);
    return () => {document.removeEventListener('pointerover',prefetch);document.removeEventListener('focusin',prefetch);window.removeEventListener('popstate',update);window.removeEventListener('studio:navigate',update);document.removeEventListener('click',click);};
  },[]);
  return route;
}

export const projectHref=(id:string,category?:string) => `/work/${encodeURIComponent(id)}/`+(category?'?category='+encodeURIComponent(category):'');
export const categoryHref=(id:string) => id==='all' ? '/work/' : `/work/?category=${encodeURIComponent(id)}`;
