import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Globe, Moon, Pause, Play, Sun } from 'lucide-react';
import { CHAPTERS, type Locale } from '../data/profile';

interface OpticalRailProps {
  locale: Locale;
  onToggleLocale: () => void;
  onToggleTheme: (origin?: { x: number; y: number }) => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
  activeChapterIndex: number;
  subscribeProgress: (listener: (progress: number) => void) => () => void;
  onJumpChapter: (id: string) => void;
}

export function OpticalRail({
  locale,
  onToggleLocale,
  onToggleTheme,
  motionPaused,
  onToggleMotion,
  activeChapterIndex,
  subscribeProgress,
  onJumpChapter,
}: OpticalRailProps) {
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  // Nonlinear spring-sliding active pill measurement
  useLayoutEffect(() => {
    const measure = () => {
      const nav = navRef.current;
      const activeBtn = btnRefs.current[activeChapterIndex];
      if (!nav || !activeBtn) return;
      const navRect = nav.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      setPill({
        left: btnRect.left - navRect.left,
        width: btnRect.width,
        ready: true,
      });
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, [activeChapterIndex, locale]);

  // Fallback JS progress bar ONLY when native CSS Scroll-Driven Animations are unavailable
  useEffect(() => {
    const supportsSDA =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');
    if (supportsSDA) return;

    return subscribeProgress((p) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.01, p)})`;
      }
    });
  }, [subscribeProgress]);

  const handleThemeClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onToggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border px-4 py-2 sm:px-5"
        style={{
          background: 'var(--surface)',
          borderColor: 'var(--line)',
        }}
      >
        <button
          type="button"
          onClick={() => onJumpChapter('ch-hero')}
          className="font-mono-tech text-sm font-semibold tracking-wider transition-colors hover:text-[var(--accent)]"
        >
          STMfan
        </button>

        {/* Chapter Navigation with Elastic Spring-Sliding Indicator */}
        <nav
          ref={navRef}
          aria-label={locale === 'zh' ? '页面导航' : 'Page navigation'}
          className="relative hidden items-center gap-0.5 lg:flex"
        >
          {pill.ready && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 top-0 rounded-full"
              style={{
                left: 0,
                width: `${pill.width}px`,
                transform: `translate3d(${pill.left}px, 0, 0)`,
                backgroundColor: 'var(--accent-tint)',
                transition:
                  'transform 0.56s var(--ease-expo-out), width 0.45s var(--ease-expo-out)',
              }}
            />
          )}

          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapterIndex;
            return (
              <button
                key={ch.id}
                ref={(el) => {
                  btnRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => onJumpChapter(ch.id)}
                aria-current={isActive ? 'step' : undefined}
                className="relative z-10 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--accent)' : 'var(--ink-muted)',
                }}
              >
                {ch.label[locale]}
              </button>
            );
          })}
        </nav>

        {/* Controls: Language + Motion Pause + Light/Dark */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={locale === 'zh' ? 'Switch to English' : '切换为中文'}
            className="spring-btn font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
            style={{
              borderColor: 'var(--line)',
              color: 'var(--ink)',
            }}
          >
            <Globe className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>{locale === 'zh' ? 'EN' : '中'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={
              motionPaused
                ? locale === 'zh'
                  ? '恢复动态效果'
                  : 'Resume animations'
                : locale === 'zh'
                  ? '暂停动态效果'
                  : 'Pause animations'
            }
            className="spring-btn flex h-8 w-8 items-center justify-center rounded-full border"
            style={{
              borderColor: 'var(--line)',
              color: motionPaused ? 'var(--accent)' : 'var(--ink-muted)',
            }}
          >
            {motionPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleThemeClick}
            className="spring-btn flex h-8 w-8 items-center justify-center rounded-full border"
            style={{
              borderColor: 'var(--line-strong)',
              color: 'var(--ink)',
            }}
          >
            <span className="theme-icon-to-light items-center justify-center">
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">
                {locale === 'zh' ? '切换至亮色模式' : 'Switch to light theme'}
              </span>
            </span>
            <span className="theme-icon-to-dark items-center justify-center">
              <Moon className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">
                {locale === 'zh' ? '切换至暗色模式' : 'Switch to dark theme'}
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Scroll progress bar */}
      <div className="mx-auto mt-1.5 h-[2px] max-w-6xl overflow-hidden rounded-full bg-[var(--line)]">
        <div
          ref={progressBarRef}
          className="sda-progress-bar h-full w-full origin-left"
          style={{ backgroundColor: 'var(--accent)' }}
        />
      </div>
    </header>
  );
}
