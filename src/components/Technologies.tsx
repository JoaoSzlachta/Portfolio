import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  OTHER_TECHNOLOGIES,
  PRIMARY_TECHNOLOGIES,
} from '../data/technologies';
import type { TechItem } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/portfolio';

interface TechGridProps {
  items: TechItem[];
}

function TechGrid({ items }: TechGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((tech) => (
        <div
          key={tech.id}
          className="flex flex-col items-center justify-center gap-3 border border-line bg-elevated p-5 text-center transition-colors hover:border-accent"
        >
          <div className="flex h-16 w-16 items-center justify-center">
            {tech.icon ? (
              <FontAwesomeIcon
                icon={tech.icon}
                className="text-[3.25rem]"
                style={{ color: tech.iconColor }}
              />
            ) : (
              tech.image && (
                <div className="flex h-14 w-14 items-center justify-center rounded-md bg-white/95 p-1.5">
                  <img
                    src={resolveAssetUrl(tech.image)}
                    alt={tech.imageAlt ?? `${tech.name} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
              )
            )}
          </div>
          <span className="text-sm font-semibold tracking-wide text-ink">
            {tech.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export function Technologies() {
  return (
    <section
      id="technologies"
      className="flex min-h-[86dvh] w-full scroll-mt-14 items-center border-t border-line bg-canvas px-6 py-16 sm:px-12 md:scroll-mt-0 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <div>
          <h2 className="m-0 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-tight text-ink">
            Tecnologias mais usadas
          </h2>
          <p className="mt-3 mb-7 max-w-[66ch] text-base leading-relaxed text-ink-muted">
            Desde o início dos meus estudos na área da tecnologia tive a
            oportunidade de trabalhar com várias tecnologias, plataformas e
            recursos. Dentre as que mais utilizei estão HTML, CSS e JavaScript.
            Por conta do trabalho, tenho usado a plataforma de Low-Code Mendix,
            e para explorar o <em>creative coding</em> estudo o P5.js.
          </p>
          <TechGrid items={PRIMARY_TECHNOLOGIES} />
        </div>

        <div className="border-t border-line pt-10">
          <h3 className="m-0 font-display text-[clamp(1.5rem,2.8vw,2.15rem)] font-semibold leading-tight text-ink">
            Outras tecnologias
          </h3>
          <p className="mt-2 mb-6 max-w-[66ch] text-base leading-relaxed text-ink-muted">
            Recursos, linguagens ou programas que já utilizei em projetos e
            estudos.
          </p>
          <TechGrid items={OTHER_TECHNOLOGIES} />
        </div>
      </div>
    </section>
  );
}
