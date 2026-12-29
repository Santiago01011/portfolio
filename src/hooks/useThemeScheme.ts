import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'color-scheme';

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredOverride(): ResolvedTheme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function getMetaElement(): HTMLMetaElement | null {
  return document.querySelector('meta[name="color-scheme"]');
}

function applySchemeToDocument(override: ResolvedTheme | null) {
  const meta = getMetaElement();
  const content = override ?? 'light dark';
  if (meta && meta.content !== content) {
    meta.content = content;
  }
}

/**
 * Two-state scheme toggle aligned with Modern Web Guidance:
 * follows OS preference by default, persists an explicit override only when
 * the target differs from the system preference, and clears storage when
 * toggling back to match the OS.
 */
export function useThemeScheme() {
  const [override, setOverride] = useState<ResolvedTheme | null>(() => getStoredOverride());
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => getSystemTheme());

  const resolvedTheme: ResolvedTheme = override ?? systemTheme;

  useEffect(() => {
    applySchemeToDocument(override);
  }, [override]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onMediaChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setOverride(event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null);
      }
    };

    media.addEventListener('change', onMediaChange);
    window.addEventListener('storage', onStorage);
    return () => {
      media.removeEventListener('change', onMediaChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentSystem = getSystemTheme();
    const currentlyRendered = override ?? currentSystem;
    const target: ResolvedTheme = currentlyRendered === 'dark' ? 'light' : 'dark';
    const nextOverride: ResolvedTheme | null = target === currentSystem ? null : target;

    const commit = () => {
      try {
        if (nextOverride === null) {
          localStorage.removeItem(STORAGE_KEY);
        } else {
          localStorage.setItem(STORAGE_KEY, nextOverride);
        }
      } catch {
        // Ignore storage write errors in restricted browsing contexts.
      }
      applySchemeToDocument(nextOverride);
      flushSync(() => setOverride(nextOverride));
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion && typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(commit);
    } else {
      commit();
    }
  }, [override]);

  return { resolvedTheme, isSystemDriven: override === null, toggleTheme };
}
