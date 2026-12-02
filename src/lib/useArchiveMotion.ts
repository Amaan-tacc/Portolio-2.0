import { RefObject, useEffect, useMemo, useRef } from 'react';

type Controls = { pause(ms: number): void; hover(active: boolean): void; focus(active: boolean): void };

/** Keep automatic travel on the compositor; native scrolling still handles user input. */
export function useArchiveMotion(stripRef: RefObject<HTMLDivElement | null>, trackRef: RefObject<HTMLDivElement | null>, revision: unknown) {
  const controls = useRef<Controls | null>(null);
  useEffect(() => {
    const strip = stripRef.current, track = trackRef.current;
    if (!strip || !track) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let animation: Animation | null = null;
    let cycle = 0, visible = false, manual = true, until = 0, keyboard = false, hovered = false;
    let timer = 0, rateFrame = 0, rate = 1;
    const duration = 44000;
    const modulo = (value: number) => cycle ? ((value % cycle) + cycle) % cycle : 0;
    const position = () => modulo(strip.scrollLeft + (!manual && animation ? Number(animation.currentTime || 0) / duration * cycle : 0));
    const capture = () => {
      if (manual || !animation) return;
      const left = position();
      animation.pause(); animation.currentTime = 0;
      strip.scrollLeft = left;
      manual = true;
    };
    const sync = () => {
      clearTimeout(timer);
      if (!animation || !cycle) return;
      if (!visible || document.hidden || reduced.matches || keyboard) {
        animation.pause();
        return;
      }
      const remaining = until - performance.now();
      if (remaining > 0) { timer = window.setTimeout(sync, remaining + 1); return; }
      if (manual) {
        const left = modulo(strip.scrollLeft);
        strip.scrollLeft = 0;
        animation.currentTime = left / cycle * duration;
        manual = false;
      }
      animation.play();
    };
    const pause = (ms: number) => { capture(); until = performance.now() + ms; sync(); };
    const easeRate = () => {
      cancelAnimationFrame(rateFrame);
      let last = performance.now();
      const tick = (now: number) => {
        const target = hovered ? 0.4 : 1;
        rate = target + (rate - target) * Math.exp(-Math.min(now - last, 50) / 280);
        last = now;
        animation?.updatePlaybackRate(rate);
        if (Math.abs(rate - target) > 0.001 && visible && !document.hidden) rateFrame = requestAnimationFrame(tick);
        else { rate = target; animation?.updatePlaybackRate(rate); }
      };
      rateFrame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      const left = position();
      animation?.cancel();
      cycle = (track.scrollWidth + (parseFloat(getComputedStyle(track).columnGap) || 0)) / 2;
      animation = track.animate([{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(${-cycle}px,0,0)` }], { duration, iterations: Infinity, easing: 'linear' });
      animation.pause(); animation.currentTime = 0; animation.updatePlaybackRate(rate);
      strip.scrollLeft = modulo(left); manual = true;
      sync();
    });
    resize.observe(track);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    intersection.observe(strip);
    const motionChange = () => { if (reduced.matches) capture(); sync(); };
    reduced.addEventListener('change', motionChange);
    document.addEventListener('visibilitychange', sync);
    controls.current = {
      pause,
      hover(active) { hovered = active; easeRate(); },
      focus(active) { keyboard = active; if (active) capture(); sync(); },
    };
    strip.dataset.motionDriver = 'compositor';
    return () => {
      controls.current = null;
      clearTimeout(timer); cancelAnimationFrame(rateFrame);
      resize.disconnect(); intersection.disconnect();
      reduced.removeEventListener('change', motionChange);
      document.removeEventListener('visibilitychange', sync);
      animation?.cancel(); delete strip.dataset.motionDriver;
    };
  }, [stripRef, trackRef, revision]);
  return useMemo<Controls>(() => ({ pause: ms => controls.current?.pause(ms), hover: active => controls.current?.hover(active), focus: active => controls.current?.focus(active) }), []);
}
