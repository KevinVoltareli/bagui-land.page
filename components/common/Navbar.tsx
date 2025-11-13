"use client";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-backdrop-filter:bg-black/40 border-b border-border">
      <nav className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="#" className="font-bold tracking-tight text-xl">
          <span className="glitch" data-text="Bagui">
            Bagui
          </span>
        </Link>
        <div className="hidden md:flex gap-6 text-sm text-zinc-400">
          <a href="#servicos">Serviços</a>
          <a href="#cases">Cases</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#sobre">Sobre</a>
        </div>
        <a
          href="#contato"
          className="px-4 py-2 rounded-lg bg-card border border-border"
        >
          Contato
        </a>
      </nav>
    </header>
  );
}
