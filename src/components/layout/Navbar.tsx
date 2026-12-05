'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import { NAVIGATION_ITEMS } from '@/data/navigation';
import { PROFILE } from '@/data/profile';
import { gsap, registerGsapPlugins } from '@/lib/animations/gsapRegistry';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useSmoothScroll } from './SmoothScrollProvider';
import styles from './Navbar.module.scss';

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [activeId, setActiveId] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  // Beat 5: Navigation entrance reveal
  useEffect(() => {
    registerGsapPlugins();
    if (reducedMotion || !headerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -24,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        delay: 0.15,
      });
    }, headerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Track scroll & active section via IntersectionObserver
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!isHome) {
      return () => window.removeEventListener('scroll', onScroll);
    }

    const sectionIds = NAVIGATION_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [isHome]);

  // Escape key closes mobile drawer
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    href: string
  ) => {
    setMenuOpen(false);
    if (isHome) {
      e.preventDefault();
      scrollTo(`#${id}`);
      setActiveId(id);
    } else if (href.startsWith('/#')) {
      // Allow Next.js Link to navigate back to home anchor
    }
  };

  return (
    <>
      <header ref={headerRef} className={styles.header} data-scrolled={scrolled}>
        <div className={styles.inner}>
          <Link
            href="/"
            className={styles.brand}
            aria-label={`${PROFILE.identity.fullName} Home`}
          >
            <span className={styles.brandGlyph} aria-hidden="true">
              W
            </span>
            <span>WALEED.DEV</span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary">
            <ul className={styles.navList}>
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = isHome && activeId === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id, item.href)}
                      className={styles.navLink}
                      data-active={isActive}
                    >
                      <span className={styles.navIndex}>{item.index}</span>
                      <span className={styles.navTextWrap}>
                        <span className={styles.navTextPrimary}>{item.label}</span>
                        <span className={styles.navTextClone} aria-hidden="true">
                          {item.label}
                        </span>
                      </span>
                      {/* Beat 6: Active navigation underline movement */}
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-underline"
                          className={styles.activeBar}
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIconLink}
              aria-label="GitHub Profile"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIconLink}
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={17} />
            </a>
            <button
              type="button"
              className={styles.menuToggle}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Beats 7 & 8: Mobile menu staggered reveal & closing transition */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            className={styles.mobileDrawer}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Mobile">
              <ul className={styles.mobileList}>
                {NAVIGATION_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={reducedMotion ? false : { opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.28 }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id, item.href)}
                      className={styles.mobileLink}
                      data-active={isHome && activeId === item.id}
                    >
                      <span>{item.label}</span>
                      <span className={styles.mobileIndex}>{item.index}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className={styles.mobileFooter}>
              <span>{PROFILE.identity.headline}</span>
              <div className={styles.mobileSocialRow}>
                <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href={`mailto:${PROFILE.links.email}`}>Email</a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
