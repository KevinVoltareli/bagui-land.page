"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const DURATION = 1800; // ms

export default function GlitchIntro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // 1ª visita apenas
    const seen =
      typeof window !== "undefined" && localStorage.getItem("bagui_seen_intro");
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!seen && !reduced) {
      setShow(true);
      const t = setTimeout(() => {
        setShow(false);
        localStorage.setItem("bagui_seen_intro", "1");
      }, DURATION);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="glitch-intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] bg-(--bg) overflow-hidden"
        >
          {/* scanlines + ruído */}
          <div className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-30">
            <div className="h-full w-full bg-[repeating-linear-gradient(0deg,rgba(255,255,255,.06)_0px,rgba(255,255,255,.06)_1px,transparent_2px)]" />
          </div>

          {/* 3 “fatias” deslocando (glitch) */}
          <motion.div
            className="absolute inset-0"
            initial={{ x: 0 }}
            animate={{ x: [-2, 2, -1, 1, 0] }}
            transition={{
              duration: DURATION / 1000,
              times: [0, 0.25, 0.5, 0.75, 1],
            }}
          >
            <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl md:text-7xl font-extrabold tracking-tight">
              <span className="text-zinc-400">Crescer não é sorte.</span>
              <br />
              <span className="glitch" data-text="É processo.">
                É processo.
              </span>
            </h1>
          </motion.div>

          {/* flashes coloridos (glitch cores) */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.8, 0, 0.6, 0] }}
            transition={{
              duration: DURATION / 1000,
              times: [0, 0.15, 0.3, 0.6, 1],
            }}
            style={{
              background:
                "radial-gradient(60% 60% at 50% 50%, var(--glitch) 0%, transparent 70%)",
            }}
          />
          <motion.div
            className="absolute inset-0 mix-blend-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: DURATION / 1000, times: [0, 0.4, 1] }}
            style={{
              background:
                "radial-gradient(60% 60% at 50% 50%, var(--glitch-2) 0%, transparent 70%)",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
