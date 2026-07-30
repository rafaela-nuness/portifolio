"use client";

import { motion, type Variants } from "framer-motion";

const paragraph = [
  "Tecnologia sempre me chamou pela possibilidade de criar.",
  "Entre código, criatividade e curiosidade, venho construindo meu caminho no desenvolvimento de software.",
  "Mais do que escrever código, busco transformar ideias em experiências digitais.",
];

const lineVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function About() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-canvas px-6 py-32 md:px-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-16">
        <motion.span
          initial={{
            opacity: 0,
            y: 12,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.6,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="font-mono text-xs uppercase tracking-[0.35em] text-dust"
        >
          cena 03 / sobre
        </motion.span>

        <div className="flex flex-col gap-8">
          {paragraph.map((line, i) => (
            <motion.p
              key={i}
              variants={lineVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.5,
              }}
              transition={{
                delay: i * 0.15,
              }}
              className={
                i === 0
                  ? "font-display text-3xl italic leading-snug text-ink md:text-5xl"
                  : "max-w-2xl font-body text-lg leading-relaxed text-ink/70 md:text-xl"
              }
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{
            scaleX: 0,
          }}
          whileInView={{
            scaleX: 1,
          }}
          viewport={{
            once: true,
            amount: 0.8,
          }}
          transition={{
            duration: 1.2,
            ease: [0.83, 0, 0.17, 1],
          }}
          style={{
            transformOrigin: "left",
          }}
          className="h-[1px] w-full max-w-xs bg-gold/50"
        />
      </div>
    </section>
  );
}