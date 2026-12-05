'use client';

import { useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '@/lib/animations/gsapRegistry';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './MagneticButton.module.scss';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  showArrow?: boolean;
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
}

export function MagneticButton({
  children,
  href,
  external = false,
  onClick,
  variant = 'primary',
  showArrow = true,
  icon,
  className = '',
  ariaLabel,
  type = 'button',
  strength = 0.28,
}: MagneticButtonProps) {
  const elRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !elRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = elRef.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);

    gsap.to(elRef.current, {
      x: relX * strength,
      y: relY * strength,
      duration: 0.32,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  const handleMouseLeave = () => {
    if (!elRef.current) return;
    gsap.to(elRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.45)',
      overwrite: 'auto',
    });
  };

  const commonClass = `${styles.btn} ${className}`.trim();
  const content = (
    <span className={styles.inner}>
      <span>{children}</span>
      {icon ? <span className={styles.arrow}>{icon}</span> : null}
      {!icon && showArrow ? (
        <span className={styles.arrow} aria-hidden="true">
          <ArrowUpRight size={15} strokeWidth={2} />
        </span>
      ) : null}
    </span>
  );

  if (href) {
    if (external) {
      return (
        <a
          ref={(node) => {
            elRef.current = node;
          }}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={commonClass}
          data-variant={variant}
          data-cursor="magnetic"
          aria-label={ariaLabel}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        className={commonClass}
        data-variant={variant}
        data-cursor="magnetic"
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={type}
      onClick={onClick}
      className={commonClass}
      data-variant={variant}
      data-cursor="magnetic"
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {content}
    </button>
  );
}
