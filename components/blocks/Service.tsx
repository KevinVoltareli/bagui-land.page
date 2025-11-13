"use client";
import { motion } from "motion/react";

export function Services() {
  const items = [
    {
      title: "SEO",
      desc: "Arquitetura, conteúdo e performance. Roadmap técnico com hipóteses e testes mensais.",
    },
    {
      title: "Tráfego Pago",
      desc: "Planejamento, criação e otimização em ciclos curtos. KPI claro por funil.",
    },
    {
      title: "Automações",
      desc: "Integrações, CRM, ETL leve e orquestração de eventos para reduzir custo operacional.",
    },
    {
      title: "Desenvolvimento Web",
      desc: "Sites e apps rápidos, rastreáveis e com foco em conversão (Next.js).",
    },
  ];

  return (
    <section id="servicos" className="py-24 border-b border-border">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold"
        >
          O que fazemos
        </motion.h2>

        <div className="mt-10 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl bg-card border border-border p-6"
            >
              <h3 className="text-xl font-semibold">{it.title}</h3>
              <p className="mt-2 text-zinc-400">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
