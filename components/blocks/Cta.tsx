"use client";

import { motion } from "motion/react";

export function Cta() {
  return (
    <section className="py-20 border-t border-(--border) bg-(--bg)">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Pronto pra sair da{" "}
          <span className="text-(--glitch-2)">promessa vazia</span> e ir pro{" "}
          <span className="text-(--glitch-3)">processo?</span>
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-zinc-400">
          Me conta onde você está hoje e pra onde quer ir. A gente analisa o
          funil, monta hipóteses e te devolve um plano de ataque realista.
        </p>

        <motion.a
          href="#contato"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          className="mt-8 inline-flex items-center justify-center rounded-full border-2 border-(--glitch-2) bg-(--glitch-3) px-8 py-3 text-black font-semibold shadow-[0_0_25px_rgba(57,255,20,0.7)] hover:brightness-125"
        >
          Quero auditar meu funil
        </motion.a>
      </div>
    </section>
  );
}
