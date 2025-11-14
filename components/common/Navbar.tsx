"use client";
import Link from "next/link";
import { motion } from "motion/react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-(--border) bg-(--bg)/90 backdrop-blur supports-backdrop-filter:bg-black/40">
      <nav className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold tracking-tight text-xl">
          <span className="glitch" data-text="bagui.">
            bagui.
          </span>
        </Link>

        <div className="hidden md:flex gap-6 text-sm text-zinc-400">
          <a
            href="#servicos"
            className="hover:text-(--glitch) transition-colors"
          >
            Serviços
          </a>
          <a href="#cases" className="hover:text-(--glitch) transition-colors">
            Cases
          </a>
          <a
            href="#depoimentos"
            className="hover:text-(--glitch) transition-colors"
          >
            Depoimentos
          </a>
          <a href="#sobre" className="hover:text-(--glitch) transition-colors">
            Sobre
          </a>
        </div>

        <motion.a
          href="#contato"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="px-4 py-2 rounded-lg bg-(--glitch) text-black font-medium shadow-[0_0_18px_rgba(0,229,255,0.6)] hover:brightness-125"
        >
          Contato
        </motion.a>
      </nav>
    </header>
  );
}
