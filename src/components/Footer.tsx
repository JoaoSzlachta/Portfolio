export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-line bg-rail px-6 py-8 text-center text-sm text-ink-muted">
      <p className="m-0 tabular-nums">
        &copy; {currentYear} João Pedro Brustolin Szlachta. Todos os direitos
        reservados.
      </p>
    </footer>
  );
}
