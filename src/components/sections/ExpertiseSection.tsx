'use client';

import { useRef } from 'react';
import { Bot, Cpu, Layers } from 'lucide-react';
import { EXPERTISE_DOMAINS } from '@/data/expertise';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, registerGsapPlugins, useGSAP } from '@/lib/animations/gsapRegistry';
import styles from './ExpertiseSection.module.scss';

const DOMAIN_ICONS = {
  'full-stack': Layers,
  'generative-ai': Cpu,
  'agentic-ai': Bot,
};

export function ExpertiseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  // Beats 26-29: Expertise title reveal, staggered panels, border sweep & tag stagger
  useGSAP(
    () => {
      registerGsapPlugins();
      if (reducedMotion) return;

      // Beat 26: Expertise title reveal
      gsap.from('[data-expertise="header"]', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Beat 27: Expertise panels staggered entrance
      gsap.from('[data-expertise="panel"]', {
        y: 36,
        opacity: 0,
        stagger: 0.14,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-expertise="grid"]',
          start: 'top 82%',
          once: true,
        },
      });

      // Beat 29: Technology tags staggered reveal
      gsap.from('[data-expertise="tag"]', {
        scale: 0.88,
        opacity: 0,
        stagger: { each: 0.025, from: 'start' },
        duration: 0.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '[data-expertise="grid"]',
          start: 'top 76%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="expertise" ref={sectionRef} className={styles.expertise}>
      <div className={styles.container}>
        <div className={styles.header} data-expertise="header">
          <SectionLabel text="03 // CORE EXPERTISE" tone="violet" />
          <h2 className={`${styles.heading} hover-kinetic-text`}>
            Three disciplines, one unified engineering pipeline.
          </h2>
          <p className={styles.sub}>
            Combining full-stack web architecture, Gemini-powered generative intelligence,
            and asynchronous agentic workflows—grounded in verified project deliverables.
          </p>
        </div>

        <div className={styles.grid} data-expertise="grid">
          {EXPERTISE_DOMAINS.map((domain) => {
            const Icon =
              DOMAIN_ICONS[domain.id as keyof typeof DOMAIN_ICONS] ?? Layers;
            return (
              <article
                key={domain.id}
                className={styles.panel}
                data-tone={domain.tone}
                data-expertise="panel"
              >
                <div className={styles.panelTop}>
                  <div className={styles.panelHead}>
                    <span className={styles.indexNum}>{domain.index}</span>
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  </div>

                  <span className={styles.subtitle}>{domain.subtitle}</span>
                  <h3 className={`${styles.panelTitle} hover-kinetic-text`}>
                    {domain.title}
                  </h3>
                  <p className={styles.panelDesc}>{domain.description}</p>

                  <ul className={styles.capList}>
                    {domain.capabilities.map((cap) => (
                      <li key={cap} className={styles.capItem}>
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.tagRow}>
                  {domain.stack.map((tech) => (
                    <span key={tech} className={styles.tag} data-expertise="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
