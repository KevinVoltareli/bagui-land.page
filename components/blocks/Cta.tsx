"use client";
import { motion } from "motion/react";

export function Cta() {
  return (
    <section id="contato" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl bg-card border border-border p-8 md:p-10 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold">
            Pronto para deixar o “glitch” no mercado?
          </h3>
          <p className="mt-3 text-zinc-400">
            Fala com a gente e montamos um mini-plano com 3 hipóteses testáveis.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <a
              className="px-5 py-3 rounded-xl bg-(--glitch) text-black font-medium shadow-neon"
              href="#form"
            >
              Falar com especialista
            </a>
            <a
              className="px-5 py-3 rounded-xl border border-border"
              href="https://calendly.com/"
            >
              Agendar call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
