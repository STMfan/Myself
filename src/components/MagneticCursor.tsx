import { useEffect, useRef, useState } from 'react';

interface MagneticCursorProps {
  motionPaused: boolean;
}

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

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor], a, button',
      );
      if (target) {
        const custom = target.getAttribute('data-cursor');
        if (custom) {
          setLabel(custom);
        } else if (target.tagName === 'A') {
          setLabel('OPEN');
        } else {
          setLabel('ACT');
        }
      } else {
        setLabel('');
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ox += (mx - ox) * 0.18;
      oy += (my - oy) * 0.18;
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${ox}px, ${oy}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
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
        className="pointer-events-none fixed left-0 top-0 z-50 rounded-full border transition-[width,height,border-color,opacity] duration-200"
        style={{
          width: label ? 36 : 24,
          height: label ? 36 : 24,
          borderColor: label ? 'var(--gold)' : 'var(--line-strong)',
          backgroundColor: 'transparent',
        }}
      >
        {label && (
          <span
            className="font-mono-tech absolute left-full top-full ml-1.5 mt-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9px] font-semibold tracking-[0.16em] shadow-sm"
            style={{
              background: 'var(--surface-strong)',
              borderColor: 'var(--line-strong)',
              color: 'var(--gold)',
              backdropFilter: 'blur(8px)',
            }}
          >
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: 'var(--cyan)' }}
      />
    </>
  );
}
