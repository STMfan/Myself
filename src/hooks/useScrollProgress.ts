import { useCallback, useEffect, useRef, useState } from 'react';
import { ACTS } from '../data/profile';

type ScrollListener = (progress: number) => void;

/**
 * Zero-thrash, high-FPS scroll controller:
 * - Native hardware-composited scrolling (no permanent JS RAF loop or wheel hijacking).
 * - Event-driven IntersectionObserver for active Act tracking (0% idle CPU, zero per-frame reflow).
 * - Coalesced passive scroll subscriber for GPU-only backdrop transforms (zero React re-renders during scroll).
 */
export function useScrollProgress() {
  const [activeActIndex, setActiveActIndex] = useState(0);
  const listenersRef = useRef<Set<ScrollListener>>(new Set());
  const progressRef = useRef(0);

  const subscribeProgress = useCallback((listener: ScrollListener) => {
    listenersRef.current.add(listener);
    listener(progressRef.current);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  useEffect(() => {
    // 1. Track active Act using IntersectionObserver (zero getBoundingClientRect loops)
    const visibleMap = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }
        if (visibleMap.size === 0) return;

        let bestIdx = 0;
        let bestRatio = -1;
        for (let i = 0; i < ACTS.length; i++) {
          const ratio = visibleMap.get(ACTS[i].id);
          if (ratio !== undefined && ratio >= bestRatio) {
            bestRatio = ratio;
            bestIdx = i;
          }
        }
        setActiveActIndex((prev) => (prev === bestIdx ? prev : bestIdx));
      },
      {
        rootMargin: '-28% 0px -46% 0px',
        threshold: [0, 0.25, 0.5, 0.75],
      },
    );

    for (const act of ACTS) {
      const el = document.getElementById(act.id);
      if (el) observer.observe(el);
    }

    // 2. Coalesced passive scroll listener (only fires while scrolling, 0% idle CPU)
    let rafId = 0;
    const emitProgress = () => {
      rafId = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressRef.current = p;
      listenersRef.current.forEach((fn) => fn(p));
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = requestAnimationFrame(emitProgress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    emitProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToAct = useCallback((actId: string) => {
    const el = document.getElementById(actId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return {
    activeActIndex,
    subscribeProgress,
    scrollToAct,
  };
}
