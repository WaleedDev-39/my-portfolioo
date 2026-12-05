import { PROFILE } from '@/data/profile';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} {PROFILE.identity.fullName} ·{' '}
          {PROFILE.identity.location.city}, {PROFILE.identity.location.country} (
          {PROFILE.identity.location.timezone})
        </p>
        <div className={styles.links}>
          <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
            GitHub ({PROFILE.links.githubHandle})
          </a>
          <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.links.email}`}>{PROFILE.links.email}</a>
        </div>
      </div>
    </footer>
  );
}
