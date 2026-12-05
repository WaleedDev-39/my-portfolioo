import { MagneticButton } from '@/components/ui/MagneticButton';
import { SectionLabel } from '@/components/ui/SectionLabel';
import styles from './NotFound.module.scss';

export default function NotFound() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.card}>
        <SectionLabel text="ERR // ROUTE_NOT_FOUND" tone="magenta" />
        <p className={styles.code}>404</p>
        <h1 id="main-heading" tabIndex={-1} className={styles.title}>
          Signal lost in this sector.
        </h1>
        <p className={styles.desc}>
          The requested route does not exist or has been relocated. Return to the main
          portfolio index to explore projects, expertise, and verified credentials.
        </p>
        <div className={styles.actions}>
          <MagneticButton href="/" variant="primary">
            Return Home
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
