'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { PROFILE } from '@/data/profile';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ScrambleText } from '@/components/ui/ScrambleText';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  gsap,
  registerGsapPlugins,
  SplitText,
  useGSAP,
} from '@/lib/animations/gsapRegistry';
import styles from './AboutSection.module.scss';

const VERIFIED_METRICS = [
  { count: 3, suffix: '', label: 'Core AI & Web Disciplines' },
  { count: 2, suffix: '+', label: 'Flagship Full-Stack Systems' },
  { count: 5, prefix: 'UTC+', suffix: '', label: 'Faisalabad Timezone' },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  // Beats 21-25: Label reveal, SplitText heading, staggered paragraphs, portrait clip, verified numbers count-up
  useGSAP(
    () => {
      registerGsapPlugins();
      if (reducedMotion) return;

      // Beat 21: Section label reveal
      gsap.from('[data-about="label"]', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Beat 22: About heading SplitText animation
      let split: SplitText | null = null;
      if (headingRef.current) {
        split = new SplitText(headingRef.current, { type: 'words,lines' });
        gsap.from(split.words, {
          yPercent: 55,
          opacity: 0,
          stagger: 0.04,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }

      // Beat 23: Paragraph staggered reveal
      gsap.from('[data-about="para"]', {
        y: 24,
        opacity: 0,
        stagger: 0.12,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-about="para-group"]',
          start: 'top 82%',
          once: true,
        },
      });

      // Beat 24: Portrait clipping transition
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.0,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: portraitRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Beat 25: Verified numerical count-up (only real verified numbers)
      const numEls = gsap.utils.toArray<HTMLElement>('[data-about="count"]');
      numEls.forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            const numStr = String(Math.round(obj.val)).padStart(2, '0');
            el.textContent = `${prefix}${numStr}${suffix}`;
          },
        });
      });

      return () => {
        split?.revert();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="about" ref={sectionRef} className={styles.about}>
      <div className={styles.container}>
        <div className={styles.contentCol}>
          <div data-about="label">
            <SectionLabel text={PROFILE.about.eyebrow} tone="cyan" />
          </div>

          <h2 ref={headingRef} className={`${styles.heading} hover-kinetic-text`}>
            {PROFILE.about.heading}
          </h2>

          <div className={styles.paragraphs} data-about="para-group">
            {PROFILE.about.paragraphs.map((p, idx) => (
              <p key={idx} data-about="para">
                {p}
              </p>
            ))}
          </div>

          <div className={styles.philosophy} data-about="para">
            <span className={styles.philosophyLabel}>
              <ScrambleText text={PROFILE.about.philosophy.label} />
            </span>
            <p className={styles.philosophyText}>{PROFILE.about.philosophy.statement}</p>
          </div>

          <dl className={styles.metaGrid} data-about="para">
            {PROFILE.about.metadata.map((item) => (
              <div key={item.key} className={styles.metaRow}>
                <dt className={styles.metaKey}>{item.key}</dt>
                <dd className={styles.metaValue}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.visualCol}>
          <div ref={portraitRef} className={styles.portraitFrame}>
            <Image
              src={PROFILE.images.aboutPortrait.src}
              alt={PROFILE.images.aboutPortrait.alt}
              width={PROFILE.images.aboutPortrait.width}
              height={PROFILE.images.aboutPortrait.height}
              className={styles.portraitImg}
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 440px"
            />
            <div className={styles.portraitOverlay} aria-hidden="true" />
            <div className={styles.portraitCaption}>
              <span>{PROFILE.identity.displayName.toUpperCase()}</span>
              <span>UAF · FAISALABAD</span>
            </div>
          </div>

          <div className={styles.metricsRow}>
            {VERIFIED_METRICS.map((m) => (
              <div key={m.label} className={styles.metricBox}>
                <span
                  className={styles.metricNumber}
                  data-about="count"
                  data-target={m.count}
                  data-prefix={m.prefix ?? ''}
                  data-suffix={m.suffix ?? ''}
                >
                  {m.prefix ?? ''}
                  {String(m.count).padStart(2, '0')}
                  {m.suffix ?? ''}
                </span>
                <span className={styles.metricLabel}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
