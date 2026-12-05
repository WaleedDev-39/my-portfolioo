'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowDown, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import { PROFILE } from '@/data/profile';
import { HeroCanvas } from '@/components/three/HeroCanvas';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ScrambleText } from '@/components/ui/ScrambleText';
import { useSmoothScroll } from '@/components/layout/SmoothScrollProvider';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/lib/animations/gsapRegistry';
import styles from './HeroSection.module.scss';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const portraitFrameRef = useRef<HTMLDivElement | null>(null);
  const scrollArrowRef = useRef<HTMLSpanElement | null>(null);
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  // Beats 9-20: Hero entrance, portrait mask, grid parallax, scroll cue & hero-to-about transition
  useGSAP(
    () => {
      registerGsapPlugins();
      if (reducedMotion) return;

      const preloaderSeen =
        typeof window !== 'undefined' &&
        sessionStorage.getItem('wa_preloader_seen') === '1';
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        delay: preloaderSeen ? 0.1 : 0.75,
      });

      // Beat 9: Hero eyebrow entrance
      tl.from('[data-hero="eyebrow"]', { y: 18, opacity: 0, duration: 0.6 })
        // Beat 10: Hero headline line-by-line reveal
        .from(
          '[data-hero="title-line"]',
          { yPercent: 45, opacity: 0, stagger: 0.1, duration: 0.75 },
          '-=0.35'
        )
        // Beat 12: Professional descriptor reveal
        .from(
          '[data-hero="descriptor"]',
          { y: 20, opacity: 0, stagger: 0.08, duration: 0.65 },
          '-=0.45'
        )
        // Beat 13: Portrait mask reveal
        .fromTo(
          portraitFrameRef.current,
          { clipPath: 'inset(18% 0% 0% 0%)', opacity: 0, scale: 0.94 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            scale: 1,
            duration: 0.95,
            ease: 'expo.out',
          },
          '-=0.65'
        )
        // Beat 15: Digital telemetry / particles entrance
        .from(
          '[data-hero="telemetry"]',
          { scale: 0.88, opacity: 0, stagger: 0.09, duration: 0.55 },
          '-=0.55'
        );

      // Beat 11: Subtle periodic headline accent glitch pulse
      gsap.to('[data-hero="accent-word"]', {
        skewX: -3,
        duration: 0.08,
        repeat: 1,
        yoyo: true,
        repeatDelay: 5.5,
        ease: 'none',
      });

      // Beat 19: Scroll indicator animation
      gsap.to(scrollArrowRef.current, {
        y: 6,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Beat 16 & 20: Background grid parallax + Hero-to-About scroll transition
      if (gridRef.current) {
        gsap.to(gridRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (portraitFrameRef.current) {
        gsap.to(portraitFrameRef.current, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  // Beat 14: Interactive portrait tilt / distortion response on hover
  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !portraitFrameRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(portraitFrameRef.current, {
      rotateY: nx * 10,
      rotateX: -ny * 8,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handlePortraitLeave = () => {
    if (!portraitFrameRef.current) return;
    gsap.to(portraitFrameRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.65,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  return (
    <section id="hero" ref={sectionRef} className={styles.hero}>
      <HeroCanvas />
      <div ref={gridRef} className={styles.parallaxGrid} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.leftCol}>
          <div className={styles.eyebrowRow} data-hero="eyebrow">
            <span className={styles.livePulse} aria-hidden="true" />
            <ScrambleText text={PROFILE.hero.eyebrow} />
          </div>

          <div className={styles.titleWrap}>
            <h1 id="main-heading" tabIndex={-1} className={styles.title}>
              <span className={styles.titleLine} data-hero="title-line">
                MOHAMMAD
              </span>
              <span className={styles.titleLine} data-hero="title-line">
                <span className={styles.titleAccent} data-hero="accent-word">
                  WALEED
                </span>{' '}
                AHMAD
              </span>
            </h1>
          </div>

          <p className={styles.roleLine} data-hero="descriptor">
            {PROFILE.identity.headline}
          </p>

          <p className={styles.intro} data-hero="descriptor">
            {PROFILE.hero.intro}
          </p>

          <div className={styles.codeStrip} data-hero="descriptor">
            {PROFILE.hero.codeFragments.map((frag) => (
              <code key={frag} className={styles.codeChip}>
                <Terminal size={12} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" />
                {frag}
              </code>
            ))}
          </div>

          <div className={styles.ctaRow} data-hero="descriptor">
            <MagneticButton
              onClick={() => scrollTo('#projects')}
              variant="primary"
            >
              View Projects
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo('#contact')}
              variant="secondary"
            >
              Contact Me
            </MagneticButton>
            <div className={styles.socialGroup}>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialPill}
                aria-label="GitHub Profile"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialPill}
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.rightCol}>
          <div
            className={styles.portraitStage}
            onPointerMove={handlePortraitMove}
            onPointerLeave={handlePortraitLeave}
          >
            <div className={styles.stageGlow} aria-hidden="true" />
            <div className={styles.ringOuter} aria-hidden="true" />
            <div className={styles.ringInner} aria-hidden="true" />

            <div ref={portraitFrameRef} className={styles.portraitFrame}>
              {/* RGB chromatic glitch ghost layers on hover */}
              <Image
                src={PROFILE.images.heroCutout.src}
                alt=""
                width={PROFILE.images.heroCutout.width}
                height={PROFILE.images.heroCutout.height}
                className={styles.cutoutCyan}
                aria-hidden="true"
                sizes="(max-width: 768px) 85vw, 460px"
              />
              <Image
                src={PROFILE.images.heroCutout.src}
                alt=""
                width={PROFILE.images.heroCutout.width}
                height={PROFILE.images.heroCutout.height}
                className={styles.cutoutMagenta}
                aria-hidden="true"
                sizes="(max-width: 768px) 85vw, 460px"
              />
              {/* Primary transparent cutout portrait (LCP priority) */}
              <Image
                src={PROFILE.images.heroCutout.src}
                alt={PROFILE.images.heroCutout.alt}
                width={PROFILE.images.heroCutout.width}
                height={PROFILE.images.heroCutout.height}
                priority
                fetchPriority="high"
                className={styles.cutoutPrimary}
                sizes="(max-width: 768px) 85vw, 460px"
              />
              <div className={styles.scanBeam} aria-hidden="true" />
            </div>

            {PROFILE.hero.telemetry.map((item, idx) => (
              <div
                key={item.label}
                className={styles.telemetryTag}
                data-pos={idx}
                data-hero="telemetry"
              >
                <span className={styles.tagKey}>{item.label}</span>
                <span className={styles.tagVal} data-tone={item.tone}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.mobileTelemetryGrid}>
            {PROFILE.hero.telemetry.map((item) => (
              <div key={item.label} className={styles.mobileTelemetryCard}>
                <span className={styles.tagKey}>{item.label}</span>
                <span className={styles.tagVal} data-tone={item.tone}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.scrollCue}>
        <span>{PROFILE.identity.availabilityNote}</span>
        <button
          type="button"
          className={styles.scrollBtn}
          onClick={() => scrollTo('#about')}
        >
          <span>SCROLL TO EXPLORE</span>
          <span ref={scrollArrowRef} className={styles.scrollArrow} aria-hidden="true">
            <ArrowDown size={15} />
          </span>
        </button>
      </div>
    </section>
  );
}
