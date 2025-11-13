export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-zinc-400 text-sm">
          © {new Date().getFullYear()} Bagui.
        </div>
        <nav className="flex gap-6 text-sm text-zinc-400">
          <a href="#servicos">Serviços</a>
          <a href="#cases">Cases</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#sobre">Sobre</a>
          <a href="/politica">Política</a>
        </nav>
      </div>
    </footer>
  );
}
