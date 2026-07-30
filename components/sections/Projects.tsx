"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data/projects";

export default function Projects() {
  return (
    <section className="relative w-full overflow-hidden bg-canvas px-6 py-32 md:px-16">
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-20 block font-mono text-xs uppercase tracking-[0.35em] text-dust"
      >
        cena 04 / projetos
      </motion.span>

      <div className="mx-auto flex w-full max-w-5xl flex-col">
        {projects.map((project, i) => (
          <motion.a
            key={project.index}
            href={project.link ?? "#"}
            data-cursor-hover
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="group relative flex flex-col gap-4 border-t border-dust/20 py-10 md:flex-row md:items-center md:gap-10 md:py-12"
          >
            <span className="font-mono text-sm text-dust md:w-16">
              {project.index}
            </span>

            <div className="flex flex-1 flex-col gap-3">
              <h3 className="font-display text-3xl italic text-ink transition-colors duration-500 group-hover:text-gold md:text-5xl">
                {project.title}
              </h3>
              <p className="max-w-xl font-body text-base leading-relaxed text-ink/60 md:text-lg">
                {project.description}
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end md:w-16">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-dust/30 text-ink/60 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-canvas">
                <ArrowUpRight size={18} />
              </span>
            </div>
          </motion.a>
        ))}

        <div className="border-t border-dust/20" />
      </div>
    </section>
  );
}