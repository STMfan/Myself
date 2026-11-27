import type { MouseEvent } from 'react';
import { Globe, Moon, Pause, Play, Sun } from 'lucide-react';
import { ACTS, type Locale } from '../data/profile';

interface OpticalRailProps {
  locale: Locale;
  onToggleLocale: () => void;
  onToggleTheme: (origin?: { x: number; y: number }) => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
  activeActIndex: number;
  progress: number;
  onJumpAct: (actId: string) => void;
}

export function OpticalRail({
  locale,
  onToggleLocale,
  onToggleTheme,
  motionPaused,
  onToggleMotion,
  activeActIndex,
  progress,
  onJumpAct,
}: OpticalRailProps) {
  const activeAct = ACTS[activeActIndex] ?? ACTS[0];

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
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border px-3.5 py-2 sm:px-5"
        style={{
          background: 'var(--surface-strong)',
          borderColor: 'var(--line)',
          backdropFilter: 'blur(18px) saturate(1.2)',
          WebkitBackdropFilter: 'blur(18px) saturate(1.2)',
        }}
      >
        {/* Left: Brand Monogram + Live Act Coordinate */}
        <button
          type="button"
          onClick={() => onJumpAct('act-hero')}
          data-cursor="HOME"
          className="group flex items-center gap-2.5 text-left focus-visible:rounded-full"
        >
          <span
            className="relative flex h-7 w-7 items-center justify-center rounded-full border transition-transform duration-300 group-hover:rotate-45"
            style={{ borderColor: 'var(--line-strong)' }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--gold)' }}
            />
          </span>
          <div className="leading-tight">
            <div className="font-mono-tech text-xs font-semibold tracking-[0.2em]">
              STMfan
            </div>
            <div
              className="font-mono-tech hidden text-[10px] tracking-[0.14em] sm:block"
              style={{ color: 'var(--ink-muted)' }}
            >
              ACT {activeAct.roman} · {activeAct.coord}
            </div>
          </div>
        </button>

        {/* Center: Clickable Vernier Chapter Scrubber (desktop) */}
        <nav
          aria-label={locale === 'zh' ? '章节导航' : 'Act navigation'}
          className="hidden items-center gap-1 lg:flex"
        >
          {ACTS.map((act, idx) => {
            const isActive = idx === activeActIndex;
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => onJumpAct(act.id)}
                data-cursor={act.roman}
                aria-current={isActive ? 'step' : undefined}
                className="group relative flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] transition-colors"
                style={{
                  color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
                  backgroundColor: isActive ? 'var(--glow-gold)' : 'transparent',
                }}
              >
                <span
                  className="font-mono-tech text-[10px]"
                  style={{ color: isActive ? 'var(--gold)' : 'var(--ink-faint)' }}
                >
                  {act.roman}
                </span>
                <span className="max-w-[110px] truncate font-medium">
                  {act.label[locale].split(' · ')[0]}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right: Locale Switch + Motion Pause (WCAG 2.2.2) + Theme Iris Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            data-cursor={locale === 'zh' ? 'EN' : '中文'}
            aria-label={locale === 'zh' ? 'Switch to English' : '切换为中文'}
            className="font-mono-tech flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-medium tracking-wider transition-colors hover:border-[var(--gold)]"
            style={{
              borderColor: 'var(--line)',
              color: 'var(--ink)',
            }}
          >
            <Globe className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
            <span>{locale === 'zh' ? 'EN' : '中'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            data-cursor={motionPaused ? 'PLAY' : 'PAUSE'}
            aria-label={
              motionPaused
                ? locale === 'zh'
                  ? '恢复动态效果'
                  : 'Resume animations'
                : locale === 'zh'
                  ? '暂停动态效果'
                  : 'Pause animations'
            }
            title={
              motionPaused
                ? locale === 'zh'
                  ? '恢复动态效果'
                  : 'Resume motion'
                : locale === 'zh'
                  ? '暂停动态效果'
                  : 'Pause motion'
            }
            className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:border-[var(--cyan)]"
            style={{
              borderColor: 'var(--line)',
              color: motionPaused ? 'var(--gold)' : 'var(--ink-muted)',
            }}
          >
            {motionPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleThemeClick}
            data-cursor="THEME"
            className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:border-[var(--gold)]"
            style={{
              borderColor: 'var(--line-strong)',
              color: 'var(--gold)',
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

      {/* Continuous Scroll Vernier Progress Hairline (CSS Scroll-Driven + JS fallback) */}
      <div className="mx-auto mt-1.5 h-[2px] max-w-6xl overflow-hidden rounded-full bg-[var(--line)]">
        <div
          className="sda-progress-bar h-full w-full origin-left"
          style={{
            background: 'linear-gradient(90deg, var(--gold), var(--cyan))',
            transform: `scaleX(${Math.max(0.02, progress)})`,
          }}
        />
      </div>
    </header>
  );
}
