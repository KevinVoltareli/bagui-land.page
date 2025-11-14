"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    q: "Em quanto tempo vêm os primeiros resultados?",
    a: "Normalmente 30–60 dias...",
  },
  { q: "Quem fica com as contas e dados?", a: "Sempre você..." },
  { q: "Contrato mínimo?", a: "Recomendamos 3 meses..." },
  { q: "Como acompanho?", a: "Painel simples + relatório..." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 border-b border-border">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--glitch-3)] drop-shadow-[0_0_6px_var(--glitch-3)]">
          FAQ
        </h2>

        <div className="mt-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="border-b border-[var(--glitch)]/20 py-4"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full text-left flex items-center justify-between gap-4"
                >
                  <span className="text-lg text-[var(--text)]">{f.q}</span>
                  <span className="text-[var(--glitch)]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden text-[var(--glitch-2)] pt-2"
                    >
                      {f.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
