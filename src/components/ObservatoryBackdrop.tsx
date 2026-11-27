import { useEffect, useRef } from 'react';
import { ASSETS } from '../data/profile';

interface ObservatoryBackdropProps {
  subscribeProgress: (listener: (progress: number) => void) => () => void;
  motionPaused: boolean;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Single-take camera keyframes for the pre-rendered Astrolabe plate:
// [scrollProgress, translateXvw, translateYvh, scale, rotateDeg]
const LANDSCAPE_KEYS: [number, number, number, number, number][] = [
  [0.0, 22, -4, 1.0, 0], // Act I: Hero Eclipse on right
  [0.18, 28, 4, 0.84, 24], // Act II: Identity orbital frame
  [0.36, -28, 6, 0.92, 62], // Act III: Craft left counterweight
  [0.54, 26, -2, 0.86, 108], // Act IV: Commissions compass
  [0.72, 0, 2, 1.06, 152], // Act V: Ludography centered crest
  [0.88, -24, 4, 0.88, 198], // Act VI: Frequency vinyl counterweight
  [1.0, 0, -4, 0.96, 240], // Act VII: Syzygy centered conjunction
];

const PORTRAIT_KEYS: [number, number, number, number, number][] = [
  [0.0, 0, -14, 0.92, 0],
  [0.25, 10, 4, 0.82, 42],
  [0.5, -10, 0, 0.88, 96],
  [0.75, 8, 4, 0.94, 158],
  [1.0, 0, -6, 0.88, 220],
];

function sampleTransform(p: number, isPortrait: boolean) {
  const keys = isPortrait ? PORTRAIT_KEYS : LANDSCAPE_KEYS;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (p >= a[0] && p <= b[0]) {
      const t = smoothstep(a[0], b[0], p);
      return {
        x: lerp(a[1], b[1], t),
        y: lerp(a[2], b[2], t),
        scale: lerp(a[3], b[3], t),
        rot: lerp(a[4], b[4], t),
      };
    }
  }
  const last = keys[keys.length - 1];
  return { x: last[1], y: last[2], scale: last[3], rot: last[4] };
}

/**
 * High-FPS Single-Take Pre-Rendered Astrolabe Rig:
 * Replaces real-time 2D canvas rasterization with pre-rendered museum-grade dark/light
 * astrolabe art plates composited strictly via GPU `transform: translate3d() scale() rotate()`.
 */
export function ObservatoryBackdrop({
  subscribeProgress,
  motionPaused,
}: ObservatoryBackdropProps) {
  const rigRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rigRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (motionPaused || reducedMotion) {
      el.style.transform = 'translate3d(0, 0, 0) scale(0.92) rotate(0deg)';
      return;
    }

    return subscribeProgress((p) => {
      const isPortrait = window.innerHeight > window.innerWidth;
      const cam = sampleTransform(p, isPortrait);
      el.style.transform = `translate3d(${cam.x.toFixed(2)}vw, ${cam.y.toFixed(2)}vh, 0) scale(${cam.scale.toFixed(3)}) rotate(${cam.rot.toFixed(2)}deg)`;
    });
  }, [subscribeProgress, motionPaused]);

  return (
    <div
      aria-hidden="true"
      className="celestial-grid-bg pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      style={{ contain: 'strict' }}
    >
      {/* GPU-Composited Single-Take Pre-Rendered Astrolabe Emblem */}
      <div className="flex h-full w-full items-center justify-center">
        <div
          ref={rigRef}
          className="relative will-change-transform"
          style={{
            width: 'min(76vmin, 660px)',
            height: 'min(76vmin, 660px)',
            maskImage: 'radial-gradient(circle at center, black 46%, transparent 74%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 46%, transparent 74%)',
          }}
        >
          {/* Inner gentle orbital rotation (pure GPU transform, pauses cleanly) */}
          <div className="animate-astrolabe-orbit relative h-full w-full">
            <img
              src={ASSETS.astrolabeDark}
              alt=""
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500"
              style={{ opacity: 'var(--astrolabe-dark-opacity)' }}
            />
            <img
              src={ASSETS.astrolabeLight}
              alt=""
              decoding="async"
              className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500"
              style={{ opacity: 'var(--astrolabe-light-opacity)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
