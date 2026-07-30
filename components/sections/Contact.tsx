"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ContactLink {
  label: string;
  href: string;
}

const links: ContactLink[] = [
  { label: "E-mail", href: "mailto:seuemail@exemplo.com" },
  { label: "LinkedIn", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "Instagram", href: "#" },
];

export default function Contact() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-canvas px-6 py-32 md:px-16">
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-16 block font-mono text-xs uppercase tracking-[0.35em] text-dust"
      >
       cena 06 / contato
      </motion.span>

      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl italic leading-tight text-ink md:text-6xl"
        >
          Vamos criar a próxima cena juntos.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-md font-body text-base leading-relaxed text-ink/60 md:text-lg"
        >
          Cada projeto é uma nova experiência digital esperando para ser
          construída.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.83, 0, 0.17, 1] }}
          style={{ transformOrigin: "center" }}
          className="mt-14 h-[1px] w-full max-w-xs bg-gold/50"
        />

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {links.map((link, i) => (








            <motion.a
              key={link.label}
              href={link.href}
              aria-label={link.label}
              data-cursor-hover
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: 0.4 + i * 0.08, ease: "easeOut" }}
              className="group flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-ink/70 transition-colors duration-500 hover:text-gold"
            >
              {link.label}
              <ArrowUpRight
                size={14}
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>
          ))}
        </div>
      </div>

      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-10 font-mono text-[10px] uppercase tracking-[0.3em] text-dust"
      >
        fim
      </motion.span>
    </section>
  );
}