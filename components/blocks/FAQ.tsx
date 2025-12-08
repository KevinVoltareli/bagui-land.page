"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    q: "Em quanto tempo vêm os primeiros resultados?",
    a: "Depende do serviço e do ponto de partida.SEO leva mais tempo (meses). Mídia paga reage mais rápido (semanas). A gente não promete mágica — promete processo.",
  },
  {
    q: "Quem fica com as contas e dados?",
    a: "Tudo é seu. Você mantém acesso total às contas, métricas e histórico. Transparência não é diferencial; é obrigação.",
  },
  {
    q: "Existe contrato mínimo?",
    a: "Sim — 3 meses.É o tempo necessário para testar, ajustar e criar tração real.",
  },
  {
    q: "Como eu acompanho o trabalho?",
    a: "Com relatórios claros, reuniões quando necessário e acesso às métricas em tempo real. Sem fumaça. Sem segredo.",
  },
  {
    q: "Vocês fazem redes sociais?",
    a: "Não. Mas trabalhamos para que o seu site e suas campanhas funcionem junto das redes — sem depender delas.",
  },
  {
    q: "Preciso já ter um site para começar?",
    a: "Não. Se você não tem, a gente constrói. Se já tem, a gente arruma.",
  },
  {
    q: "Vocês só trabalham com plano mensal?",
    a: "Para contínuo, sim. Projetos pontuais também existem (como site), mas são exceção.",
  },
  {
    q: "Vocês atendem fora da cidade/estado/país?",
    a: "Atendemos. Digital é anywhere office — inclusive a gente.",
  },
  {
    q: "Vocês garantem resultado?",
    a: "Não. Garantimos método, clareza e melhoria contínua.",
  },
  {
    q: "Vocês entregam só o site ou também cuidam depois?",
    a: "A gente constrói o site e segue junto. Manutenção, SEO e melhorias contínuas fazem parte do que faz um site funcionar de verdade — e é aí que os resultados aparecem.",
  },
  {
    q: "Trabalham com qualquer segmento?",
    a: "Não. A gente funciona melhor com negócios B2B que levam processo a sério — empresas que tomam decisão com dados, valorizam consistência e entendem que presença digital é construção, não mágica.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 border-b border-border">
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
                  <span className="text-[var(--glitch-3)]">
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
                      className="overflow-hidden text-white font-black pt-2"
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
