'use client';

import { useEffect, useState, type RefObject } from 'react';

/**
 * Combines IntersectionObserver, contentvisibilityautostatechange (when supported),
 * and document.visibilityState so heavy WebGL / canvas loops pause whenever
 * off-screen or in a background tab.
 */
export function useCanvasActive(ref: RefObject<HTMLElement | null>): boolean {
  const [inView, setInView] = useState(true);
  const [docVisible, setDocVisible] = useState(true);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => {
      setDocVisible(document.visibilityState === 'visible');
    };
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const onContentVis = (event: Event) => {
      const skipped = (event as Event & { skipped?: boolean }).skipped;
      if (typeof skipped === 'boolean') {
        setInView(!skipped);
      }
    };
    el.addEventListener('contentvisibilityautostatechange', onContentVis);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);

    return () => {
      el.removeEventListener('contentvisibilityautostatechange', onContentVis);
      observer.disconnect();
    };
  }, [ref]);

  return inView && docVisible;
}
