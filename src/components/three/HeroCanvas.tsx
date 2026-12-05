'use client';

import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { useCanvasActive } from '@/hooks/useCanvasActive';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './HeroCanvas.module.scss';

const HeroWebGLScene = dynamic(() => import('./HeroWebGLScene'), {
  ssr: false,
  loading: () => null,
});

const emptySubscribe = () => () => {};

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const webglSupported = useMemo(
    () => (isClient ? detectWebGL() : false),
    [isClient]
  );
  const isActive = useCanvasActive(containerRef);
  const isMobile = useIsMobile(1024);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || isMobile) return;
    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.x = e.clientX / Math.max(window.innerWidth, 1);
      mouseRef.current.y = 1 - e.clientY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reducedMotion, isMobile]);

  const shouldRender3D = webglSupported && !reducedMotion;

  return (
    <div ref={containerRef} className={styles.stage} aria-hidden="true">
      <div className={styles.fallback} />
      {shouldRender3D ? (
        <HeroWebGLScene
          isActive={isActive}
          isMobile={isMobile}
          mouseRef={mouseRef}
        />
      ) : null}
    </div>
  );
}
