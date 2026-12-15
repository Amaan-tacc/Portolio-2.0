import { WorkVisual } from './WorkVisual';
import { useArchiveMotion } from '../lib/useArchiveMotion';
import React, { useRef } from 'react';
import {
  AnimatePresence,
  motion,
  MotionStyle,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  CASE_STUDIES,
  DEFAULT_SITE_COPY,
  NICHE_TABS,
  REEL_GALLERY,
} from '../data/studioData';
import { CaseStudy, NicheId, ReelVisualItem, SiteCopyConfig } from '../types/studio';

interface SelectedWorksProps {
  activeFilter: 'all' | NicheId;
  onFilterChange: (filter: 'all' | NicheId) => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onRequestSimilar: (niche: NicheId) => void;
  projects?: CaseStudy[];
  reelGallery?: ReelVisualItem[];
  copy?: SiteCopyConfig;
  featured?: boolean;
}

interface StackedProjectCardProps {
  study: CaseStudy;
  index: number;
  total: number;
  nextSlotRef: React.RefObject<HTMLDivElement | null> | null;
  ownSlotRef: React.RefObject<HTMLDivElement | null>;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onRequestSimilar: (niche: NicheId) => void;
}

const LegacyStackedProjectCard: React.FC<StackedProjectCardProps> = (props) => {
  const {
  study,
  index,
  total,
  nextSlotRef,
  ownSlotRef,
  onSelectCaseStudy,
  onRequestSimilar,
} = props;
  const isLast = index === total - 1;
  const reducedMotion = useReducedMotion();

  // Measure the NEXT card's non-sticky top marker entering from below over this card.
  // Scrolling up immediately lowers overlapProgress and restores full 100% brightness & scale.
  const { scrollYProgress: overlapProgress } = useScroll({
    target: nextSlotRef ?? ownSlotRef,
    offset: ['start 64%', 'start 110px'],
  });

  const scale = useTransform(overlapProgress, [0, 1], [1, isLast ? 1 : 0.94]);
  const opacity = useTransform(overlapProgress, [0, 0.35, 1], [1, 1, isLast ? 1 : 0.84]);
  const cardY = useTransform(overlapProgress, [0, 1], [0, isLast ? 0 : -12]);
  const blurOpacity=useTransform(overlapProgress,value=>isLast||reducedMotion?0:Math.max(0,Math.min(1,(value-.12)/.88)));
  const sharpOpacity=useTransform(blurOpacity,value=>1-value);
  const imageScale = useTransform(overlapProgress, [0, 1], [1.05, 1]);
  const imageY = useTransform(overlapProgress, [0, 1], [-10, 12]);

  return <StackedCardView {...props} articleStyle={{ scale, opacity, y: cardY }} sharpStyle={{opacity:sharpOpacity}} blurStyle={{opacity:blurOpacity}} imageStyle={{ y: imageY, scale: imageScale }} />;
};

interface StackedCardViewProps extends StackedProjectCardProps {
  articleStyle?: MotionStyle;
  sharpStyle?: MotionStyle;
  blurStyle?: MotionStyle;
  imageStyle?: MotionStyle;
  native?: boolean;
}
const StackedCardView: React.FC<StackedCardViewProps> = ({ study, index, total, ownSlotRef, onSelectCaseStudy, onRequestSimilar, articleStyle, imageStyle, sharpStyle, blurStyle, native = false }) => {
  const layerRef = useRef<HTMLElement>(null);
  const nearViewport = useInView(layerRef, { margin: '150px 0px' });
  return (
    <>
      <div
        ref={ownSlotRef}
        className={`h-0 w-full pointer-events-none ${index > 0 ? 'mt-6 sm:mt-14' : ''}`}
        aria-hidden="true"
        style={native ? { viewTimelineName: `--stack-${index}`, viewTimelineAxis: 'block', height: 1, marginBottom: -1 } as React.CSSProperties : undefined}
      />

      <div
        className="sticky"
        style={{
          top: `${74 + index * 7}px`,
          zIndex: index + 1,
        }}
      >
        <motion.article
          ref={layerRef}
          style={{ ...articleStyle, willChange: nearViewport && index < total - 1 ? "transform" : "auto" }}
          className={`${native && index < total - 1 ? 'native-stack-card ' : ''}group stack-composite rounded-[22px] md:rounded-[40px] bg-white dark:bg-[#1E1F23] border border-black/10 dark:border-white/14 ring-1 ring-inset ring-white/95 dark:ring-white/10 overflow-hidden shadow-[0_22px_55px_-12px_rgba(28,29,30,0.14)] dark:shadow-[0_26px_65px_rgba(0,0,0,0.58)] origin-top will-change-transform hover:border-black/22 dark:hover:border-white/28 transition-colors duration-300`}
        >
          <motion.div className="stack-sharp" style={sharpStyle}>
            <ProjectCardContent study={study} onSelectCaseStudy={onSelectCaseStudy} onRequestSimilar={onRequestSimilar} imageStyle={imageStyle} native={native}/>
          </motion.div>
          {index < total-1 && <motion.div className="stack-blurred" aria-hidden="true" inert style={blurStyle}>
            <ProjectCardContent study={study} onSelectCaseStudy={onSelectCaseStudy} onRequestSimilar={onRequestSimilar}/>
          </motion.div>}
        </motion.article>
      </div>
    </>
  );
};

const ProjectCardContent = ({study,onSelectCaseStudy,onRequestSimilar,imageStyle,native=false}: Pick<StackedCardViewProps,'study'|'onSelectCaseStudy'|'onRequestSimilar'|'imageStyle'|'native'>) => <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[470px]">
            {/* Left Info Column */}
            <div className="lg:col-span-5 p-4 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#68696A] dark:text-white/55 mb-2 sm:mb-3">
                  <span className="tabular-nums text-[#68696A] dark:text-white/60">
                    {study.indexNumber}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: study.accentHex }}
                    aria-hidden="true"
                  />
                  <span className="text-[#1C1D1E] dark:text-white/90">{study.nicheLabel}</span>
                </div>

                <h3 className="font-display text-xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1C1D1E] dark:text-white">
                  {study.title}
                </h3>

                <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#434445] dark:text-white/75 leading-snug max-w-sm">
                  {study.summary}
                </p>
              </div>

              <div className="mt-4 sm:mt-8 pt-3.5 sm:pt-5 border-t border-black/10 dark:border-white/12 space-y-3.5 sm:space-y-5">
                <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    onClick={() => onSelectCaseStudy(study)}
                    aria-label={`View Project: ${study.title}`}
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-[#1C1D1E] dark:bg-white/90 backdrop-blur-xl ring-1 ring-inset ring-white/15 dark:ring-white/45 text-white dark:text-[#1C1D1E] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold hover:bg-[#F8B033] dark:hover:bg-[#F8B033] hover:text-[#1C1D1E] transition-colors duration-350 ease-out cursor-pointer"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => onRequestSimilar(study.niche)}
                    className="text-xs sm:text-sm font-medium text-[#434445] dark:text-white/75 hover:text-[#1C1D1E] dark:hover:text-[#F8B033] border-b border-black/25 dark:border-white/25 hover:border-[#1C1D1E] dark:hover:border-[#F8B033] pb-0.5 transition-colors duration-300 ease-out cursor-pointer"
                  >
                    Discuss your project
                  </button>
                </div>
              </div>
            </div>

            {/* Right Image Column with Gallery Mat Padding */}
            <div className="lg:col-span-7 p-2.5 pt-0 sm:p-4 sm:pt-0 lg:p-5 flex">
              <div
                onClick={() => onSelectCaseStudy(study)}
                role="button" tabIndex={0} aria-label={`Design preview: open ${study.title}`}
                onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelectCaseStudy(study); } }}
                className="relative w-full h-[185px] sm:h-[290px] lg:h-full rounded-[16px] md:rounded-[28px] bg-[#ECECEF] dark:bg-[#111215] border border-black/10 dark:border-white/12 ring-1 ring-inset ring-white/75 dark:ring-white/10 overflow-hidden cursor-pointer shadow-inner"
              >
                <motion.div style={imageStyle} className={`${native ? 'native-stack-image ' : ''}absolute inset-[5%] will-change-transform transition-transform duration-700 ease-out group-hover:scale-[1.025]`}>
                  <WorkVisual src={study.heroImage} sizes="(min-width: 1024px) 55vw, 95vw" alt={`${study.title} — ${study.roleTag}`} />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/5 pointer-events-none" />
              </div>
            </div>

</div>;

const NativeStackedProjectCard: React.FC<StackedProjectCardProps> = props => {
  const timeline = `--stack-${Math.min(props.index + 1, props.total - 1)}`;
  const style = { animationTimeline: timeline, animationRange: 'cover 36% cover calc(100% - 110px)', '--stack-timeline':timeline } as MotionStyle;
  return <StackedCardView {...props} native articleStyle={style} imageStyle={style} />;
};

export const SelectedWorks: React.FC<SelectedWorksProps> = React.memo(({
  activeFilter,
  onFilterChange,
  onSelectCaseStudy,
  onRequestSimilar,
  projects = CASE_STUDIES,
  reelGallery = REEL_GALLERY,
  copy = DEFAULT_SITE_COPY,
  featured = false,
}) => {
  const reducedMotion = useReducedMotion();
  const nativeStack = !reducedMotion && !(import.meta.env.DEV && new URLSearchParams(location.search).has('legacy')) && typeof CSS !== 'undefined' && CSS.supports('animation-timeline', '--stack-0') && CSS.supports('timeline-scope', '--stack-0') && CSS.supports('animation-range', 'cover 36% cover calc(100% - 110px)');
  const StackedProjectCard = nativeStack ? NativeStackedProjectCard : LegacyStackedProjectCard;
  const reelSectionRef = useRef<HTMLElement>(null);

  const filteredStudies = React.useMemo(
    () =>
      activeFilter === 'all'
        ? featured ? projects.slice(0,4) : projects
        : projects.filter((item) => item.niche === activeFilter),
    [activeFilter, projects, featured]
  );

  const [page, setPage] = React.useState(0);
  React.useEffect(() => setPage(0), [activeFilter]);
  const pageCount = Math.max(1, Math.ceil(filteredStudies.length / 6));
  const currentPage = Math.min(page, pageCount - 1);
  const visibleStudies = React.useMemo(() => filteredStudies.slice(currentPage * 6, currentPage * 6 + 6), [filteredStudies, currentPage]);
  const turnPage = (next: number) => {
    setPage(Math.max(0, Math.min(pageCount - 1, next)));
    document.getElementById('work')?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
  };

  const slotRefs = React.useMemo(
    () => visibleStudies.map(() => React.createRef<HTMLDivElement>()),
    [visibleStudies]
  );

  const stripRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const archive = useArchiveMotion(stripRef, trackRef, reelGallery);
  const drag = useRef({ active: false, start: 0, left: 0, moved: false });
  const { scrollYProgress: reelScroll } = useScroll({
    target: reelSectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothReelScroll = useSpring(reelScroll, { stiffness: 100, damping: 24 });
  const reelShiftX = useTransform(smoothReelScroll, [0, 1], [-100, 100]);


  const scrollArchive = (direction: number) => {
    const el = stripRef.current;
    archive.pause(1800);
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.65, behavior: 'smooth' });
  };

  const handleOpenById = (studyId: string) => {
    const match = projects.find((c) => c.id === studyId) ?? projects[0];
    if (match) onSelectCaseStudy(match);
  };

  return (
    <>
      <section
        id="work"
        style={nativeStack ? { timelineScope: slotRefs.map((_, index) => `--stack-${index}`).join(', ') } as React.CSSProperties : undefined}
        className="scroll-mt-20 sm:scroll-mt-24 relative overflow-clip py-12 sm:py-22 studio-work-band text-[#1C1D1E] dark:text-white rounded-[26px] md:rounded-[52px] mx-2 sm:mx-4 border border-black/12 dark:border-white/14 ring-1 ring-inset ring-white/90 dark:ring-white/10 transition-colors duration-500"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#F8B033]/75 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 studio-work-band-dots opacity-85 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 studio-grain-texture opacity-[0.05] dark:opacity-[0.09] mix-blend-overlay pointer-events-none"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-3.5 sm:px-8">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-black/10 dark:border-white/12">
            <div className="shrink-0">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1D6FA5] dark:text-[#F8B033] mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#429AD4]" aria-hidden="true" />
                <span>{copy.workEyebrow}</span>
              </div>
              <h2 className="font-display text-[clamp(1.85rem,4.2vw,3.9rem)] font-bold leading-[1.0] tracking-[-0.038em] text-balance">
                {copy.workHeading}
              </h2>
            </div>

            {!featured && <div
              role="tablist"
              aria-label="Filter projects by specialty"
              className="flex flex-nowrap items-center gap-4 sm:gap-5 xl:gap-4 2xl:gap-5 overflow-x-auto max-w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-0.5 shrink-0"
            >
              {NICHE_TABS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => onFilterChange(tab.id)}
                    className={`relative shrink-0 text-xs sm:text-sm font-medium pb-2 transition-colors duration-300 ease-out cursor-pointer whitespace-nowrap ${
                      active
                        ? 'text-[#1C1D1E] dark:text-white'
                        : 'text-[#68696A] dark:text-white/55 hover:text-[#1C1D1E] dark:hover:text-white'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {active && (
                      <motion.span
                        layoutId="niche-tab-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#F8B033]"
                      />
                    )}
                  </button>
                );
              })}
            </div>}
            {featured && <a href="/work/" className="studio-button">Explore all projects</a>}
          </div>

          <div className="mt-7 sm:mt-10 pb-4 sm:pb-6">
            <AnimatePresence>
              {visibleStudies.map((study, index) => {
                const nextSlot = index + 1 < slotRefs.length ? slotRefs[index + 1] : null;
                return (
                  <StackedProjectCard
                    key={study.id}
                    study={study}
                    index={index}
                    total={visibleStudies.length}
                    ownSlotRef={slotRefs[index]}
                    nextSlotRef={nextSlot}
                    onSelectCaseStudy={onSelectCaseStudy}
                    onRequestSimilar={onRequestSimilar}
                  />
                );
              })}
            </AnimatePresence>
          </div>
          {!featured && <nav aria-label="Project pages" className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-black/10 dark:border-white/15">
            <p className="text-sm text-[#68696A] dark:text-white/65" aria-live="polite">{filteredStudies.length ? currentPage * 6 + 1 : 0}–{Math.min((currentPage + 1) * 6, filteredStudies.length)} of {filteredStudies.length} projects</p>
            {pageCount > 1 && <div className="flex gap-3">
              <button type="button" disabled={currentPage === 0} onClick={() => turnPage(currentPage - 1)} className="rounded-full border border-current px-5 py-2.5 text-sm disabled:opacity-30 disabled:cursor-default hover:enabled:bg-[#F8B033] hover:enabled:text-[#1C1D1E] transition-colors cursor-pointer">Previous</button>
              <button type="button" disabled={currentPage >= pageCount - 1} onClick={() => turnPage(currentPage + 1)} className="rounded-full border border-current px-5 py-2.5 text-sm disabled:opacity-30 disabled:cursor-default hover:enabled:bg-[#F8B033] hover:enabled:text-[#1C1D1E] transition-colors cursor-pointer">Next projects</button>
            </div>}
          </nav>}
        </div>
      </section>

      {/* Scroll-Parallax Archive Strip with Framed Glass Cards */}
      <section
        ref={reelSectionRef}
        className="py-12 sm:py-20 bg-transparent overflow-hidden transition-colors duration-500"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#68696A] dark:text-white/50 mb-1">
              {copy.reelEyebrow}
            </div>
            <h3 className="font-display text-xl sm:text-3xl font-bold tracking-tight text-[#1C1D1E] dark:text-white">
              {copy.reelHeading}
            </h3>
          </div>
          <span className="text-xs font-medium text-[#68696A] dark:text-white/55">
            {copy.reelSubtext}
          </span>
        </div>

        <div className="marquee-mask overflow-hidden py-3">
          <motion.div style={{ x: reelShiftX }} className="will-change-transform">
        <div ref={stripRef} data-lenis-prevent role="region" aria-label="Project image gallery" tabIndex={0}
          onKeyDown={e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); scrollArchive(e.key === 'ArrowRight' ? 1 : -1); } }}
          onPointerEnter={e => { if (e.pointerType === 'mouse') archive.hover(true); }}
          onFocusCapture={e => { archive.focus((e.target as HTMLElement).matches(':focus-visible')); }}
          onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) archive.focus(false); }}
          onWheel={() => { archive.pause(1800); }}
          onPointerDown={e => { archive.pause(60000); if (e.pointerType !== 'mouse' || e.button !== 0) return; drag.current = {active: true, start: e.clientX, left: e.currentTarget.scrollLeft, moved: false}; }}
          onPointerMove={e => { const d = drag.current; if (!d.active) return; const delta = e.clientX - d.start; if (Math.abs(delta) > 6) { d.moved = true; e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.scrollLeft = d.left - delta; } }}
          onPointerUp={e => { archive.pause(1800); drag.current.active = false; if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId); }}
          onPointerCancel={() => { archive.pause(1800); drag.current.active = false; }}
          onPointerLeave={() => { archive.hover(false); if (drag.current.active) archive.pause(1800); drag.current.active = false; }}
          onClickCapture={e => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}
          className="archive-scroll overflow-x-auto cursor-grab active:cursor-grabbing select-none">
            <div ref={trackRef} className="flex w-max items-stretch gap-3.5 sm:gap-5">
              {[...reelGallery, ...reelGallery].map((item, idx) => (
                <motion.button
                  key={`${item.id}-${idx}`}
                  aria-hidden={idx>=reelGallery.length?true:undefined}
                  tabIndex={idx>=reelGallery.length?-1:0}
                  type="button"
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  onClick={() => handleOpenById(item.caseStudyId)}
                  className="group relative shrink-0 w-[200px] sm:w-[330px] h-[165px] sm:h-[250px] p-2 sm:p-2.5 rounded-[20px] sm:rounded-[28px] bg-white/55 dark:bg-white/[0.06] backdrop-blur-2xl border border-black/8 dark:border-white/14 ring-1 ring-inset ring-white/45 dark:ring-white/10 shadow-sm hover:shadow-xl cursor-pointer text-left will-change-transform"
                >
                  <div className="relative w-full h-full rounded-[14px] sm:rounded-[20px] overflow-hidden bg-[#141518]">
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.025]">
                      <WorkVisual src={item.image} sizes="(min-width: 640px) 330px, 200px" alt={item.title} thumbnail />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-85 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl bg-black/40 backdrop-blur-xl ring-1 ring-inset ring-white/18 px-3 py-1.5 sm:py-2 text-white transition-transform duration-300 group-hover:-translate-y-0.5">
                      <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#F8B033] font-semibold">
                        {item.nicheLabel}
                      </div>
                      <div className="text-xs sm:text-sm font-bold tracking-tight mt-0.5 truncate">
                        {item.title}
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
        </div>
          </motion.div>
        </div>
      </section>
    </>
  );
});
