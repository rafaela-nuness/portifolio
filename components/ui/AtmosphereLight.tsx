"use client";

import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

export default function AtmosphereLight() {
  const { scrollYProgress } = useScroll();

  const topColor = useTransform(
    scrollYProgress,
    [0, 0.45, 0.75, 1],
    ["#3A3226", "#4A3A22", "#5C3A24", "#4A2E22"]
  );

  const bottomColor = useTransform(
    scrollYProgress,
    [0, 0.45, 0.75, 1],
    ["#1F1811", "#2A1E14", "#331F16", "#2E1B16"]
  );

  const background = useMotionTemplate`
    radial-gradient(
      ellipse 120% 80% at 50% 0%,
      ${topColor} 0%,
      ${bottomColor} 60%,
      #14100D 100%
    )
  `;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ background }}
    />
  );
}