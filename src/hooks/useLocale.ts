import { useCallback, useEffect, useState } from 'react';
import type { Locale } from '../data/profile';

const LOCALE_KEY = 'stmfan-locale';

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_KEY);
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // Ignore storage restriction
  }
  if (typeof navigator !== 'undefined') {
    return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
  }
  return 'zh';
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>(() => getInitialLocale());

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
  }, [locale]);

  const toggleLocale = useCallback(() => {
    const next: Locale = locale === 'zh' ? 'en' : 'zh';
    const commit = () => {
      try {
        localStorage.setItem(LOCALE_KEY, next);
      } catch {
        // Ignore storage error
      }
      setLocaleState(next);
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isPaused = document.documentElement.dataset.motion === 'paused';

    if (typeof document.startViewTransition === 'function' && !prefersReduced && !isPaused) {
      document.startViewTransition(() => {
        commit();
      });
    } else {
      commit();
    }
  }, [locale]);

  return { locale, toggleLocale };
}
