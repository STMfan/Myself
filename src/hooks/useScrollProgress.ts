import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS } from '../data/profile';

type ScrollListener = (progress: number) => void;

export function useScrollProgress() {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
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
        for (let i = 0; i < CHAPTERS.length; i++) {
          const ratio = visibleMap.get(CHAPTERS[i].id);
          if (ratio !== undefined && ratio >= bestRatio) {
            bestRatio = ratio;
            bestIdx = i;
          }
        }
        setActiveChapterIndex((prev) => (prev === bestIdx ? prev : bestIdx));
      },
      {
        rootMargin: '-28% 0px -46% 0px',
        threshold: [0, 0.25, 0.5, 0.75],
      },
    );

    for (const ch of CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    }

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

  const scrollToChapter = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return {
    activeChapterIndex,
    subscribeProgress,
    scrollToChapter,
  };
}
