"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative flex w-full flex-col items-center justify-center gap-8 overflow-hidden bg-canvas px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-3"
      >
        <span className="font-display text-2xl italic text-ink md:text-3xl">
          Rafaela Nunes
        </span>
        <p className="max-w-xs font-body text-sm text-ink/50 md:text-base">
          Código, criatividade e propósito em cada projeto.
        </p>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.83, 0, 0.17, 1] }}
        style={{ transformOrigin: "center" }}
        className="h-[1px] w-24 bg-dust/30"
      />

      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="font-mono text-[10px] uppercase tracking-[0.3em] text-dust"
      >
        © {new Date().getFullYear()} — todos os direitos reservados
      </motion.span>
    </footer>
  );
}