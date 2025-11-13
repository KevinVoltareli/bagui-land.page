"use client";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-28 border-b border-border">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl md:text-7xl font-bold leading-[0.95]"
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

        <div className="mt-8 flex gap-3">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block px-5 py-3 rounded-xl bg-(--glitch) text-black font-medium shadow-neon"
          >
            Falar com especialista
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-3 rounded-xl border border-border"
          >
            Ver cases
          </motion.button>
        </div>
      </div>

      <div
        className="absolute -inset-x-10 -bottom-24 h-48 blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, var(--glitch) 0%, transparent 70%)",
        }}
      />
    </section>
  );
}
