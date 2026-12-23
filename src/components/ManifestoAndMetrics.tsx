import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { DEFAULT_SITE_COPY, STUDIO_METRICS, TRUSTED_SECTORS } from '../data/studioData';
import { StudioMetric } from '../types/studio';

interface ManifestoAndMetricsProps {
  manifestoText?: string;
  metrics?: StudioMetric[];
  sectors?: string[];
}

/** Wide screens drift with the scroll, phones play one entrance, and reduced motion stays still. */
type MotionMode = 'drift' | 'phone' | 'still';
const PHONE_QUERY = '(max-width: 639px)';
const STILL_QUERY = '(prefers-reduced-motion: reduce)';
const readMode = (): MotionMode =>
  window.matchMedia(STILL_QUERY).matches ? 'still' : window.matchMedia(PHONE_QUERY).matches ? 'phone' : 'drift';
function useMotionMode() {
  const [mode, setMode] = useState<MotionMode>(readMode);
  useEffect(() => {
    const queries = [PHONE_QUERY, STILL_QUERY].map(query => window.matchMedia(query));
    const update = () => setMode(readMode());
    update();
    queries.forEach(query => query.addEventListener('change', update));
    return () => queries.forEach(query => query.removeEventListener('change', update));
  }, []);
  return mode;
}

/** Phone entrances: the wide card rises, the two small ones swing in from their own side. */
const PHONE_FROM = [
  { opacity: 0, x: 0, y: 48, rotate: -2.5, scale: 0.94 },
  { opacity: 0, x: -44, y: 24, rotate: -6, scale: 0.94 },
  { opacity: 0, x: 44, y: 24, rotate: 6, scale: 0.94 },
];

/** Phones: wait until a card clears the bottom bar before it plays. */
const PHONE_MARGIN = '0px 0px -120px 0px';

/** The three logo stripes: they grow in, then sway gently. */
const LogoStripes = () => (
  <motion.div className="sm:hidden absolute inset-y-0 right-10 flex items-center gap-2" aria-hidden="true"
    initial="hidden" whileInView="shown" viewport={{ once: true, margin: PHONE_MARGIN }}>
    {['#1C1D1E', '#FFFFFF', '#429AD4'].map((color, i) => (
      <motion.span
        key={color}
        className="block origin-bottom"
        variants={{ hidden: { scaleY: 0, opacity: 0 }, shown: { scaleY: 1, opacity: 1 } }}
        transition={{ type: 'spring', stiffness: 170, damping: 15, delay: 0.3 + i * 0.12 }}
      >
        <span
          className="metric-stripe block w-3.5 rounded-[5px]"
          style={{ backgroundColor: color, height: 58 + i * 17, animationDelay: `${i * 0.28}s` }}
        />
      </motion.span>
    ))}
  </motion.div>
);

const ScrollRevealWord: React.FC<{
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}> = ({ word, range, progress }) => {
  const opacity = useTransform(progress, range, [0.85, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block mr-[0.26em] will-change-transform">
      {word}
    </motion.span>
  );
};

const AnimatedCounter: React.FC<{ target: number; suffix: string; still: boolean; margin: '-40px' | typeof PHONE_MARGIN }> = ({ target, suffix, still, margin }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (still) { node.textContent = String(target); return; }
    if (!isInView) return;
    const started = performance.now();
    let frameId = 0;
    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, now - started) / 1300);
      node.textContent = String(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, still]);

  return (
    <span className="tabular-nums whitespace-nowrap">
      <span ref={ref}>0</span>
      {/^\s*[a-z]/i.test(suffix) ? <span className="text-[0.5em] tracking-[-0.02em]"> {suffix.trim()}</span> : suffix}
    </span>
  );
};

export const ManifestoAndMetrics: React.FC<ManifestoAndMetricsProps> = React.memo(({
  manifestoText = DEFAULT_SITE_COPY.manifestoText,
  metrics = STUDIO_METRICS,
  sectors = TRUSTED_SECTORS,
}) => {
  const mode = useMotionMode();
  const manifestoRef = useRef<HTMLDivElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: rawTextProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 0.9', 'end 0.45'],
  });
  const smoothTextProgress = useSpring(rawTextProgress, {
    stiffness: 120,
    damping: 28,
  });

  const { scrollYProgress: rawCardsProgress } = useScroll({
    target: cardsGridRef,
    offset: ['start end', 'end start'],
  });
  const smoothCardsProgress = useSpring(rawCardsProgress, {
    stiffness: 90,
    damping: 22,
  });

  const { scrollYProgress: marqueeScroll } = useScroll({
    target: marqueeRef,
    offset: ['start end', 'end start'],
  });
  const smoothMarqueeScroll = useSpring(marqueeScroll, {
    stiffness: 95,
    damping: 24,
  });

  const oddColumnY = useTransform(smoothCardsProgress, [0, 1], [42, -48]);
  const evenColumnY = useTransform(smoothCardsProgress, [0, 1], [-18, 62]);
  const oddRotate = useTransform(smoothCardsProgress, [0, 1], [-1.2, 1.2]);
  const evenRotate = useTransform(smoothCardsProgress, [0, 1], [1.2, -1.2]);
  const marqueeDriftX = useTransform(smoothMarqueeScroll, [0, 1], [70, -120]);

  const words = manifestoText.split(' ');

  return (
    <section className="py-10 sm:py-20 bg-transparent overflow-x-clip transition-colors duration-500">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div ref={manifestoRef} className="max-w-5xl py-2 sm:py-4">
          <p className="text-[clamp(1.35rem,3.6vw,2.75rem)] font-light leading-[1.32] tracking-[-0.02em] text-[#1C1D1E] dark:text-white">
            {mode === 'still' ? manifestoText : mode === 'phone' ? words.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                className="inline-block mr-[0.26em]"
                initial={{ opacity: 0.12, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                transition={{ duration: 0.5, delay: index * 0.045, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </motion.span>
            )) : words.map((word, index) => {
              const start = index / words.length;
              const end = Math.min(1, start + 1.8 / words.length);
              return (
                <ScrollRevealWord
                  key={`${word}-${index}`}
                  word={word}
                  range={[start, end]}
                  progress={smoothTextProgress}
                />
              );
            })}
          </p>
        </div>

        {/* Supported studio figures */}
        <div
          ref={cardsGridRef}
          className="mt-8 sm:mt-18 mb-10 sm:mb-24 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5"
        >
          {metrics.map((metric, index) => {
            const isOddCol = index % 2 === 0;
            const lead = index === 0;
            const wide = lead || (index === metrics.length - 1 && index % 2 === 1);
            return (
              <motion.div
                key={`${metric.id}-${mode}`}
                style={mode !== 'drift' ? { backgroundColor: metric.bgHex } : {
                  backgroundColor: metric.bgHex,
                  y: isOddCol ? oddColumnY : evenColumnY,
                  rotate: isOddCol ? oddRotate : evenRotate,
                }}
                initial={mode === 'still' ? false : mode === 'phone' ? PHONE_FROM[lead ? 0 : isOddCol ? 2 : 1] : { opacity: 0, scale: 0.92 }}
                whileInView={mode === 'phone' ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 } : { opacity: 1, scale: 1 }}
                whileTap={mode === 'phone' ? { scale: 0.97 } : undefined}
                whileHover={mode !== 'drift' ? undefined : { scale: 1.03, y: -6, rotate: 0 }}
                viewport={{ once: true, margin: mode === 'phone' ? PHONE_MARGIN : '-40px' }}
                transition={mode !== 'drift' ? { type: 'spring', stiffness: 150, damping: 17, delay: isOddCol && !lead ? 0.1 : 0 } : {
                  opacity: { duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] },
                  scale: { type: 'spring', stiffness: 300, damping: 22 },
                }}
                className={`relative overflow-hidden ${wide ? 'col-span-2 sm:col-span-1' : ''} rounded-[22px] sm:rounded-[30px] p-4 sm:p-8 text-[#1C1D1E] flex flex-col justify-between ${lead ? 'min-h-[190px]' : 'min-h-[176px]'} sm:min-h-[240px] ring-1 ring-inset ring-white/45 will-change-transform shadow-sm hover:shadow-xl transition-shadow duration-300 ${metric.offsetClass}`}
              >
                {lead && mode !== 'drift' && <LogoStripes />}
                <div className={`font-display ${lead ? 'text-[4.6rem]' : 'text-[3.4rem]'} sm:text-[clamp(1.95rem,5.5vw,4.5rem)] font-bold leading-none tracking-[-0.04em]`}>
                  {metric.value ?? <AnimatedCounter target={metric.targetNumber} suffix={metric.suffix} still={mode === 'still'} margin={mode === 'phone' ? PHONE_MARGIN : '-40px'} />}
                </div>

                <div className={lead ? 'max-sm:max-w-[62%]' : undefined}>
                  <div className="h-px w-full bg-black/18 mb-2.5 sm:mb-4" />
                  <div className="text-sm sm:text-base font-bold tracking-tight mb-0.5 sm:mb-1">
                    {metric.label}
                  </div>
                  <p className="text-xs sm:text-sm text-black/75 leading-snug">{metric.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Half-Speed Scroll-Driven Marquee */}
      <div ref={marqueeRef} className="pt-8 sm:pt-12 border-t border-[#DEDEDE] dark:border-white/10">
        <div className="marquee-mask overflow-hidden py-3">
          <motion.div style={{ x: marqueeDriftX }} className="will-change-transform">
            <div className="animate-marquee-right marquee-pausable flex items-center gap-10 sm:gap-14 whitespace-nowrap">
              {[...sectors, ...sectors].map((sector, idx) => (
                <div
                  key={`${sector}-${idx}`}
                  className="flex items-center gap-10 sm:gap-14 font-display text-lg sm:text-xl font-semibold tracking-tight text-[#434445] dark:text-white/75 hover:text-[#1C1D1E] dark:hover:text-white transition-colors duration-300 ease-out"
                >
                  <span>{sector}</span>
                  <span
                    className={idx % 2 === 0 ? 'text-[#F8B033]' : 'text-[#429AD4]'}
                    aria-hidden="true"
                  >
                    /
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});
