import { useEffect, useRef } from 'react';
import { ASSETS } from '../data/profile';

interface ObservatoryBackdropProps {
  subscribeProgress: (listener: (progress: number) => void) => () => void;
  motionPaused: boolean;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Nonlinear exponential S-curve for dramatic camera transitions between chapters */
function easeInOutExpo(x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  return x < 0.5
    ? Math.pow(2, 20 * x - 10) / 2
    : (2 - Math.pow(2, -20 * x + 10)) / 2;
}

// [scrollProgress, txVw, tyVh, scale, rotDeg]
const LANDSCAPE_KEYS: [number, number, number, number, number][] = [
  [0.0, 24, -4, 1.02, 0], // Intro
  [0.18, 30, 8, 0.78, 38], // About & Craft
  [0.36, -30, 4, 0.88, 92], // Commissions & MaiBot
  [0.54, 28, -6, 0.74, 148], // Games Gallery
  [0.72, -26, 6, 0.95, 212], // Favorite Characters
  [0.88, 22, 2, 0.82, 284], // Playlist & Archive
  [1.0, 0, -4, 0.94, 342], // Contact Syzygy
];

const PORTRAIT_KEYS: [number, number, number, number, number][] = [
  [0.0, 0, -14, 0.88, 0],
  [0.25, 16, 4, 0.72, 64],
  [0.5, -16, 0, 0.84, 146],
  [0.75, 14, 6, 0.78, 232],
  [1.0, 0, -6, 0.86, 318],
];

function sampleNonlinearTarget(p: number, isPortrait: boolean) {
  const keys = isPortrait ? PORTRAIT_KEYS : LANDSCAPE_KEYS;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (p >= a[0] && p <= b[0]) {
      const localT = (p - a[0]) / Math.max(0.0001, b[0] - a[0]);
      // Nonlinear exponential ease-in-out gives snappy slingshot glides between chapters
      const t = easeInOutExpo(localT);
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

interface SpringChannel {
  pos: number;
  vel: number;
  target: number;
}

function stepSpring(ch: SpringChannel, dt: number, stiffness: number, damping: number): boolean {
  const force = (ch.target - ch.pos) * stiffness;
  const accel = force - ch.vel * damping;
  ch.vel += accel * dt;
  ch.pos += ch.vel * dt;
  return Math.abs(ch.target - ch.pos) > 0.004 || Math.abs(ch.vel) > 0.004;
}

/**
 * Second-Order Under-Damped Spring Physics Astrolabe Rig:
 * - Pre-rendered GPU bitmap plates (zero canvas rasterization).
 * - True physical spring inertia with subtle elastic overshoot & 3D gimbal velocity tilt.
 * - Auto-sleeps at 0% idle CPU as soon as spring settles!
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
      el.style.transform = 'translate3d(0, 0, 0) scale(0.88) rotate(0deg)';
      return;
    }

    const isPortraitInit = window.innerHeight > window.innerWidth;
    const init = sampleNonlinearTarget(0, isPortraitInit);

    // Independent physical spring channels (x, y, scale, rotation, 3D gimbal pitch/yaw)
    const sx: SpringChannel = { pos: init.x, vel: 0, target: init.x };
    const sy: SpringChannel = { pos: init.y, vel: 0, target: init.y };
    const ss: SpringChannel = { pos: init.scale, vel: 0, target: init.scale };
    const sr: SpringChannel = { pos: init.rot, vel: 0, target: init.rot };
    const stx: SpringChannel = { pos: 0, vel: 0, target: 0 };
    const sty: SpringChannel = { pos: 0, vel: 0, target: 0 };

    let lastProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const renderTransform = () => {
      el.style.transform =
        `perspective(1100px) ` +
        `translate3d(${(sx.pos + pointerX * 2.4).toFixed(3)}vw, ${(sy.pos + pointerY * 2.1).toFixed(3)}vh, 0) ` +
        `rotateX(${stx.pos.toFixed(2)}deg) rotateY(${sty.pos.toFixed(2)}deg) ` +
        `scale(${ss.pos.toFixed(4)}) rotate(${sr.pos.toFixed(2)}deg)`;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      // Under-damped spring constants -> fluid weighted momentum + organic elastic settle!
      const movingX = stepSpring(sx, dt, 58, 10.2);
      const movingY = stepSpring(sy, dt, 58, 10.2);
      const movingS = stepSpring(ss, dt, 72, 11.4);
      const movingR = stepSpring(sr, dt, 44, 8.6);
      const movingTX = stepSpring(stx, dt, 66, 10.5);
      const movingTY = stepSpring(sty, dt, 66, 10.5);

      // Decay dynamic tilt targets gently back toward pointer angle
      stx.target = -pointerY * 9;
      sty.target = pointerX * 9;

      renderTransform();

      if (movingX || movingY || movingS || movingR || movingTX || movingTY) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const wake = () => {
      if (rafId === 0) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const unsub = subscribeProgress((p) => {
      const delta = p - lastProgress;
      lastProgress = p;

      const isPortrait = window.innerHeight > window.innerWidth;
      const target = sampleNonlinearTarget(p, isPortrait);
      sx.target = target.x;
      sy.target = target.y;
      ss.target = target.scale;
      sr.target = target.rot;

      // Inject physical kinetic impulse proportional to scroll velocity
      const impulse = Math.max(-1, Math.min(1, delta * 24));
      sr.vel += impulse * 115;
      stx.vel += impulse * 95;
      ss.vel -= Math.abs(impulse) * 0.45;

      wake();
    });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
      stx.target = -pointerY * 9;
      sty.target = pointerX * 9;
      wake();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    renderTransform();

    return () => {
      unsub();
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, [subscribeProgress, motionPaused]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      style={{ contain: 'strict' }}
    >
      <div className="flex h-full w-full items-center justify-center">
        <div
          ref={rigRef}
          className="relative will-change-transform"
          style={{
            width: 'min(74vmin, 640px)',
            height: 'min(74vmin, 640px)',
            maskImage: 'radial-gradient(circle at center, black 46%, transparent 74%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 46%, transparent 74%)',
          }}
        >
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
  );
}
