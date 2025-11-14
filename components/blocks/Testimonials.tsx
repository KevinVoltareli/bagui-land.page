"use client";
import { motion } from "motion/react";
import { useState } from "react";

const items = [
  {
    quote:
      "A Bagui parou de vender sonho e entregou processo. Nosso funil ficou claro e as decisões, objetivas.",
    author: "Nina Clark — Brand Manager",
  },
  {
    quote:
      "Eles medem, testam e iteram. Simples e honesto. O crescimento veio por consequência.",
    author: "Rafael Souza — Founder",
  },
  {
    quote:
      "Automatizaram integrações chatas e reduziram o custo por lead em poucas semanas.",
    author: "Marina Lopes — Marketing Lead",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);

  const next = () => setI((p) => (p + 1) % items.length);
  const prev = () => setI((p) => (p - 1 + items.length) % items.length);

  const active = items[i];

  return (
    <section id="depoimentos" className="py-24 border-b border-border">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-[var(--glitch)] drop-shadow-[0_0_6px_var(--glitch)]"
        >
          Vozes por trás das marcas
        </motion.h2>

        <div className="mt-10">
          <div className="rounded-2xl bg-card border border-[var(--glitch)]/25 p-8 relative">
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-[var(--glitch)] px-3 py-2 text-sm hover:bg-[var(--glitch)] hover:text-black transition"
            >
              ←
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-[var(--glitch)] px-3 py-2 text-sm hover:bg-[var(--glitch)] hover:text-black transition"
            >
              →
            </button>

            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="text-lg md:text-xl text-[var(--text)] text-center"
            >
              “{active.quote}”
              <footer className="mt-4 text-[var(--glitch-2)] text-sm">
                — {active.author}
              </footer>
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
