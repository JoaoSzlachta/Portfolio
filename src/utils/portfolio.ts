import type { GreetingTheme, ThemeMode } from '../types/portfolio';

export function resolveAssetUrl(relativePath: string): string {
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

export function getGreetingTheme(
  theme: ThemeMode,
  hour: number = new Date().getHours(),
): GreetingTheme {
  if (hour >= 0 && hour < 12) {
    return {
      message: 'Bom dia',
      accentColor: theme === 'dark' ? '#FF9F1C' : '#B45309',
    };
  }

  if (hour >= 12 && hour < 18) {
    return {
      message: 'Boa tarde',
      accentColor: theme === 'dark' ? '#DE6449' : '#C2410C',
    };
  }

  return {
    message: 'Boa noite',
    accentColor: theme === 'dark' ? '#8EF9F3' : '#007B8F',
  };
}
