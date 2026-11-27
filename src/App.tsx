import { useCallback, useEffect, useRef, useState } from 'react';
import { ObservatoryBackdrop } from './components/ObservatoryBackdrop';
import { OpticalRail } from './components/OpticalRail';
import { ToastHud } from './components/ToastHud';
import { ActHero } from './components/ActHero';
import { ActAboutCraft } from './components/ActAboutCraft';
import { ActWork } from './components/ActWork';
import { ActGames } from './components/ActGames';
import { ActCharacters } from './components/ActCharacters';
import { ActMusicArchive } from './components/ActMusicArchive';
import { ActContact } from './components/ActContact';
import { useTheme } from './hooks/useTheme';
import { useLocale } from './hooks/useLocale';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useSpringReveal } from './hooks/useSpringReveal';

export function App() {
  const { toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const [motionPaused, setMotionPaused] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const { activeChapterIndex, subscribeProgress, scrollToChapter } = useScrollProgress();
  useSpringReveal();

  useEffect(() => {
    if (motionPaused) {
      document.documentElement.dataset.motion = 'paused';
    } else {
      delete document.documentElement.dataset.motion;
    }
  }, [motionPaused]);

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setToast(locale === 'zh' ? `已复制 ${label}：${text}` : `Copied ${label}: ${text}`);
      } catch {
        setToast(locale === 'zh' ? `${label}：${text}` : `${label}: ${text}`);
      }
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 2600);
    },
    [locale],
  );

  return (
    <div className="relative min-h-screen">
      {/* Under-damped Spring Physics Pre-Rendered Astrolabe */}
      <ObservatoryBackdrop
        subscribeProgress={subscribeProgress}
        motionPaused={motionPaused}
      />

      {/* Minimal Floating Top Rail with Spring Sliding Indicator */}
      <OpticalRail
        locale={locale}
        onToggleLocale={toggleLocale}
        onToggleTheme={toggleTheme}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
        activeChapterIndex={activeChapterIndex}
        subscribeProgress={subscribeProgress}
        onJumpChapter={scrollToChapter}
      />

      <main id="main-content" className="relative">
        <ActHero
          locale={locale}
          onExplore={() => scrollToChapter('ch-about')}
          onJumpContact={() => scrollToChapter('ch-contact')}
        />
        <ActAboutCraft locale={locale} />
        <ActWork
          locale={locale}
          onJumpContact={() => scrollToChapter('ch-contact')}
        />
        <ActGames locale={locale} onCopy={handleCopy} />
        <ActCharacters locale={locale} />
        <ActMusicArchive locale={locale} />
      </main>

      <ActContact
        locale={locale}
        onCopy={handleCopy}
        onBackTop={() => scrollToChapter('ch-hero')}
      />

      <ToastHud message={toast} />
    </div>
  );
}

export default App;
