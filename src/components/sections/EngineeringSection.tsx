'use client';

import { useRef } from 'react';
import { ENGINEERING_NODES } from '@/data/engineering';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, registerGsapPlugins, useGSAP } from '@/lib/animations/gsapRegistry';
import styles from './EngineeringSection.module.scss';

export function EngineeringSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGLineElement | null>(null);
  const reducedMotion = useReducedMotion();

  // Beat 38: Engineering workflow nodes and connecting-line animation
  useGSAP(
    () => {
      registerGsapPlugins();
      if (reducedMotion) return;

      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '[data-engineering="pipeline"]',
            start: 'top 80%',
            once: true,
          },
        });
      }

      gsap.from('[data-engineering="node"]', {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-engineering="pipeline"]',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="engineering" ref={sectionRef} className={styles.engineering}>
      <div className={styles.container}>
        <div className={styles.header}>
          <SectionLabel text="06 // ENGINEERING APPROACH" tone="cyan" />
          <h2 className={`${styles.heading} hover-kinetic-text`}>
            How systems move from schema to intelligence.
          </h2>
          <p className={styles.sub}>
            Architectural principles practiced directly in my FastAPI/MySQL and Next.js/PostgreSQL
            implementations.
          </p>
        </div>

        <div className={styles.pipelineWrap} data-engineering="pipeline">
          <svg
            className={styles.connectorSvg}
            viewBox="0 0 1000 4"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="2"
              x2="1000"
              y2="2"
              stroke="rgba(32, 38, 48, 0.9)"
              strokeWidth="2"
            />
            <line
              ref={pathRef}
              x1="0"
              y1="2"
              x2="1000"
              y2="2"
              stroke="#36dce7"
              strokeWidth="2"
            />
          </svg>

          <div className={styles.nodesGrid}>
            {ENGINEERING_NODES.map((node) => (
              <article
                key={node.id}
                className={styles.node}
                data-engineering="node"
              >
                <span className={styles.stepBadge}>{node.step}</span>
                <h3 className={`${styles.nodeTitle} hover-kinetic-text`}>
                  {node.title}
                </h3>
                <p className={styles.nodeSummary}>{node.summary}</p>
                <p className={styles.evidenceBox}>{node.evidence}</p>
                <ul className={styles.practiceList}>
                  {node.practices.map((p) => (
                    <li key={p} className={styles.practiceItem}>
                      + {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
