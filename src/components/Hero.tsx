import { useRef } from 'react';
import type { ThemeMode } from '../types/portfolio';
import { FlowFieldCanvas } from './FlowFieldCanvas';
import { ArrowDownIcon } from './Icons';

interface HeroProps {
  theme: ThemeMode;
}

export function Hero({ theme }: HeroProps) {
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <section
      id="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[86dvh] w-full flex-col justify-between overflow-hidden bg-[var(--hero-canvas-bg)] px-6 pt-24 pb-10 text-[var(--hero-canvas-ink)] sm:px-12 md:pt-16 lg:px-20"
    >
      <FlowFieldCanvas theme={theme} pointerRef={pointerRef} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/35"
      />

      <div className="relative z-10 my-auto max-w-4xl py-10">
        <h1 className="m-0 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#EDF4ED]">
          João Pedro B. Szlachta
        </h1>

        <p className="mt-3 text-sm font-normal tracking-[0.18em] text-[#5EEAD4] lowercase sm:text-base">
          front-end / ux-ui / creative coding
        </p>

        <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[var(--hero-canvas-muted)] sm:text-lg">
          Cientista da Computação construindo interfaces web claras, acessíveis
          e expressivas — unindo engenharia front-end, design de experiência e
          arte generativa com código.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#personal-projects"
            className="inline-flex min-h-11 items-center border border-[#2DD4BF] bg-[#2DD4BF] px-6 py-2.5 text-sm font-semibold tracking-wider text-[#08131B] uppercase no-underline transition-colors hover:bg-[#5EEAD4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Ver projetos
          </a>
          <a
            href="#aboutMe"
            className="inline-flex min-h-11 items-center border border-white/30 px-6 py-2.5 text-sm font-semibold tracking-wider text-[#EDF4ED] uppercase no-underline transition-colors hover:border-[#2DD4BF] hover:text-[#2DD4BF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Sobre mim
          </a>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4 text-xs tracking-[0.14em] text-[var(--hero-canvas-muted)] uppercase">
        <span>Rolagem para explorar</span>
        <a
          href="#aboutMe"
          aria-label="Descer para a seção Sobre Mim"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#EDF4ED] no-underline transition-colors hover:border-[#2DD4BF] hover:text-[#2DD4BF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ArrowDownIcon />
        </a>
      </div>
    </section>
  );
}
