import { useEffect, useRef, useState } from 'react';

// Development-only, opt-in benchmark. Never included in the production bundle.
export function ScrollBenchmark() {
  const [result, setResult] = useState('Ready');
  const running = useRef(false);
  const frame = useRef(0);
  useEffect(() => () => { running.current = false; cancelAnimationFrame(frame.current); }, []);
  const run = () => {
    if (running.current) return;
    const work = document.querySelector('#work');
    const gallery = document.querySelector('[aria-label="Project image gallery"]');
    if (!work || !gallery) return;
    running.current = true;
    setResult('Running 16-second scroll test…');
    const from = work.getBoundingClientRect().top + scrollY - 120;
    const to = gallery.getBoundingClientRect().bottom + scrollY - innerHeight + 100;
    const deltas: number[] = [];
    let start = 0, last = 0, longTasks = 0, longTaskMs = 0, stackStyleWrites = 0;
    const mutations = new MutationObserver(entries => {
      stackStyleWrites += entries.filter(entry => entry.target instanceof Element && entry.target.matches('#work article, #work article img')).length;
    });
    mutations.observe(work, { subtree: true, attributes: true, attributeFilter: ['style'] });
    const observer = new PerformanceObserver(list => list.getEntries().forEach(entry => { longTasks++; longTaskMs += entry.duration; }));
    try { observer.observe({ type: 'longtask', buffered: false }); } catch { /* Unsupported browser. */ }
    const tick = (now: number) => {
      if (!running.current) { observer.disconnect(); mutations.disconnect(); return; }
      if (!start) start = now;
      if (last) deltas.push(now - last);
      last = now;
      const t = Math.min((now - start) / 16000, 1);
      const progress = t < 0.5 ? t * 2 : (1 - t) * 2;
      window.scrollTo({ top: from + (to - from) * progress, behavior: 'instant' });
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else {
        running.current = false; observer.disconnect(); mutations.disconnect();
        const sorted = [...deltas].sort((a, b) => a - b);
        setResult(JSON.stringify({ frames: deltas.length, averageMs: +(deltas.reduce((a, b) => a + b, 0) / deltas.length).toFixed(2), p95Ms: +sorted[Math.floor(sorted.length * .95)].toFixed(2), over24ms: deltas.filter(v => v > 24).length, over50ms: deltas.filter(v => v > 50).length, longTasks, longTaskMs: +longTaskMs.toFixed(2), stackStyleWrites, nativeStack: !!document.querySelector('.native-stack-card'), viewport: `${innerWidth}x${innerHeight}`, devicePixelRatio }));
      }
    };
    frame.current = requestAnimationFrame(tick);
  };
  return <aside style={{ position: 'fixed', bottom: 8, left: 8, zIndex: 99999, padding: 12, maxWidth: 580, background: '#fff', color: '#1c1d1e', border: '1px solid #429ad4', borderRadius: 10, fontSize: 12 }}><button onClick={run} style={{ padding: 8, border: '1px solid #aaa' }}>Run scroll benchmark</button><output style={{ display: 'block', overflowWrap: 'anywhere' }}>{result}</output></aside>;
}
