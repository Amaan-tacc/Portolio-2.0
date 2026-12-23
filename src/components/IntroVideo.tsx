import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { trackAction } from '../lib/visitorTracking';

const POSTER = '/assets/video/amaanity-introduction-v1.webp';

/** Plays silently while on screen. One click restarts it with sound and shows the normal video controls. */
export function IntroVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  const [playing, setPlaying] = useState(false);
  // Set when the visitor pauses the silent video, so scrolling does not start it again.
  const held = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) held.current = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (video.muted && !held.current) video.play().catch(() => {});
    }, { threshold: 0.35 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const playWithSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    video.currentTime = 0;
    setSound(true);
    trackAction('video');
    video.play().catch(() => {});
    video.focus({ preventScroll: true });
  };

  const toggleSilent = () => {
    const video = ref.current;
    if (!video) return;
    held.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const finish = () => {
    const video = ref.current;
    if (!video) return;
    if (document.fullscreenElement === video) document.exitFullscreen().catch(() => {});
    video.muted = true;
    held.current = true;
    setSound(false);
  };

  const mute = () => {
    if (ref.current) ref.current.muted = true;
    setSound(false);
  };

  return (
    <div className="w-full rounded-[20px] sm:rounded-[28px] bg-[#111318] overflow-hidden">
    <div className="group relative aspect-video w-full">
      <video
        ref={ref}
        src={src}
        poster={POSTER}
        muted={!sound}
        loop={!sound}
        controls={sound}
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={finish}
        aria-label="Introduction video from Muhammad Amaan"
        className="absolute inset-0 w-full h-full object-cover focus:outline-none"
      />
      {!sound && (
        <>
          <button
            type="button"
            onClick={playWithSound}
            aria-label="Video is muted. Tap for sound"
            className="absolute inset-0 w-full cursor-pointer bg-gradient-to-t from-black/45 via-transparent to-transparent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#F8B033]"
          >
            <span className="absolute left-7 bottom-7 hidden sm:inline-flex items-center gap-4 rounded-full bg-[#F8B033] text-[#1C1D1E] p-2.5 pr-7 text-left shadow-2xl ring-2 ring-white/60 transition-transform duration-300 ease-out group-hover:scale-105 origin-bottom-left">
              <span className="relative grid place-items-center w-14 h-14 shrink-0">
                <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#1C1D1E]/50 animate-ping motion-reduce:animate-none" />
                <span className="relative grid place-items-center w-full h-full rounded-full bg-[#1C1D1E] text-white">
                  <VolumeX className="w-6 h-6" aria-hidden="true" />
                </span>
              </span>
              <span>
                <span className="block text-sm font-medium leading-tight">Video is muted</span>
                <span className="block text-xl font-bold leading-tight">Tap for sound</span>
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={toggleSilent}
            aria-label={playing ? 'Pause video' : 'Play video without sound'}
            className="absolute right-2.5 bottom-2.5 sm:right-7 sm:bottom-7 grid place-items-center w-11 h-11 rounded-full bg-black/55 text-white ring-1 ring-inset ring-white/25 hover:bg-white hover:text-[#1C1D1E] transition-colors duration-300 cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4 fill-current" aria-hidden="true" /> : <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />}
          </button>
        </>
      )}
    </div>
      {/* Phones: a strip under the picture, so it never covers the captions */}
      <button
        type="button"
        onClick={sound ? mute : playWithSound}
        className={`sm:hidden flex w-full items-center justify-center gap-2.5 min-h-12 px-4 text-sm cursor-pointer transition-colors duration-300 ${sound ? 'bg-[#1C1D1E] text-white' : 'bg-[#F8B033] text-[#1C1D1E]'}`}
      >
        {sound ? <Volume2 className="w-5 h-5" aria-hidden="true" /> : <VolumeX className="w-5 h-5" aria-hidden="true" />}
        <span>{sound ? 'Sound is on.' : 'Video is muted.'} <strong className="font-bold">{sound ? 'Tap to mute' : 'Tap for sound'}</strong></span>
      </button>
    </div>
  );
}
