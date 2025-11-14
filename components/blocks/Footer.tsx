export function Footer() {
  return (
    <footer className="border-t border-[var(--glitch)]/20 py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-[var(--glitch-2)] text-sm">
          © {new Date().getFullYear()} Bagui.
        </div>
        <nav className="flex gap-6 text-sm text-[var(--text)]">
          <a href="#servicos" className="hover:text-[var(--glitch)]">
            Serviços
          </a>
          <a href="#cases" className="hover:text-[var(--glitch)]">
            Cases
          </a>
          <a href="#depoimentos" className="hover:text-[var(--glitch)]">
            Depoimentos
          </a>
          <a href="#sobre" className="hover:text-[var(--glitch)]">
            Sobre
          </a>
          <a href="/politica" className="hover:text-[var(--glitch-2)]">
            Política
          </a>
        </nav>
      </div>
    </footer>
  );
}
