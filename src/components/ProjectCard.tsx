import type { DescriptionSegment, Project } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/portfolio';

interface ProjectCardProps {
  project: Project;
}

function renderSegment(segment: DescriptionSegment, index: number) {
  switch (segment.type) {
    case 'text':
      return <span key={index}>{segment.text}</span>;
    case 'emphasis':
      return <em key={index}>{segment.text}</em>;
    case 'underline':
      return (
        <span
          key={index}
          className="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4"
        >
          {segment.text}
        </span>
      );
    case 'link':
      return (
        <a
          key={index}
          href={segment.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {segment.text}
        </a>
      );
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  const imageNode = (
    <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-band-b">
      <img
        src={resolveAssetUrl(project.image)}
        alt={project.altText}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );

  return (
    <article className="group flex flex-col border border-line bg-elevated transition-colors hover:border-accent">
      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir projeto ${project.title}`}
          className="block w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          {imageNode}
        </a>
      ) : (
        imageNode
      )}

      <div className="flex flex-grow flex-col justify-between gap-5 p-6">
        <div>
          <h4 className="m-0 font-display text-xl font-semibold text-ink">
            {project.title}
          </h4>

          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-ink-muted sm:text-base">
            {project.description.map((segment, index) =>
              renderSegment(segment, index),
            )}
          </p>
        </div>

        <div>
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center border border-accent bg-accent px-5 py-2 text-xs font-semibold tracking-[0.12em] text-accent-contrast uppercase no-underline transition-colors hover:border-accent-hover hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Ver projeto
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center border border-line-strong px-4 py-2 text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
              {project.unavailableLabel ?? 'Indisponível'}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
