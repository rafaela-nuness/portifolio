"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import GoldenGlow from "@/components/ui/GoldenGlow";
import MaskedText from "@/components/ui/MaskedText";
import HeroScene from "@/components/sections/HeroScene";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    damping: 30,
    stiffness: 60,
  });

  const springY = useSpring(mouseY, {
    damping: 30,
    stiffness: 60,
  });


  // Movimento da luz
  const glowX = useTransform(
    springX,
    (v) => v * 30
  );

  const glowY = useTransform(
    springY,
    (v) => v * 30
  );


  // Movimento dos objetos da cena
  const sceneX = useTransform(
    springX,
    (v) => v * 18
  );

  const sceneY = useTransform(
    springY,
    (v) => v * 18
  );


  // Movimento do texto (mais sutil)
  const textX = useTransform(
    springX,
    (v) => v * -8
  );

  const textY = useTransform(
    springY,
    (v) => v * -8
  );


  const handleMouseMove = (
    e: React.MouseEvent<HTMLElement>
  ) => {
    const rect =
      sectionRef.current?.getBoundingClientRect();

    if (!rect) return;

    const relX =
      (e.clientX - rect.left) /
        rect.width -
      0.5;

    const relY =
      (e.clientY - rect.top) /
        rect.height -
      0.5;

    mouseX.set(relX);
    mouseY.set(relY);
  };


  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="
        relative flex h-screen w-full 
        items-center overflow-hidden 
        bg-transparent px-6 md:px-16
      "
    >

      {/* 
        Câmera entrando no ambiente:
        a cena começa próxima e suavemente recua
      */}
      <motion.div
        initial={{
          scale: 1.06,
        }}
        animate={{
          scale: 1,
        }}
        transition={{
          duration: 2.6,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute inset-0"
      >

        <GoldenGlow
          parallaxX={glowX}
          parallaxY={glowY}
        />


        <HeroScene
          parallaxX={sceneX}
          parallaxY={sceneY}
        />

      </motion.div>



      {/* Kicker editorial */}
      <motion.div
        initial={{
          opacity: 0,
          y: -10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.9,
          delay: 2.5,
          ease: "easeOut",
        }}
        className="
          absolute left-6 top-10 
          flex flex-col gap-1 
          font-mono text-[11px]
          uppercase tracking-[0.4em]
          text-dust 
          md:left-16 md:top-14
        "
      >
        <span>
          Desenvolvimento
        </span>

        <span>
          Design · Experiências Digitais
        </span>

      </motion.div>



      {/* Legenda de processo */}
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
          delay: 3.6,
        }}
        className="
          absolute right-6 top-10 
          font-mono text-[10px]
          uppercase tracking-[0.3em]
          text-dust/70
          md:right-16 md:top-14
        "
      >
        proc. 01 — em construção
      </motion.div>




      {/* Texto principal */}
      <motion.div
        style={{
          x: textX,
          y: textY,
        }}
        className="
          relative z-10 
          flex w-full max-w-3xl 
          flex-col px-0 md:px-4
        "
      >

        <MaskedText
          as="h1"
          text="RAFAELA"
          delay={2.7}
          className="
            font-display 
            text-7xl italic 
            leading-[0.95]
            tracking-tight
            text-ink
            md:text-[9rem]
          "
        />



        {/* assinatura */}
        <motion.div
          initial={{
            scaleX: 0,
          }}
          animate={{
            scaleX: 1,
          }}
          transition={{
            duration: 1,
            delay: 3.55,
            ease: [0.83, 0, 0.17, 1],
          }}
          style={{
            transformOrigin: "left",
          }}
          className="
            mt-3 h-[2px]
            w-32 bg-ember
            md:w-44
          "
        />



        <MaskedText
          as="p"
          text="Entre código, criatividade e propósito."
          delay={3.75}
          className="
            mt-7 max-w-md
            font-body text-base
            text-ink/70
            md:text-lg
          "
        />


        <MaskedText
          as="p"
          text="Construindo experiências digitais."
          delay={4.0}
          className="
            mt-1 max-w-md
            font-body text-base
            text-ink/50
            md:text-lg
          "
        />


      </motion.div>




      {/* Scroll indicator */}
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
          delay: 4.4,
        }}
        className="
          absolute bottom-10 left-1/2
          flex -translate-x-1/2
          flex-col items-center gap-3
        "
      >

        <span
          className="
            font-mono text-[10px]
            uppercase tracking-[0.3em]
            text-dust
          "
        >
          role
        </span>


        <div
          className="
            h-14 w-[1px]
            overflow-hidden
            bg-dust/25
          "
        >

          <motion.div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(to bottom, var(--color-gold), var(--color-ember))",
            }}
            animate={{
              y: ["-100%", "100%"],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

        </div>

      </motion.div>


    </section>
  );
}