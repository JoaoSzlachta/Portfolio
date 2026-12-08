import { useEffect, useMemo, useState } from 'react';
import { AboutMe } from './components/AboutMe';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectSection } from './components/ProjectSection';
import { SplashScreen } from './components/SplashScreen';
import { Technologies } from './components/Technologies';
import { ACADEMIC_PROJECTS, PERSONAL_PROJECTS } from './data/projects';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import type { NavSectionId } from './types/portfolio';
import { getGreetingTheme } from './utils/portfolio';

type GateStage = 'gate' | 'exiting' | 'entered';

const SECTION_IDS: readonly NavSectionId[] = [
  'hero',
  'aboutMe',
  'technologies',
  'personal-projects',
  'academic-projects',
];

export function App() {
  const [gateStage, setGateStage] = useState<GateStage>('gate');
  const { theme, toggleTheme } = useTheme();
  const greetingTheme = useMemo(() => getGreetingTheme(theme), [theme]);
  const activeSection = useActiveSection(
    SECTION_IDS,
    gateStage === 'entered',
  );

  useEffect(() => {
    if (gateStage !== 'exiting') {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const delay = prefersReducedMotion ? 0 : 480;

    const timer = window.setTimeout(() => {
      setGateStage('entered');
    }, delay);

    return () => window.clearTimeout(timer);
  }, [gateStage]);

  const handleEnter = () => {
    setGateStage('exiting');
  };

  return (
    <div className="min-h-dvh w-full bg-canvas text-ink">
      {gateStage !== 'entered' && (
        <SplashScreen
          greeting={greetingTheme}
          isExiting={gateStage === 'exiting'}
          theme={theme}
          onToggleTheme={toggleTheme}
          onEnter={handleEnter}
        />
      )}

      {gateStage !== 'gate' && (
        <>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-20 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast focus:outline-2 focus:outline-offset-2 focus:outline-ink"
          >
            Pular para o conteúdo
          </a>

          <Navbar
            activeSection={activeSection}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <div className="animate-content-reveal md:pl-16">
            <main id="main-content" tabIndex={-1} className="w-full outline-none">
              <Hero theme={theme} />
              <AboutMe />
              <Technologies />
              <ProjectSection
                id="personal-projects"
                title="Projetos Pessoais"
                description="Projetos desenvolvidos durante estudos independentes e experimentações em front-end e creative coding."
                githubHref="https://github.com/JoaoSzlachta"
                categories={PERSONAL_PROJECTS}
                surfaceVariant="band-b"
              />
              <ProjectSection
                id="academic-projects"
                title="Projetos Acadêmicos"
                description="Trabalhos, pesquisas e aplicações realizados durante a graduação em Ciência da Computação na UniFil."
                githubHref="https://github.com/JoaoBSzlachta"
                categories={ACADEMIC_PROJECTS}
                surfaceVariant="band-a"
              />
            </main>
            <Footer />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
