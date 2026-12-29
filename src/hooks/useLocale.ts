import { useCallback, useEffect, useState } from 'react';
import type { Locale } from '../data/portfolio';

const STORAGE_KEY = 'portfolio-locale';

function readLocaleFromUrl(): Locale | null {
  if (typeof window === 'undefined') return null;
  const param = new URLSearchParams(window.location.search).get('lang');
  return param === 'en' || param === 'es' ? param : null;
}

function resolveInitialLocale(): Locale {
  const fromUrl = readLocaleFromUrl();
  if (fromUrl) return fromUrl;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'es') return stored;
  } catch {
    // Ignore storage errors in restricted contexts.
  }

  return 'en';
}

export function useLocale(metaTitle: string) {
  const [locale, setLocaleState] = useState<Locale>(() => resolveInitialLocale());

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = metaTitle;
  }, [locale, metaTitle]);

  useEffect(() => {
    const onPopState = () => {
      const fromUrl = readLocaleFromUrl();
      if (fromUrl) setLocaleState(fromUrl);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return { locale, setLocale };
}
