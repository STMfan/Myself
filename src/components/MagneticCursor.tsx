import { useEffect, useRef, useState } from 'react';

interface MagneticCursorProps {
  motionPaused: boolean;
}

/**
 * Demand-driven precision reticle cursor:
 * Only runs RAF while pointer is moving and immediately halts when settled (0% idle CPU).
 */
export function MagneticCursor({ motionPaused }: MagneticCursorProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced || motionPaused) {
      setVisible(false);
      return;
    }

    let mx = -100;
    let my = -100;
    let ox = -100;
    let oy = -100;
    let rafId = 0;
    let lastLabel = '';

    const tick = () => {
      ox += (mx - ox) * 0.24;
      oy += (my - oy) * 0.24;
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${ox}px, ${oy}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      if (Math.abs(mx - ox) > 0.2 || Math.abs(my - oy) > 0.2) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor], a, button',
      );
      let nextLabel = '';
      if (target) {
        const custom = target.getAttribute('data-cursor');
        nextLabel = custom ?? (target.tagName === 'A' ? 'OPEN' : 'ACT');
      }
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }

      if (rafId === 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      setVisible(false);
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [motionPaused]);

  if (!visible) return null;

  return (
    <>
      <div
        ref={outerRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 rounded-full border transition-[width,height,border-color] duration-150 will-change-transform"
        style={{
          width: label ? 34 : 22,
          height: label ? 34 : 22,
          borderColor: label ? 'var(--gold)' : 'var(--line-strong)',
        }}
      >
        {label && (
          <span
            className="font-mono-tech absolute left-full top-full ml-1.5 mt-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9px] font-semibold tracking-[0.16em]"
            style={{
              background: 'var(--surface-strong)',
              borderColor: 'var(--line-strong)',
              color: 'var(--gold)',
            }}
          >
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-1.5 w-1.5 rounded-full will-change-transform"
        style={{ backgroundColor: 'var(--cyan)' }}
      />
    </>
  );
}
