'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { PROFILE } from '@/data/profile';
import { TIMELINE_ITEMS } from '@/data/experience';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, registerGsapPlugins, useGSAP } from '@/lib/animations/gsapRegistry';
import styles from './ExperienceSection.module.scss';

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  // Beat 39: Experience timeline drawing and milestone reveal
  useGSAP(
    () => {
      registerGsapPlugins();
      if (reducedMotion) return;

      if (railFillRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-exp="timeline"]',
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: true,
            },
          }
        );
      }

      gsap.from('[data-exp="milestone"]', {
        x: 24,
        opacity: 0,
        stagger: 0.14,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-exp="timeline"]',
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="experience" ref={sectionRef} className={styles.experience}>
      <div className={styles.container}>
        <div className={styles.stickyCol}>
          <SectionLabel text="07 // EXPERIENCE & EDUCATION" tone="violet" />
          <h2 className={`${styles.heading} hover-kinetic-text`}>
            Verified academic context &amp; engineering milestones.
          </h2>
          <p className={styles.sub}>
            Built exclusively from verified GitHub repositories and UAF context—with
            clean editable slots reserved for LinkedIn experience details.
          </p>

          <div className={styles.formalCard}>
            <Image
              src={PROFILE.images.formalPortrait.src}
              alt={PROFILE.images.formalPortrait.alt}
              width={PROFILE.images.formalPortrait.width}
              height={PROFILE.images.formalPortrait.height}
              className={styles.formalImg}
              loading="lazy"
              sizes="(max-width: 1024px) 90vw, 390px"
            />
            <div className={styles.formalOverlay} aria-hidden="true" />
            <div className={styles.formalCaption}>
              <span>UAF ALUMNI · COMPLETED</span>
              <span>PKT · UTC+05</span>
            </div>
          </div>
        </div>

        <div className={styles.timelineCol} data-exp="timeline">
          <div className={styles.railTrack} aria-hidden="true">
            <div ref={railFillRef} className={styles.railFill} />
          </div>

          <ol className={styles.timelineList}>
            {TIMELINE_ITEMS.map((item) => (
              <li
                key={item.id}
                className={styles.milestone}
                data-tone={item.tone}
                data-exp="milestone"
              >
                <span className={styles.nodeDot} aria-hidden="true" />
                <div className={styles.mHeader}>
                  <span className={styles.mCategory}>
                    {item.category} · {item.period}
                  </span>
                  <span className={styles.mStatus}>{item.status}</span>
                </div>

                <h3 className={`${styles.mTitle} hover-kinetic-text`}>
                  {item.title}
                </h3>
                <p className={styles.mMeta}>
                  {item.organization} — {item.location}
                </p>
                <p className={styles.mDesc}>{item.description}</p>

                <div className={styles.mTags}>
                  {item.tags.map((tag) => (
                    <span key={tag} className={styles.mTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
