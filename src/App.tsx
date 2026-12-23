/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { Navbar } from './components/Navbar';
import { MobileDock } from './components/MobileDock';
import { FooterCTA } from './components/FooterCTA';
const HomePage=lazy(()=>import('./pages/HomePage'));
const WorkPage=lazy(()=>import('./pages/WorkPage'));
const ProjectPage=lazy(()=>import('./pages/ProjectPage'));
const AboutPage=lazy(()=>import('./pages/StudioPage'));
const ContactPage=lazy(()=>import('./pages/ContactPage'));
const ServicePage=lazy(()=>import('./pages/ServicePage'));
const JournalPage=lazy(()=>import('./pages/JournalPage').then(m=>({default:m.JournalPage})));
const ArticlePage=lazy(()=>import('./pages/JournalPage').then(m=>({default:m.ArticlePage})));
const TermsPage=lazy(()=>import('./pages/TermsPage'));
const PrivacyPage=lazy(()=>import('./pages/PrivacyPage'));
const NotFoundPage=lazy(()=>import('./pages/StudioPages').then(m=>({default:m.NotFoundPage})));
import { navigateTo, projectHref, useStudioRouter } from './lib/studioRouter';
const GuidedBriefModal = lazy(() => import('./components/GuidedBriefModal').then(m => ({ default: m.GuidedBriefModal })));
const ShowreelModal = lazy(() => import('./components/ShowreelModal').then(m => ({ default: m.ShowreelModal })));
const AdminPortal = lazy(() => import('./components/AdminPortal').then(m => ({ default: m.AdminPortal })));
import { ErrorBoundary } from './components/ErrorBoundary';
import { CASE_STUDIES, DEFAULT_SITE_CONTENT } from './data/studioData';
import { servicePageForPath } from './data/servicePages';
import { articleForPath } from './data/articles';
import { DEFAULT_SHARE_IMAGE, pageMeta } from './data/routeMeta';
import { registerStudioTools } from './lib/webmcp';
import { WhatsAppButton } from './components/WhatsAppButton';
import { listenForVisitorActions, trackAction, trackPage } from './lib/visitorTracking';
import { CaseStudy, NicheId, SiteContentBundle } from './types/studio';

const THEME_STORAGE_KEY = 'amaanity_theme_mode';

function safeDecode(value:string) {try{return decodeURIComponent(value);}catch{return '';}}
function useOpened(open: boolean) {
  const [opened, setOpened] = useState(open);
  useEffect(() => { if (open) setOpened(true); }, [open]);
  return open || opened;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
  });

  const route=useStudioRouter();
  useEffect(()=>registerStudioTools(),[]);
  const isAdminRoute=route.pathname==='/admin'||route.hash==='#/admin';
  useEffect(()=>{if(!isAdminRoute)trackPage(route.pathname);},[route.pathname,isAdminRoute]);
  useEffect(()=>isAdminRoute?undefined:listenForVisitorActions(),[isAdminRoute]);
  const [siteContent, setSiteContent] = useState<SiteContentBundle>(DEFAULT_SITE_CONTENT);
  const [projects, setProjects] = useState<CaseStudy[]>(CASE_STUDIES);

  const setSelectedCaseStudy=useCallback((study:CaseStudy)=>navigateTo(projectHref(study.id)),[]);
  const [briefOpen, setBriefOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [prefilledNiche, setPrefilledNiche] = useState<NicheId | null>(null);
  const briefMounted = useOpened(briefOpen);
  const reelMounted = useOpened(showreelOpen);
  const closeBrief = useCallback(() => setBriefOpen(false), []);
  const closeReel = useCallback(() => setShowreelOpen(false), []);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [isDark]);

  useLayoutEffect(()=>{
    setBriefOpen(false);setShowreelOpen(false);
    const saved=history.state?.studioScroll||0;
    const restore=()=>{lenisRef.current?.resize();window.scrollTo({top:saved,behavior:'instant'});lenisRef.current?.scrollTo(saved,{immediate:true});};
    restore();document.getElementById('main-content')?.focus({preventScroll:true});
    const root=document.getElementById('main-content');
    const observer=new MutationObserver(()=>{if(root&&!root.querySelector('.page-loading')){requestAnimationFrame(restore);observer.disconnect();}});
    if(root?.querySelector('.page-loading'))observer.observe(root,{childList:true,subtree:true});
    return()=>observer.disconnect();
  },[route.pathname,route.search]);

  useEffect(()=>{
    // Preserve old incoming section links by sending them to their new home.
    const old:Record<string,string>={'#work':'/work/','#specialties':'/work/#capabilities','#about':'/studio/','#reviews':'/#reviews','#contact':'/studio/#contact'};
    if(route.pathname==='/'&&route.hash&&old[route.hash]&&route.hash!=='#reviews')navigateTo(old[route.hash],true);
  },[route.pathname,route.hash]);

  useEffect(()=>{
    const aliases:Record<string,string>={'/services':'/work/#capabilities','/about':'/studio/'};
    if(aliases[route.pathname])navigateTo(aliases[route.pathname],true);
  },[route.pathname]);

  useEffect(()=>{
    const meta=pageMeta(route.pathname,projects);
    document.querySelector('meta[name="robots"]')?.setAttribute('content',meta?'index,follow,max-image-preview:large':'noindex,follow');
    document.title=meta?.title||'Page not found | Amaanity';
    const description=meta?.description||'This page is not available.';
    document.querySelector('meta[name="description"]')?.setAttribute('content',description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content',description);
    const url='https://amaanity.com'+(route.pathname==='/'?'/':route.pathname+'/');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href',url);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content',url);
    document.querySelector('meta[property="og:image"]')?.setAttribute('content',new URL(meta?.image||DEFAULT_SHARE_IMAGE,'https://amaanity.com').href);
  },[route.pathname,projects]);

  useEffect(()=>{
    if(!route.hash || route.hash==='#/admin')return;
    const scrollTarget=()=>{
      const node=document.getElementById(route.hash.slice(1));
      if(!node)return;
      requestAnimationFrame(()=>{lenisRef.current?.resize();lenisRef.current?.scrollTo(node,{immediate:true,offset:-100});if(!lenisRef.current)node.scrollIntoView();});
      observer.disconnect();
    };
    const observer=new MutationObserver(scrollTarget);
    observer.observe(document.getElementById('root')!,{childList:true,subtree:true});scrollTarget();
    return()=>observer.disconnect();
  },[route.pathname,route.hash]);
  // Verify Firestore connection and subscribe to live CMS documents
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    const load = () => {
      import('./lib/studioCms').then(cms => {
        if (disposed) return;
        const a = cms.subscribeToSiteContent(setSiteContent);
        const b = cms.subscribeToProjects(setProjects);
        cleanup = () => { a(); b(); };
      }).catch(error => console.warn('Using bundled studio content.', error));
    };
    // Keep SDK parsing out of the initial reveal; live CMS subscriptions are unchanged.
    let timer = 0;
    const schedule = () => { timer = window.setTimeout(load, isAdminRoute ? 0 : 2500); };
    if (isAdminRoute || document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => { disposed = true; window.removeEventListener('load', schedule); window.clearTimeout(timer); cleanup(); };
  }, [isAdminRoute]);

  // CSS effects keep their exact styling/timing; invisible loops need no GPU work.
  useEffect(() => {
    if (isAdminRoute) return;
    const elements = document.querySelectorAll<HTMLElement>('.animate-marquee-left, .animate-marquee-right, .animate-ping');
    const visibility = new Map<Element, boolean>();
    const sync = () => visibility.forEach((visible,el) => {
      (el as HTMLElement).dataset.animationVisible = String(!document.hidden && visible);
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => visibility.set(entry.target, entry.isIntersecting));
      sync();
    }, { rootMargin: '150px' });
    elements.forEach(el => observer.observe(el));
    const mutation=new MutationObserver(()=>{
      document.querySelectorAll<HTMLElement>('.animate-marquee-left, .animate-marquee-right, .animate-ping').forEach(el=>{if(!visibility.has(el)){visibility.set(el,false);observer.observe(el);}});
      visibility.forEach((_,el)=>{if(!el.isConnected){observer.unobserve(el);visibility.delete(el);}});
    });
    mutation.observe(document.getElementById('root')!,{childList:true,subtree:true});
    document.addEventListener('visibilitychange', sync);
    return () => { mutation.disconnect(); observer.disconnect(); document.removeEventListener('visibilitychange', sync); };
  }, [isAdminRoute]);

  // Smooth inertial momentum scrolling on the public portfolio only
  useEffect(() => {
    if (isAdminRoute) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.082,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    let rafId = 0, previous = 0, clock = 0;
    let advancing = false;
    const wake = () => {
      if (!rafId && !advancing && !document.hidden && !lenis.isStopped) rafId = window.requestAnimationFrame(raf);
    };
    const raf = (time: number) => {
      rafId = 0;
      // A logical clock avoids a large time jump on the first frame after idle.
      clock += previous ? time - previous : 1000 / 60;
      previous = time;
      advancing = true;
      lenis.raf(clock);
      advancing = false;
      if (lenis.isScrolling === 'smooth') wake();
      else previous = 0;
    };
    const virtualScrollCleanup = lenis.on('virtual-scroll', wake);
    const scrollCleanup = lenis.on('scroll', wake);
    const visibility = () => {
      if (document.hidden) { cancelAnimationFrame(rafId); rafId = 0; previous = 0; }
      else wake();
    };
    document.addEventListener('visibilitychange', visibility);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash) return;
      e.preventDefault();
      if (hash === '#' || hash === '#hero-top') {
        lenis.scrollTo(0, { duration: 1.15 });
        wake();
        return;
      }
      const section = document.querySelector(hash);
      if (section instanceof HTMLElement) {
        lenis.scrollTo(section, { offset: -84, duration: 1.15 });
        wake();
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      virtualScrollCleanup(); scrollCleanup();
      document.removeEventListener('visibilitychange', visibility);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isAdminRoute]);

  // Pause background inertial scroll when overlays are open
  useEffect(() => {
    const hasModal = briefOpen || showreelOpen;
    if (hasModal) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [briefOpen, showreelOpen]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const handleOpenBrief = useCallback((niche?: NicheId) => {
    setPrefilledNiche(niche && niche !== 'ui-ux' ? niche : null);
    setBriefOpen(true);
    trackAction('brief_open');
  }, []);
  const openBrief = useCallback(() => handleOpenBrief(), [handleOpenBrief]);
  const openReel = useCallback(() => { setShowreelOpen(true); trackAction('video'); }, []);
  const toggleTheme = useCallback(() => setIsDark(previous => !previous), []);

  const navigateHome=()=>navigateTo('/');
  const refinedContent=siteContent;
  const pageProps={projects,content:refinedContent,onOpenBrief:handleOpenBrief,onOpenReel:openReel,onSelectProject:setSelectedCaseStudy,search:route.search};
  const page=route.pathname==='/'?<HomePage {...pageProps}/>:route.pathname==='/work'?<WorkPage {...pageProps}/>:servicePageForPath(route.pathname)?<ServicePage {...pageProps}/>:route.pathname.startsWith('/work/')?<ProjectPage {...pageProps} projectId={safeDecode(route.pathname.slice(6))}/>:route.pathname==='/studio'?<AboutPage {...pageProps}/>:route.pathname==='/contact'?<ContactPage {...pageProps}/>:route.pathname==='/journal'?<JournalPage/>:articleForPath(route.pathname)?<ArticlePage/>:route.pathname==='/terms'?<TermsPage/>:route.pathname==='/privacy'?<PrivacyPage/>:route.pathname==='/services'?<div className="page-loading" role="status">Opening the studio...</div>:<NotFoundPage/>;

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        {isAdminRoute ? (
          <Suspense fallback={<div className="p-8">Loading studio…</div>}><AdminPortal
            isDark={isDark}
            onToggleDark={toggleTheme}
            siteContent={siteContent}
            projects={projects}
            onNavigateHome={navigateHome}
          /></Suspense>
        ) : (
          <div className="relative min-h-screen studio-canvas-bg text-[#1C1D1E] dark:text-white selection:bg-[#F8B033] selection:text-[#1C1D1E] transition-colors duration-500">
            {/* Global Textured Dot-Grid & Matte Film Grain Overlays */}
            <div
              aria-hidden="true"
              className="fixed inset-0 studio-dot-texture opacity-70 dark:opacity-80 pointer-events-none z-0"
            />
            <div
              aria-hidden="true"
              className="fixed inset-0 studio-grain-texture opacity-[0.07] dark:opacity-[0.11] mix-blend-overlay pointer-events-none z-0"
            />

            {/* Slow, fluid top reading progress bar */}
            <motion.div
              style={{ scaleX }}
              className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#F8B033] via-[#F8B033] to-[#429AD4] origin-left z-50 pointer-events-none"
            />

            <div className="relative z-10">
              <a className="skip-link" href="#main-content">Skip to content</a>
              <Navbar
                currentPath={route.pathname}
                isDark={isDark}
                onToggleDark={toggleTheme}
                onOpenBrief={openBrief}
                brand={siteContent.brand}
              />

              <main id="main-content" tabIndex={-1}>
                <Suspense fallback={<div className="page-loading" role="status">Loading the studio…</div>}>
                  <motion.div key={route.pathname} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:.25,ease:[.16,1,.3,1]}}>{page}</motion.div>
                </Suspense>
              </main>

              <FooterCTA
                compact={route.pathname === "/studio"}
                onOpenBrief={handleOpenBrief}
                brand={siteContent.brand}
                copy={refinedContent.copy}
              />
            </div>

            <WhatsAppButton href={siteContent.brand.whatsappUrl} />
            <MobileDock
              whatsappUrl={siteContent.brand.whatsappUrl}
              currentPath={route.pathname}
              isDark={isDark}
              onToggleDark={toggleTheme}
              onOpenBrief={openBrief}
            />

            <Suspense fallback={null}>
            {reelMounted && <ShowreelModal
              isOpen={showreelOpen}
              onClose={closeReel}
              onStartProject={handleOpenBrief}
              brand={siteContent.brand}
              services={siteContent.services}
            />}

            </Suspense>
            <Suspense fallback={null}>
            </Suspense>
            <Suspense fallback={null}>
            {briefMounted && <GuidedBriefModal
              isOpen={briefOpen}
              prefilledNiche={prefilledNiche}
              onClose={closeBrief}
              brand={siteContent.brand}
              services={siteContent.services}
            />}
            </Suspense>
          </div>
        )}
      </MotionConfig>
    </ErrorBoundary>
  );
}
