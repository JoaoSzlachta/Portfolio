import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/technologies';
import type { NavSectionId, ThemeMode } from '../types/portfolio';
import {
  CloseIcon,
  MenuIcon,
  MoonIcon,
  NavSectionIcon,
  SunIcon,
} from './Icons';

interface NavbarProps {
  activeSection: NavSectionId;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const themeLabel =
    theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro';

  return (
    <>
      {/* Desktop Left Vertical Rail (64px) */}
      <aside className="fixed top-0 left-0 z-40 hidden h-dvh w-16 flex-col items-center justify-between border-r border-line bg-rail/90 py-3 shadow-sm backdrop-blur-md transition-colors md:flex">
        <a
          href="#hero"
          aria-label="João Szlachta — Voltar ao topo"
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-line-strong font-display text-base font-bold tracking-tight text-ink no-underline transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          JS
        </a>

        <nav
          aria-label="Navegação principal"
          className="flex min-h-0 flex-1 items-center justify-center py-2"
        >
          <ul className="m-0 flex list-none flex-col items-center justify-evenly gap-1.5 p-0">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="w-full">
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    title={item.label}
                    className={`group relative flex min-h-11 w-16 flex-col items-center justify-center gap-1 py-1.5 no-underline transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? 'text-accent'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-1 left-0 w-0.5 transition-opacity ${
                        isActive ? 'bg-accent opacity-100' : 'opacity-0'
                      }`}
                    />
                    <NavSectionIcon
                      sectionId={item.id}
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span className="vertical-rail-label text-[10px] leading-none font-medium tracking-[0.12em] uppercase">
                      {item.shortLabel}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={themeLabel}
          aria-pressed={theme === 'dark'}
          title={themeLabel}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
      </aside>

      {/* Mobile Top Header & Slide-Over Drawer */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-line bg-rail/95 px-4 backdrop-blur-sm md:hidden">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-line-strong font-display text-sm font-bold">
            JS
          </span>
          <span className="font-display text-base font-semibold">
            João Szlachta
          </span>
        </a>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            aria-pressed={theme === 'dark'}
            className="flex h-11 w-11 cursor-pointer items-center justify-center text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="flex h-11 w-11 cursor-pointer items-center justify-center text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 top-14 z-30 flex flex-col justify-between bg-rail/98 px-6 py-8 backdrop-blur-md md:hidden"
        >
          <nav aria-label="Navegação móvel">
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-12 items-center gap-3 border-b border-line px-2 py-3 text-lg font-medium no-underline transition-colors ${
                        isActive ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      <NavSectionIcon sectionId={item.id} className="h-5 w-5" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <p className="text-sm text-ink-muted">
            Pressione Esc ou toque em uma seção para fechar.
          </p>
        </div>
      )}
    </>
  );
}
