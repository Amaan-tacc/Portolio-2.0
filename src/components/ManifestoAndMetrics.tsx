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

/** Stacked cards and wrapped text need still positions; the drifting version is for wide screens only. */
const CALM_QUERY = '(max-width: 639px), (prefers-reduced-motion: reduce)';
function useCalmMotion() {
  const [calm, setCalm] = useState(() => window.matchMedia(CALM_QUERY).matches);
  useEffect(() => {
    const query = window.matchMedia(CALM_QUERY);
    const update = () => setCalm(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return calm;
}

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

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView) return;
    let frame = 0;
    let frameId = 0;
    let lastCount = -1;
    const totalFrames = 64; // Half-speed smooth count up
    const step = () => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      const nextCount = Math.round(target * progress);
      if (nextCount !== lastCount && ref.current) {
        ref.current.textContent = `${nextCount}${suffix}`;
        lastCount = nextCount;
      }
      if (frame < totalFrames) {
        frameId = requestAnimationFrame(step);
      } else {
        if (ref.current) ref.current.textContent = `${target}${suffix}`;
      }
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  );
};

export const ManifestoAndMetrics: React.FC<ManifestoAndMetricsProps> = React.memo(({
  manifestoText = DEFAULT_SITE_COPY.manifestoText,
  metrics = STUDIO_METRICS,
  sectors = TRUSTED_SECTORS,
}) => {
  const calm = useCalmMotion();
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
            {calm ? manifestoText : words.map((word, index) => {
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
          className="mt-8 sm:mt-18 mb-10 sm:mb-24 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5"
        >
          {metrics.map((metric, index) => {
            const isOddCol = index % 2 === 0;
            return (
              <motion.div
                key={`${metric.id}-${calm ? 'calm' : 'drift'}`}
                style={calm ? { backgroundColor: metric.bgHex } : {
                  backgroundColor: metric.bgHex,
                  y: isOddCol ? oddColumnY : evenColumnY,
                  rotate: isOddCol ? oddRotate : evenRotate,
                }}
                initial={calm ? { opacity: 0, y: 14 } : { opacity: 0, scale: 0.92 }}
                whileInView={calm ? { opacity: 1, y: 0 } : { opacity: 1, scale: 1 }}
                whileHover={calm ? undefined : { scale: 1.03, y: -6, rotate: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={calm ? { duration: 0.5, ease: [0.16, 1, 0.3, 1] } : {
                  opacity: { duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] },
                  scale: { type: 'spring', stiffness: 300, damping: 22 },
                }}
                className={`rounded-[22px] sm:rounded-[30px] p-4 sm:p-8 text-[#1C1D1E] flex flex-col justify-between min-h-[155px] sm:min-h-[240px] ring-1 ring-inset ring-white/45 will-change-transform shadow-sm hover:shadow-xl transition-shadow duration-300 ${metric.offsetClass}`}
              >
                <div className="font-display text-[clamp(1.95rem,5.5vw,4.5rem)] font-bold leading-none tracking-[-0.04em]">
                  {metric.value ?? <AnimatedCounter target={metric.targetNumber} suffix={metric.suffix} />}
                </div>

                <div>
                  <div className="h-px w-full bg-black/18 mb-2.5 sm:mb-4" />
                  <div className="text-xs sm:text-base font-bold tracking-tight mb-0.5 sm:mb-1">
                    {metric.label}
                  </div>
                  <p className="text-[11px] sm:text-sm text-black/75 leading-snug">{metric.detail}</p>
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
