"use client";
import { motion } from "motion/react";

type CaseCard = {
  title: string;
  before: string;
  after: string;
  note: string;
};

const data: CaseCard[] = [
  {
    title: "E-commerce A",
    before: "CTR 1.1%",
    after: "CTR 2.9%",
    note: "90 dias · SEO + Ads",
  },
  {
    title: "SaaS B",
    before: "CAC R$ 142",
    after: "CAC R$ 86",
    note: "60 dias · Paid + LP",
  },
  {
    title: "EduTech C",
    before: "Leads/mês 120",
    after: "Leads/mês 410",
    note: "120 dias · Automação",
  },
];

export function Cases() {
  return (
    <section id="cases" className="py-24 border-b border-border">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold"
        >
          Alguns resultados
        </motion.h2>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {data.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl bg-card border border-border p-6"
            >
              <div className="text-sm text-zinc-500">{c.note}</div>
              <h3 className="mt-1 text-xl font-semibold">{c.title}</h3>
              <div className="mt-4 flex items-baseline gap-4">
                <div>
                  <div className="text-zinc-400 text-xs">Antes</div>
                  <div className="text-lg">{c.before}</div>
                </div>
                <div>
                  <div className="text-zinc-400 text-xs">Depois</div>
                  <div className="text-2xl font-bold text-(--glitch)">
                    {c.after}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
