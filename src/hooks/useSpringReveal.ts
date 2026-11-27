import { useEffect } from 'react';

/**
 * Drives staggered nonlinear spring reveals across `[data-reveal]` elements
 * via a single zero-polling IntersectionObserver.
 */
export function useSpringReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));
    if (nodes.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      nodes.forEach((n) => (n.dataset.revealed = 'true'));
      return;
    }

    nodes.forEach((n) => {
      if (n.dataset.revealed !== 'true') {
        n.dataset.revealed = 'false';
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.dataset.revealed = 'true';
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );

    nodes.forEach((n) => observer.observe(n));

    return () => observer.disconnect();
  }, []);
}
