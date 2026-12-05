import type { AccentTone } from '@/types/portfolio';
import styles from './SectionLabel.module.scss';

interface SectionLabelProps {
  text: string;
  tone?: AccentTone;
  className?: string;
}

export function SectionLabel({
  text,
  tone = 'cyan',
  className = '',
}: SectionLabelProps) {
  return (
    <div className={`${styles.wrapper} ${className}`.trim()} data-animate="section-label">
      <span className={styles.dot} data-tone={tone} aria-hidden="true" />
      <span className={styles.label}>{text}</span>
    </div>
  );
}
