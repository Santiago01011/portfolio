import { useEffect } from 'react';

/**
 * Progressive fallback for browsers without CSS scroll-state container queries.
 * Mirrors Modern Web Guidance content-first-noise-reduction header behavior.
 */
export function useScrollHeaderFallback() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.CSS?.supports?.('container-type', 'scroll-state')) return;

    const header = document.querySelector<HTMLElement>('.site-header');
    if (!header) return;

    let lastY = window.scrollY;
    const onScroll = () => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.max(0, Math.min(window.scrollY, maxScroll));
      if (y === lastY) return;
      header.classList.toggle('is-hidden', y > lastY && y > header.offsetHeight);
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}
