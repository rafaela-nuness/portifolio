"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Stage {
  index: string;
  title: string;
  narrative: string;
  tools: string[];
}

const stages: Stage[] = [
  {
    index: "01",
    title: "Curiosidade",
    narrative:
      "Tudo começou com a vontade de entender como as coisas funcionam por trás da tela.",
    tools: ["Lógica", "Experimentação"],
  },
  {
    index: "02",
    title: "Fundamentos",
    narrative:
      "Aprendi a estruturar ideias em código, entendendo a base antes de correr para o resultado.",
    tools: ["HTML", "CSS", "JavaScript"],
  },
  {
    index: "03",
    title: "Criatividade & Design",
    narrative:
      "Percebi que tecnologia sem sensibilidade visual perde metade do seu propósito.",
    tools: ["UI/UX", "Identidade Visual"],
  },
  {
    index: "04",
    title: "Construção",
    narrative:
      "Passei a transformar interfaces em experiências, dando atenção a cada detalhe e movimento.",
    tools: ["Next.js", "TypeScript", "Framer Motion", "GSAP"],
  },
  {
    index: "05",
    title: "Aprendizado contínuo",
    narrative:
      "Continuo explorando novas formas de criar, automatizar e conectar tecnologia com propósito.",
    tools: ["n8n", "APIs"],
  },
];

export default function Process() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.5"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-canvas px-6 py-32 md:px-16"
    >
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-24 block font-mono text-xs uppercase tracking-[0.35em] text-dust"
      >
        cena 05 / processo
      </motion.span>

      <div className="relative mx-auto flex w-full max-w-4xl">
        <div className="absolute left-0 top-0 h-full w-[1px] bg-dust/20 md:left-6">
          <motion.div
            className="w-full bg-gold origin-top"
            style={{ height: lineHeight }}
          />
        </div>

        <div className="flex w-full flex-col gap-24 pl-10 md:pl-24">
          {stages.map((stage, i) => (
            <motion.div
              key={stage.index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <span className="absolute -left-10 top-1 font-mono text-xs text-dust md:-left-24">
                {stage.index}
              </span>

              <h3 className="font-display text-3xl italic text-ink md:text-4xl">
                {stage.title}
              </h3>

              <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-ink/65 md:text-lg">
                {stage.narrative}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1">
                {stage.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}