import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { ProjectCategory } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectSectionProps {
  id: string;
  title: string;
  description: string;
  githubHref: string;
  categories: ProjectCategory[];
  surfaceVariant: 'band-a' | 'band-b';
}

export function ProjectSection({
  id,
  title,
  description,
  githubHref,
  categories,
  surfaceVariant,
}: ProjectSectionProps) {
  const surfaceClass =
    surfaceVariant === 'band-a' ? 'bg-band-a' : 'bg-band-b';

  return (
    <section
      id={id}
      className={`flex min-h-[86dvh] w-full scroll-mt-14 items-center border-t border-line px-6 py-16 sm:px-12 md:scroll-mt-0 lg:px-20 ${surfaceClass}`}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="m-0 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-ink">
              {title}
            </h2>
            <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-ink-muted">
              {description}
            </p>
          </div>

          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start border-b-2 border-ink pb-0.5 text-sm font-semibold tracking-wider text-ink uppercase no-underline transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:self-end"
          >
            <FontAwesomeIcon icon={faGithub} className="text-lg" />
            <span>GitHub</span>
          </a>
        </div>

        <div className="flex flex-col gap-12">
          {categories.map((category) => (
            <div key={category.id}>
              <h3 className="mb-5 font-display text-2xl font-medium text-ink">
                {category.section}
              </h3>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {category.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
