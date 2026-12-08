import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ABOUT_SOCIAL_LINKS } from '../data/technologies';
import { resolveAssetUrl } from '../utils/portfolio';

export function AboutMe() {
  return (
    <section
      id="aboutMe"
      className="flex min-h-[86dvh] w-full scroll-mt-14 items-center border-t border-line bg-band-a px-6 py-16 sm:px-12 md:scroll-mt-0 lg:px-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="flex justify-center lg:col-span-5 lg:justify-start">
          <div className="relative w-full max-w-[380px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 border border-accent/60"
            />
            <img
              src={resolveAssetUrl('assets/myphoto.jpg')}
              alt="Foto de João Pedro Brustolin Szlachta"
              className="relative z-10 aspect-[4/5] w-full border border-line-strong object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
            <h2 className="m-0 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-ink">
              Sobre Mim
            </h2>

            <div className="flex flex-wrap items-center gap-5">
              {ABOUT_SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border-b-2 border-ink pb-0.5 text-sm font-semibold tracking-wider text-ink uppercase no-underline transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <FontAwesomeIcon icon={link.icon} className="text-lg" />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="max-w-[65ch] space-y-4 text-base leading-[1.7] text-ink sm:text-[1.0625rem]">
            <p>
              Prazer, meu nome é{' '}
              <strong className="font-semibold text-ink">
                João Pedro B. Szlachta
              </strong>
              .
            </p>
            <p className="text-ink-muted">
              Sou formado em{' '}
              <span className="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4">
                Ciência da Computação
              </span>{' '}
              pela UniFil (Centro Universitário Filadélfia) e tenho uma
              especialização em{' '}
              <span className="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4">
                Docência no Ensino Superior
              </span>{' '}
              pela UniFil também.
            </p>
            <p className="text-ink-muted">
              Apesar de aprender sobre todas as áreas da computação (Lógica de
              Programação, Back-end, Front-end, IA, DevOps, Gerenciamento de
              Projeto, etc.), o meu interesse caiu quase que por completo no{' '}
              <span className="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4">
                Front-end
              </span>
              . Já usei diferentes tecnologias e ferramentas, buscando sempre
              trazer a melhor experiência para o usuário e, por isso, estudo
              também Design, UX/UI e áreas correlatas.
            </p>
            <p className="text-ink-muted">
              Desenvolvi um gosto por Creative Coding, principalmente por ser uma
              área em que podemos usar códigos de forma não-utilitarista e fazer
              arte com lógica e matemática.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
