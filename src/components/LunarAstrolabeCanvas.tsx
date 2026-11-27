import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import type { ResolvedTheme } from '../hooks/useTheme';

interface LunarAstrolabeCanvasProps {
  progressRef: MutableRefObject<number>;
  velocityRef: MutableRefObject<number>;
  theme: ResolvedTheme;
  motionPaused: boolean;
}

interface StarPoint {
  x: number;
  y: number;
  r: number;
  depth: number;
  phase: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Single-Take Persistent Optical Engine:
 * Continuously morphs the Lunar Astrolabe's position, scale, inclination,
 * eclipse phase, orbital satellites, and harmonic geometry across scroll depth [0..1],
 * unifying all 7 acts into one unbroken camera movement.
 */
export function LunarAstrolabeCanvas({
  progressRef,
  velocityRef,
  theme,
  motionPaused,
}: LunarAstrolabeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const starsRef = useRef<StarPoint[]>([]);
  const themeRef = useRef<ResolvedTheme>(theme);
  const pausedRef = useRef(motionPaused);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    pausedRef.current = motionPaused;
  }, [motionPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Seed deterministic celestial starfield
    if (starsRef.current.length === 0) {
      const pts: StarPoint[] = [];
      let seed = 4219;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 110; i++) {
        pts.push({
          x: rand(),
          y: rand(),
          r: 0.55 + rand() * 1.45,
          depth: 0.2 + rand() * 0.85,
          phase: rand() * Math.PI * 2,
        });
      }
      starsRef.current = pts;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.tx = (e.clientX / width - 0.5) * 2;
      pointerRef.current.ty = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let time = 0;
    let rafId = 0;

    // Keyframe waypoints along normalized scroll depth p ∈ [0..1]
    // [p, cxRatio, cyRatio, radiusFactor, tiltY, eclipseOffset, ringSpread]
    const keyframes: [number, number, number, number, number, number, number][] = [
      [0.0, 0.72, 0.46, 0.34, 0.08, 0.24, 1.0], // Act I: Hero Eclipse
      [0.16, 0.78, 0.52, 0.26, 0.24, 0.42, 0.92], // Act II: Identity Reticle
      [0.34, 0.22, 0.54, 0.3, 0.56, 0.14, 1.12], // Act III: Craft Isometric Orbit
      [0.52, 0.77, 0.48, 0.28, 0.18, 0.55, 1.04], // Act IV: Commissions Compass
      [0.7, 0.5, 0.5, 0.38, 0.42, -0.25, 1.24], // Act V: Ludography Radar & Judgment
      [0.86, 0.26, 0.52, 0.27, 0.1, 0.0, 0.96], // Act VI: Acoustic Vinyl & Vault
      [1.0, 0.5, 0.48, 0.31, 0.0, 0.06, 1.05], // Act VII: Syzygy Conjunction
    ];

    const sampleCamera = (p: number) => {
      for (let i = 0; i < keyframes.length - 1; i++) {
        const a = keyframes[i];
        const b = keyframes[i + 1];
        if (p >= a[0] && p <= b[0]) {
          const t = smoothstep(a[0], b[0], p);
          return {
            cx: lerp(a[1], b[1], t),
            cy: lerp(a[2], b[2], t),
            radius: lerp(a[3], b[3], t),
            tilt: lerp(a[4], b[4], t),
            eclipse: lerp(a[5], b[5], t),
            spread: lerp(a[6], b[6], t),
          };
        }
      }
      const last = keyframes[keyframes.length - 1];
      return {
        cx: last[1],
        cy: last[2],
        radius: last[3],
        tilt: last[4],
        eclipse: last[5],
        spread: last[6],
      };
    };

    const drawFrame = () => {
      const staticMode = pausedRef.current || prefersReduced.matches;
      if (!staticMode) {
        time += 0.0085;
      }

      const ptr = pointerRef.current;
      ptr.x = lerp(ptr.x, staticMode ? 0 : ptr.tx, 0.06);
      ptr.y = lerp(ptr.y, staticMode ? 0 : ptr.ty, 0.06);

      const p = progressRef.current;
      const vel = staticMode ? 0 : Math.max(-2.5, Math.min(2.5, velocityRef.current));
      const cam = sampleCamera(p);
      const isDark = themeRef.current === 'dark';

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Palette synchronized with CSS tokens
      const goldRgb = isDark ? '216, 178, 110' : '155, 107, 32';
      const cyanRgb = isDark ? '103, 213, 232' : '22, 110, 136';
      const inkRgb = isDark ? '234, 240, 250' : '18, 23, 36';
      const bgHex = isDark ? '#090b10' : '#f4f0e6';

      // 1. Subtle architectural celestial graticule lines
      ctx.strokeStyle = `rgba(${inkRgb}, ${isDark ? 0.032 : 0.045})`;
      ctx.lineWidth = 1;
      const gridStep = Math.max(96, Math.round(width / 12));
      const offsetY = -((p * height * 1.4) % gridStep);
      ctx.beginPath();
      for (let x = gridStep; x < width; x += gridStep) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = offsetY; y < height; y += gridStep) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // 2. Parallax star / dust field (subtle ink specks in light mode, starlight in dark mode)
      for (const s of starsRef.current) {
        const sx = (s.x * width + ptr.x * -24 * s.depth + width) % width;
        const sy = (s.y * height - p * height * 0.55 * s.depth + ptr.y * -18 * s.depth + height * 4) % height;
        const twinkle = staticMode ? 0.65 : 0.45 + 0.55 * Math.sin(time * 2.2 + s.phase);
        const alpha = (isDark ? 0.42 : 0.24) * twinkle * s.depth;
        ctx.fillStyle = s.depth > 0.72 ? `rgba(${goldRgb}, ${alpha})` : `rgba(${inkRgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Central Morphing Lunar Astrolabe
      const isNarrow = width < 820;
      const cx = (isNarrow ? 0.5 : cam.cx) * width + ptr.x * 26;
      const cy = cam.cy * height + ptr.y * 20;
      const baseR = Math.min(width, height) * (isNarrow ? cam.radius * 0.82 : cam.radius);

      // Ambient lunar corona glow
      const corona = ctx.createRadialGradient(cx, cy, baseR * 0.08, cx, cy, baseR * 1.65);
      corona.addColorStop(0, `rgba(${goldRgb}, ${isDark ? 0.14 : 0.1})`);
      corona.addColorStop(0.45, `rgba(${cyanRgb}, ${isDark ? 0.055 : 0.045})`);
      corona.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.65, 0, Math.PI * 2);
      ctx.fill();

      // Outer graduated astrolabe ring
      ctx.save();
      ctx.translate(cx, cy);
      const scrollSpin = p * Math.PI * 2.4 + time * 0.22 + vel * 0.12;
      const tiltScaleY = Math.max(0.46, 1 - cam.tilt * 0.58);

      // Main Meridian Crosshairs
      ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? 0.16 : 0.2})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-baseR * 1.42, 0);
      ctx.lineTo(-baseR * 1.06, 0);
      ctx.moveTo(baseR * 1.06, 0);
      ctx.lineTo(baseR * 1.42, 0);
      ctx.moveTo(0, -baseR * 1.42);
      ctx.lineTo(0, -baseR * 1.06);
      ctx.moveTo(0, baseR * 1.06);
      ctx.lineTo(0, baseR * 1.42);
      ctx.stroke();

      // Outer brass calibrated dial (tilts smoothly into isometric orbit during Act III & V)
      ctx.save();
      ctx.rotate(scrollSpin * 0.35);
      ctx.scale(1, tiltScaleY);
      ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? 0.34 : 0.36})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.04 * cam.spread, 0, Math.PI * 2);
      ctx.stroke();

      // 72 Vernier degree ticks around outer ring
      const tickOuter = baseR * 1.04 * cam.spread;
      ctx.beginPath();
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const len = i % 6 === 0 ? 11 : 5;
        ctx.moveTo(Math.cos(a) * tickOuter, Math.sin(a) * tickOuter);
        ctx.lineTo(Math.cos(a) * (tickOuter - len), Math.sin(a) * (tickOuter - len));
      }
      ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? 0.26 : 0.28})`;
      ctx.stroke();
      ctx.restore();

      // Secondary counter-rotating cyan telemetry ellipse
      ctx.save();
      ctx.rotate(-scrollSpin * 0.62 + 0.45);
      ctx.scale(1, Math.max(0.38, 1 - cam.tilt * 0.72));
      ctx.setLineDash([4, 7]);
      ctx.strokeStyle = `rgba(${cyanRgb}, ${isDark ? 0.36 : 0.34})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.82 * cam.spread, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orbiting telemetry satellites on the cyan track
      for (let k = 0; k < 3; k++) {
        const angle = time * 0.55 + (k * Math.PI * 2) / 3 + p * 4;
        const ox = Math.cos(angle) * baseR * 0.82 * cam.spread;
        const oy = Math.sin(angle) * baseR * 0.82 * cam.spread;
        ctx.fillStyle = k === 0 ? `rgba(${goldRgb}, 0.92)` : `rgba(${cyanRgb}, 0.82)`;
        ctx.beginPath();
        ctx.arc(ox, oy, k === 0 ? 3.5 : 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Inner lunar eclipse / syzygy disc
      const moonR = baseR * 0.38;
      ctx.save();
      const moonGrad = ctx.createRadialGradient(-moonR * 0.28, -moonR * 0.28, moonR * 0.1, 0, 0, moonR);
      if (isDark) {
        moonGrad.addColorStop(0, 'rgba(244, 247, 255, 0.92)');
        moonGrad.addColorStop(0.65, 'rgba(186, 200, 224, 0.58)');
        moonGrad.addColorStop(1, 'rgba(216, 178, 110, 0.22)');
      } else {
        moonGrad.addColorStop(0, 'rgba(18, 23, 36, 0.14)');
        moonGrad.addColorStop(0.65, 'rgba(155, 107, 32, 0.22)');
        moonGrad.addColorStop(1, 'rgba(22, 110, 136, 0.1)');
      }
      ctx.fillStyle = moonGrad;
      ctx.beginPath();
      ctx.arc(0, 0, moonR, 0, Math.PI * 2);
      ctx.fill();

      // Crescent umbra shadow mask that waxes & wanes as you scroll
      if (Math.abs(cam.eclipse) > 0.02) {
        ctx.fillStyle = bgHex;
        ctx.beginPath();
        ctx.arc(moonR * cam.eclipse * 1.15, -moonR * 0.08, moonR * 0.94, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp metallic rim around the lunar disc
      ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? 0.55 : 0.5})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, moonR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Act V Special Choreography: Phigros-inspired luminous judgment line sweeping gently
      const act5Weight = smoothstep(0.56, 0.66, p) * (1 - smoothstep(0.77, 0.84, p));
      if (act5Weight > 0.01) {
        ctx.save();
        const beamAngle = Math.sin(time * 0.9) * 0.14 + (p - 0.68) * 1.1;
        ctx.rotate(beamAngle);
        const beamGrad = ctx.createLinearGradient(-baseR * 1.8, 0, baseR * 1.8, 0);
        beamGrad.addColorStop(0, 'rgba(103, 213, 232, 0)');
        beamGrad.addColorStop(0.5, `rgba(${cyanRgb}, ${0.65 * act5Weight})`);
        beamGrad.addColorStop(1, 'rgba(103, 213, 232, 0)');
        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-baseR * 1.8, 0);
        ctx.lineTo(baseR * 1.8, 0);
        ctx.stroke();
        ctx.restore();
      }

      // Act VI Special Choreography: Concentric acoustic vinyl grooves
      const act6Weight = smoothstep(0.76, 0.84, p) * (1 - smoothstep(0.93, 0.99, p));
      if (act6Weight > 0.01) {
        ctx.save();
        for (let g = 1; g <= 5; g++) {
          ctx.strokeStyle = `rgba(${goldRgb}, ${0.14 * act6Weight})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(0, 0, moonR + g * (baseR * 0.11), 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.restore();
      ctx.restore();

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [progressRef, velocityRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
    />
  );
}
