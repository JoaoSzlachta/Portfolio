import type { CSSProperties } from 'react';
import type { GreetingTheme, ThemeMode } from '../types/portfolio';
import { MoonIcon, SunIcon } from './Icons';

interface SplashScreenProps {
  greeting: GreetingTheme;
  isExiting: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onEnter: () => void;
}

export function SplashScreen({
  greeting,
  isExiting,
  theme,
  onToggleTheme,
  onEnter,
}: SplashScreenProps) {
  const buttonVars = {
    '--accent': greeting.accentColor,
    '--accent-fg': theme === 'dark' ? '#0B1120' : '#FFFFFF',
  } as CSSProperties;

  return (
    <div
      aria-hidden={isExiting}
      className={`fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-center bg-canvas px-6 text-center text-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? 'pointer-events-none -translate-y-6 scale-[1.03] opacity-0'
          : 'translate-y-0 scale-100 opacity-100'
      }`}
    >
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
        aria-pressed={theme === 'dark'}
        className="absolute top-5 right-5 flex h-11 w-11 cursor-pointer items-center justify-center border border-line-strong text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>

      <div className="flex max-w-2xl flex-col items-center gap-5">
        <h1
          className="text-[clamp(2.75rem,6vw,4.5rem)] font-extrabold uppercase leading-tight underline decoration-2 underline-offset-8"
          style={{
            color: greeting.accentColor,
            textDecorationColor: greeting.accentColor,
          }}
        >
          {greeting.message}
        </h1>

        <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-snug text-ink">
          Clique no botão para acessar!
        </p>

        <button
          type="button"
          onClick={onEnter}
          disabled={isExiting}
          aria-label="Acessar portfólio"
          style={buttonVars}
          className="mt-2 flex h-16 w-32 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--accent)] bg-transparent text-4xl font-normal text-[var(--accent)] transition-all duration-200 ease-in-out hover:h-24 hover:w-48 hover:bg-[var(--accent)] hover:text-5xl hover:text-[var(--accent-fg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {'</>'}
        </button>
      </div>
    </div>
  );
}
