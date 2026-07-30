"use client";

import { motion, type Variants } from "framer-motion";

interface MaskedTextProps {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  delay?: number;
}

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const word: Variants = {
  hidden: {
    y: 80,
    opacity: 0,
    rotate: 3,
  },
  visible: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function MaskedText({
  text,
  as = "h1",
  className = "",
  delay = 0,
}: MaskedTextProps) {
  const words = text.split(" ");
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      animate="visible"
      transition={{ delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-top"
          style={{ marginRight: "0.28em" }}
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={word}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
