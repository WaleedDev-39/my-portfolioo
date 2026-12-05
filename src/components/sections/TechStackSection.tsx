'use client';

import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { TECH_CATEGORIES } from '@/data/technologies';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, registerGsapPlugins, useGSAP } from '@/lib/animations/gsapRegistry';
import styles from './TechStackSection.module.scss';

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const reducedMotion = useReducedMotion();

  const visibleCategories =
    selectedCategory === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  // Beats 36 & 37: Technology category reveal + technology items stagger
  useGSAP(
    () => {
      registerGsapPlugins();
      if (reducedMotion) return;

      // Beat 36: Category cards reveal
      gsap.from('[data-tech="card"]', {
        y: 28,
        opacity: 0,
        stagger: 0.09,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-tech="grid"]',
          start: 'top 82%',
          once: true,
        },
      });

      // Beat 37: Technology rows stagger
      gsap.from('[data-tech="item"]', {
        x: -10,
        opacity: 0,
        stagger: 0.02,
        duration: 0.45,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '[data-tech="grid"]',
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="technologies" ref={sectionRef} className={styles.tech}>
      <div className={styles.container}>
        <div className={styles.topRow}>
          <div className={styles.header}>
            <SectionLabel text="05 // TECHNICAL STACK" tone="amber" />
            <h2 className={`${styles.heading} hover-kinetic-text`}>
              Verified technologies across the stack.
            </h2>
            <p className={styles.sub}>
              Every language, framework, database, and AI library listed below is directly
              evidenced in my public profile and production repositories.
            </p>
          </div>

          <div className={styles.filterBar} role="group" aria-label="Filter technology categories">
            <button
              type="button"
              className={styles.filterBtn}
              data-active={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
            >
              All
            </button>
            {TECH_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={styles.filterBtn}
                data-active={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid} data-tech="grid">
          {visibleCategories.map((cat) => (
            <motion.article
              layout={!reducedMotion}
              key={cat.id}
              className={styles.card}
              data-tone={cat.tone}
              data-tech="card"
            >
              <div className={styles.cardHead}>
                <h3 className={styles.cardTitle}>{cat.label}</h3>
                <span className={styles.cardIndex}>{`//${cat.index}`}</span>
              </div>

              <ul className={styles.itemsList}>
                {cat.items.map((item) => (
                  <li key={item.name} className={styles.itemRow} data-tech="item">
                    <span className={styles.itemLeft}>
                      <span className={styles.itemDot} aria-hidden="true" />
                      <span className={styles.itemName}>{item.name}</span>
                    </span>
                    {item.note ? (
                      <span className={styles.itemNote}>{item.note}</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
