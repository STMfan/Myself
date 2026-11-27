import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ACTS } from '../data/profile';

export interface ScrollState {
  progress: number;
  activeActIndex: number;
  velocity: number;
}

/**
 * Drives the continuous single-take camera telemetry:
 * - Initializes Lenis smooth inertia scroll (automatically disabled on reduced motion or user pause).
 * - Exposes normalized scroll depth [0..1], current Act index (0..6), and smoothed velocity.
 */
export function useScrollProgress(motionPaused: boolean) {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    activeActIndex: 0,
    velocity: 0,
  });

  const progressRef = useRef(0);
  const velocityRef = useRef(0);
  const activeActRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const enableSmooth = !prefersReduced && !motionPaused;

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (enableSmooth) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.35,
      });
      lenisRef.current = lenis;
    } else {
      lenisRef.current = null;
    }

    let lastScrollY = window.scrollY;
    let lastTimestamp = performance.now();
    let lastStateUpdate = 0;

    const computeScroll = (now: number) => {
      if (lenis) {
        lenis.raf(now);
      }

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      const p = Math.min(1, Math.max(0, y / maxScroll));

      const dt = Math.max(16, now - lastTimestamp);
      const rawVel = (y - lastScrollY) / dt;
      velocityRef.current = velocityRef.current * 0.85 + rawVel * 0.15;
      progressRef.current = p;
      lastScrollY = y;
      lastTimestamp = now;

      // Determine active act by viewport midpoint
      const probeY = window.innerHeight * 0.42;
      let currentAct = 0;
      for (let i = 0; i < ACTS.length; i++) {
        const el = document.getElementById(ACTS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY) {
            currentAct = i;
          }
        }
      }
      activeActRef.current = currentAct;

      // Throttle React state updates (~30fps) while keeping refs at 60/120fps for the canvas
      if (now - lastStateUpdate > 42) {
        lastStateUpdate = now;
        setState((prev) => {
          if (
            Math.abs(prev.progress - p) < 0.0015 &&
            prev.activeActIndex === currentAct &&
            Math.abs(prev.velocity - velocityRef.current) < 0.02
          ) {
            return prev;
          }
          return {
            progress: p,
            activeActIndex: currentAct,
            velocity: velocityRef.current,
          };
        });
      }

      rafId = requestAnimationFrame(computeScroll);
    };

    rafId = requestAnimationFrame(computeScroll);

    return () => {
      cancelAnimationFrame(rafId);
      if (lenis) {
        lenis.destroy();
      }
      lenisRef.current = null;
    };
  }, [motionPaused]);

  const scrollToAct = (actId: string) => {
    const el = document.getElementById(actId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20, duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return {
    ...state,
    progressRef,
    velocityRef,
    activeActRef,
    scrollToAct,
  };
}
