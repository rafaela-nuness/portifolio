"use client";

import { motion, type MotionValue } from "framer-motion";

interface GoldenGlowProps {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}

export default function GoldenGlow({ parallaxX, parallaxY }: GoldenGlowProps) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ x: parallaxX, y: parallaxY }}
    >
      {/* luz principal — deslocada, como janela lateral, não um holofote centralizado */}
      <motion.div
        className="absolute left-[8%] top-[12%] h-[55vw] w-[55vw] max-h-[820px] max-w-[820px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(184,147,95,0.22) 0%, rgba(184,92,46,0.09) 40%, rgba(31,24,17,0) 72%)",
          filter: "blur(60px)",
        }}
        animate={{ opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* reforço quente sutil, mais baixo e à direita — simula rebote de luz */}
      <motion.div
        className="absolute bottom-[5%] right-[10%] h-[35vw] w-[35vw] max-h-[520px] max-w-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(173,124,130,0.10) 0%, rgba(31,24,17,0) 70%)",
          filter: "blur(70px)",
        }}
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />
    </motion.div>
  );
}