import { useCallback, useEffect, useState } from 'react';

export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme(): ResolvedTheme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(stored: ResolvedTheme | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = stored ?? 'light dark';
  }
}

/**
 * Implements the modern-web-guidance two-state color-scheme toggle:
 * - Defaults to system preference (`<meta name="color-scheme" content="light dark">`).
 * - Toggling selects the opposite of the currently *rendered* scheme.
 * - If the target differs from the current system preference, stores it literally.
 * - If the target matches the current system preference, removes the stored value so the site reverts to following OS preference.
 * - Never retroactively clears a stored override when the OS preference shifts to match it.
 */
export function useTheme() {
  const [stored, setStored] = useState<ResolvedTheme | null>(() => getStoredScheme());
  const [system, setSystem] = useState<ResolvedTheme>(() => getSystemScheme());

  const resolved: ResolvedTheme = stored ?? system;

  useEffect(() => {
    applyMetaScheme(stored);
  }, [stored]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onMediaChange = (event: MediaQueryListEvent) => {
      setSystem(event.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', onMediaChange);

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        const next = getStoredScheme();
        setStored(next);
        applyMetaScheme(next);
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      media.removeEventListener('change', onMediaChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const currentSystem = getSystemScheme();
      const currentRendered: ResolvedTheme = stored ?? currentSystem;
      const target: ResolvedTheme = currentRendered === 'dark' ? 'light' : 'dark';
      const nextStored: ResolvedTheme | null = target === currentSystem ? null : target;

      const commit = () => {
        try {
          if (nextStored === null) {
            localStorage.removeItem(STORAGE_KEY);
          } else {
            localStorage.setItem(STORAGE_KEY, nextStored);
          }
        } catch {
          // Still apply theme even when storage is blocked
        }
        setStored(nextStored);
        applyMetaScheme(nextStored);
      };

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isPaused = document.documentElement.dataset.motion === 'paused';

      if (
        typeof document.startViewTransition === 'function' &&
        !prefersReduced &&
        !isPaused
      ) {
        if (origin) {
          document.documentElement.style.setProperty('--iris-x', `${Math.round(origin.x)}px`);
          document.documentElement.style.setProperty('--iris-y', `${Math.round(origin.y)}px`);
        }
        document.documentElement.classList.add('theme-transitioning');
        const transition = document.startViewTransition(() => {
          commit();
        });
        transition.finished.finally(() => {
          document.documentElement.classList.remove('theme-transitioning');
        });
      } else {
        commit();
      }
    },
    [stored],
  );

  return {
    resolvedTheme: resolved,
    isFollowingSystem: stored === null,
    toggleTheme,
  };
}
