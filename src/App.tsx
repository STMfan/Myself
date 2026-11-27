import { useCallback, useEffect, useRef, useState } from 'react';
import { ObservatoryBackdrop } from './components/ObservatoryBackdrop';
import { OpticalRail } from './components/OpticalRail';
import { MagneticCursor } from './components/MagneticCursor';
import { ToastHud } from './components/ToastHud';
import { ActHero } from './components/ActHero';
import { ActIdentity } from './components/ActIdentity';
import { ActCraft } from './components/ActCraft';
import { ActCollaborations } from './components/ActCollaborations';
import { ActLudography } from './components/ActLudography';
import { ActFrequencyArchive } from './components/ActFrequencyArchive';
import { ActTransmission } from './components/ActTransmission';
import { useTheme } from './hooks/useTheme';
import { useLocale } from './hooks/useLocale';
import { useScrollProgress } from './hooks/useScrollProgress';

export function App() {
  const { toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const [motionPaused, setMotionPaused] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const { activeActIndex, subscribeProgress, scrollToAct } = useScrollProgress();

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
        setToast(
          locale === 'zh' ? `已复制 ${label}：${text}` : `Copied ${label}: ${text}`,
        );
      } catch {
        setToast(locale === 'zh' ? `${label}：${text}` : `${label}: ${text}`);
      }
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 2800);
    },
    [locale],
  );

  return (
    <div className="relative min-h-screen">
      {/* Persistent High-FPS Pre-Rendered Astrolabe & Celestial Graticule */}
      <ObservatoryBackdrop
        subscribeProgress={subscribeProgress}
        motionPaused={motionPaused}
      />

      {/* Demand-Driven Precision Reticle Cursor (0% idle CPU) */}
      <MagneticCursor motionPaused={motionPaused} />

      {/* Persistent Top Vernier Observatory Navigation Rail */}
      <OpticalRail
        locale={locale}
        onToggleLocale={toggleLocale}
        onToggleTheme={toggleTheme}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
        activeActIndex={activeActIndex}
        subscribeProgress={subscribeProgress}
        onJumpAct={scrollToAct}
      />

      {/* Single-Take Continuous 7-Act Narrative Descent */}
      <main id="main-content" className="relative">
        <ActHero
          locale={locale}
          onEnterDescent={() => scrollToAct('act-identity')}
          onJumpContact={() => scrollToAct('act-transmission')}
        />
        <ActIdentity locale={locale} onCopy={handleCopy} />
        <ActCraft locale={locale} />
        <ActCollaborations
          locale={locale}
          onJumpContact={() => scrollToAct('act-transmission')}
        />
        <ActLudography locale={locale} onCopy={handleCopy} />
        <ActFrequencyArchive locale={locale} />
      </main>

      <ActTransmission
        locale={locale}
        onCopy={handleCopy}
        onBackToTop={() => scrollToAct('act-hero')}
      />

      <ToastHud message={toast} />
    </div>
  );
}

export default App;
