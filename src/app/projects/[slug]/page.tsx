import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui/BrandIcons';
import { PROJECTS } from '@/data/projects';
import { PROFILE } from '@/data/profile';
import { MagneticButton } from '@/components/ui/MagneticButton';
import styles from './ProjectDetail.module.scss';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: `Project Not Found | ${PROFILE.identity.fullName}` };
  }
  return {
    title: `${project.title} | ${PROFILE.identity.fullName}`,
    description: project.overview,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <article className={styles.page}>
      <div className={styles.container}>
        <Link href="/#projects" className={styles.backLink}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <header className={styles.heroBlock}>
          <div className={styles.metaRow}>
            <span>CASE_STUDY_{project.index}</span>
            <span>/</span>
            <span>{project.domain}</span>
          </div>
          <h1 id="main-heading" tabIndex={-1} className={styles.title}>
            {project.title}
          </h1>
          <p className={styles.subtitle}>{project.subtitle}</p>
          <p className={styles.overview}>{project.overview}</p>
        </header>

        <div className={styles.grid}>
          <section className={styles.panel}>
            <h2 className={styles.panelHeading}>Problem Context</h2>
            <p className={styles.panelText}>{project.problem}</p>
          </section>

          <section className={styles.panel}>
            <h2 className={styles.panelHeading}>My Engineering Contribution</h2>
            <p className={styles.panelText}>{project.contribution}</p>
          </section>
        </div>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Architecture &amp; Capabilities</h2>
          <ul className={styles.list}>
            {project.architecture.map((item) => (
              <li key={item} className={styles.listItem}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Documented Features</h2>
          <ul className={styles.list}>
            {project.features.map((item) => (
              <li key={item} className={styles.listItem}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Technical Stack Breakdown</h2>
          <div className={styles.stackGrid}>
            {project.stack.map((group) => (
              <div key={group.category} className={styles.stackGroup}>
                <span className={styles.stackCat}>{group.category}</span>
                <div className={styles.chips}>
                  {group.items.map((tech) => (
                    <span key={tech} className={styles.chip}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>System Blueprint Snippet</h2>
          <pre className={styles.codeBox}>
            <code>{project.visualPreview.codeSnippet}</code>
          </pre>
        </section>

        <div className={styles.actions}>
          <MagneticButton
            href={project.links.github}
            external
            variant="primary"
            icon={<GithubIcon size={15} />}
          >
            Inspect on GitHub
          </MagneticButton>
          <MagneticButton href="/#contact" variant="secondary">
            Discuss This Architecture
          </MagneticButton>
        </div>

        <nav className={styles.nextRow} aria-label="Next case study">
          <span>NEXT CASE STUDY</span>
          <Link href={`/projects/${nextProject.slug}`} className={styles.nextLink}>
            <span>{nextProject.title}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </article>
  );
}
