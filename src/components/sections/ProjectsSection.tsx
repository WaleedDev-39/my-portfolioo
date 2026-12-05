'use client';

import { useEffect, useRef, useState } from 'react';
import { Layers } from 'lucide-react';
import { GithubIcon } from '@/components/ui/BrandIcons';
import { PROJECTS } from '@/data/projects';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, registerGsapPlugins, useGSAP } from '@/lib/animations/gsapRegistry';
import styles from './ProjectsSection.module.scss';

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const floatRef = useRef<HTMLDivElement | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  // Beats 30-35: Projects heading, showcase sequence, image/blueprint mask, metadata stagger, cursor preview
  useGSAP(
    () => {
      registerGsapPlugins();
      if (reducedMotion) return;

      // Beat 30: Projects heading entrance
      gsap.from('[data-projects="header"]', {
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

      const cards = gsap.utils.toArray<HTMLElement>('[data-projects="showcase"]');
      cards.forEach((card) => {
        // Beat 31: Project showcase scroll sequence
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            once: true,
          },
        });

        // Beat 32: Project blueprint masked reveal
        const visual = card.querySelector('[data-projects="visual"]');
        if (visual) {
          gsap.fromTo(
            visual,
            { clipPath: 'inset(0% 100% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.85,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }

        // Beat 33: Project metadata staggered animation
        const metaItems = card.querySelectorAll('[data-projects="meta"]');
        if (metaItems.length) {
          gsap.from(metaItems, {
            y: 16,
            opacity: 0,
            stagger: 0.06,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              once: true,
            },
          });
        }
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  // Beat 34: Desktop project-preview cursor interaction
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = floatRef.current;
    if (!el) return;

    const moveX = gsap.quickTo(el, 'x', { duration: 0.2, ease: 'power3.out' });
    const moveY = gsap.quickTo(el, 'y', { duration: 0.2, ease: 'power3.out' });

    const onPointerMove = (e: PointerEvent) => {
      if (!hoveredSlug) return;
      moveX(e.clientX);
      moveY(e.clientY);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [hoveredSlug, reducedMotion]);

  const activeProject = PROJECTS.find((p) => p.slug === hoveredSlug);

  return (
    <section id="projects" ref={sectionRef} className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.header} data-projects="header">
          <SectionLabel text="04 // SELECTED PROJECTS" tone="cyan" />
          <h2 className={`${styles.heading} hover-kinetic-text`}>
            Verified builds across web platforms &amp; applied AI.
          </h2>
          <p className={styles.sub}>
            Each entry reflects verified repositories and documented architecture—inspect
            system blueprints below or open the dedicated case-study breakdown.
          </p>
        </div>

        <div className={styles.list}>
          {PROJECTS.map((project) => {
            const flatStack = project.stack.flatMap((group) => group.items);
            return (
              <article
                key={project.slug}
                className={styles.showcase}
                data-tone={project.tone}
                data-projects="showcase"
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
              >
                <div className={styles.infoCol}>
                  <div className={styles.metaTop} data-projects="meta">
                    <span className={styles.projectIndex}>
                      PROJECT_{project.index}
                    </span>
                    <span className={styles.domainBadge}>{project.domain}</span>
                  </div>

                  <h3 className={`${styles.title} hover-kinetic-text`} data-projects="meta">
                    {project.title}
                  </h3>
                  <p className={styles.subtitle} data-projects="meta">
                    {project.subtitle}
                  </p>
                  <p className={styles.overview} data-projects="meta">
                    {project.overview}
                  </p>

                  <div className={styles.detailGrid} data-projects="meta">
                    <div className={styles.detailBlock}>
                      <span className={styles.detailLabel}>Problem Addressed</span>
                      <p className={styles.detailText}>{project.problem}</p>
                    </div>
                    <div className={styles.detailBlock}>
                      <span className={styles.detailLabel}>Engineering Role</span>
                      <p className={styles.detailText}>{project.contribution}</p>
                    </div>
                  </div>

                  <div className={styles.stackRow} data-projects="meta">
                    {flatStack.map((item) => (
                      <span key={item} className={styles.stackChip}>
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className={styles.actionRow} data-projects="meta">
                    <MagneticButton
                      href={`/projects/${project.slug}`}
                      variant="primary"
                    >
                      Open Case Study
                    </MagneticButton>
                    <MagneticButton
                      href={project.links.github}
                      external
                      variant="secondary"
                      icon={<GithubIcon size={15} />}
                    >
                      GitHub
                    </MagneticButton>
                  </div>
                </div>

                <div
                  className={styles.visualCol}
                  data-projects="visual"
                  data-cursor="view"
                >
                  <div className={styles.blueprintBox}>
                    <div className={styles.scanOverlay} aria-hidden="true" />
                    <div className={styles.blueprintHead}>
                      <span className={styles.blueprintBadge}>
                        {project.contextBadge}
                      </span>
                      <Layers size={15} aria-hidden="true" />
                    </div>

                    <ul className={styles.featureList}>
                      {project.features.map((feat) => (
                        <li key={feat} className={styles.featureItem}>
                          <span className={styles.featureBullet} aria-hidden="true">
                            ▸
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <pre className={styles.codePreview}>
                      <code>{project.visualPreview.codeSnippet}</code>
                    </pre>

                    <p className={styles.blueprintCaption}>
                      {project.visualPreview.caption}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div
        ref={floatRef}
        className={styles.floatingPreview}
        data-visible={Boolean(activeProject)}
        aria-hidden="true"
      >
        {activeProject ? `OPEN // ${activeProject.title.toUpperCase()}` : ''}
      </div>
    </section>
  );
}
