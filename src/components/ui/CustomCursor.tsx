'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/animations/gsapRegistry';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './CustomCursor.module.scss';

type CursorState = 'default' | 'magnetic' | 'view';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [cursorState, setCursorState] = useState<CursorState>('default');
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const el = cursorRef.current;
    if (!el) return;

    const setX = gsap.quickTo(el, 'x', { duration: 0.18, ease: 'power3.out' });
    const setY = gsap.quickTo(el, 'y', { duration: 0.18, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      if (!visible) setVisible(true);
      setX(e.clientX);
      setY(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const viewEl = target.closest('[data-cursor="view"]');
      if (viewEl) {
        setCursorState('view');
        return;
      }
      const magEl = target.closest('[data-cursor="magnetic"], a, button');
      if (magEl) {
        setCursorState('magnetic');
        return;
      }
      setCursorState('default');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion, visible]);

  if (reducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      className={styles.cursor}
      data-state={cursorState}
      data-visible={visible}
      aria-hidden="true"
    >
      {cursorState === 'view' ? <span className={styles.label}>VIEW</span> : null}
    </div>
  );
}
