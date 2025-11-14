"use client";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-28 border-b border-(--border) bg-(--bg)">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold leading-[0.95]"
        >
          <span className="text-zinc-400">Crescer não é sorte.</span>
          <br />
          <span className="glitch" data-text="É processo.">
            É processo.
          </span>
        </motion.h1>

        <p className="mt-6 max-w-2xl text-zinc-400">
          SEO, Tráfego Pago, Automações e Dev Web. Nada de promessas vazias — só
          hipóteses, testes e melhoria contínua.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-3  cursor-pointer rounded-xl bg-(--glitch-3) text-black font-semibold shadow-[0_0_22px_rgba(57,255,20,0.7)] transition-transform transition-shadow duration-150"
          >
            Falar com especialista
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-3 cursor-pointer rounded-xl border border-(--glitch) text-zinc-200 hover:border-(--glitch-2) hover:text-(--glitch-2) transition-colors transition-transform duration-150"
          >
            Ver cases
          </motion.a>
        </div>
      </div>

      {/* Glow no fundo com as 3 cores */}
      <div
        className="pointer-events-none absolute -inset-x-20 -bottom-40 h-72 blur-3xl opacity-50"
        style={{
          background:
            "radial-gradient(circle at 20% 0%, #00E5FF 0, transparent 55%), radial-gradient(circle at 80% 0%, #FF00C8 0, transparent 55%), radial-gradient(circle at 50% 100%, #39FF14 0, transparent 65%)",
        }}
      />
    </section>
  );
}
