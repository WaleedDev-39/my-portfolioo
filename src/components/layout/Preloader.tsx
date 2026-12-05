'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, registerGsapPlugins } from '@/lib/animations/gsapRegistry';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './Preloader.module.scss';

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const identityRef = useRef<HTMLSpanElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    registerGsapPlugins();

    if (reducedMotion || typeof window === 'undefined') {
      const id = requestAnimationFrame(() => {
        setVisible(false);
        onComplete?.();
      });
      return () => cancelAnimationFrame(id);
    }

    if (sessionStorage.getItem('wa_preloader_seen') === '1') {
      const id = requestAnimationFrame(() => {
        setVisible(false);
        onComplete?.();
      });
      return () => cancelAnimationFrame(id);
    }

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem('wa_preloader_seen', '1');
          setVisible(false);
          onComplete?.();
        },
      });

      // Beat 1: Loading identity reveal
      tl.fromTo(
        identityRef.current,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power4.out' }
      )
        // Beat 2: Progress-line animation
        .to(
          fillRef.current,
          { scaleX: 1, duration: 0.65, ease: 'power3.inOut' },
          '-=0.2'
        )
        // Beat 3: Loading percentage transition
        .to(
          counter,
          {
            value: 100,
            duration: 0.65,
            ease: 'power2.out',
            onUpdate: () => setPercent(Math.round(counter.value)),
          },
          '<'
        )
        // Beat 4: Preloader exit-mask transition
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.55,
          ease: 'expo.inOut',
          delay: 0.08,
        });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className={styles.preloader}
      role="status"
      aria-label="Initializing portfolio interface"
    >
      <div className={styles.topRow}>
        <span className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          SYS_BOOT // WALEED_DEV
        </span>
        <span>FAISALABAD · UTC+05:00</span>
      </div>

      <div className={styles.center}>
        <div className={styles.identity}>
          <span ref={identityRef} className={styles.identityInner}>
            MOHAMMAD WALEED AHMAD
          </span>
        </div>
        <p className={styles.subtitle}>
          Full-Stack Engineering · Generative &amp; Agentic AI Systems
        </p>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.metaBar}>
          <span>INITIALIZING RUNTIME MODULES</span>
          <span className={styles.percent}>{String(percent).padStart(2, '0')}%</span>
        </div>
        <div className={styles.track}>
          <div ref={fillRef} className={styles.fill} />
        </div>
      </div>
    </div>
  );
}
