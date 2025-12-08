"use client";
import { motion } from "motion/react";

export function WhyChoose() {
  const bullets = [
    {
      k: "Processo",
      v: "Menos achismo, mais ciclo contínuo: pesquisa → teste → medição → evolução.",
    },
    {
      k: "Transparência",
      v: "Relatórios claros, métricas que fazem sentido e foco no que realmente gera receita.",
    },
    {
      k: "Agilidade sustentável",
      v: "Fluxo contínuo de ajustes e melhorias para manter tudo funcionando — e evoluindo. ",
    },
    { k: "Propriedade", v: "Dados e contas sempre do cliente" },
  ];
  return (
    <section id="bagui" className="py-24 border-b border-border">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-[var(--glitch-2)] drop-shadow-[0_0_6px_var(--glitch-2)]"
        >
          Por que a Bagui?
        </motion.h2>

        <ul className="mt-10 grid md:grid-cols-2 gap-6">
          {bullets.map((b, i) => (
            <motion.li
              key={b.k}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="rounded-2xl bg-card border border-[var(--title-text)]/20 p-6 hover:border-[var(--glitch-3)]/40 transition-colors"
            >
              <div className="text-[var(--glitch-2)] text-sm">{b.k}</div>
              <div className="text-xl font-semibold text-[var(--text)]">
                {b.v}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
