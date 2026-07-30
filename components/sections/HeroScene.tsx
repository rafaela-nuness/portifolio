"use client";

import { motion, type MotionValue } from "framer-motion";

interface HeroSceneProps {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}

export default function HeroScene({
  parallaxX,
  parallaxY,
}: HeroSceneProps) {
  return (
    <motion.div
      style={{
        x: parallaxX,
        y: parallaxY,
      }}
      className="pointer-events-none absolute inset-0 opacity-[0.4]"
    >

      {/* Notebook */}
      <svg
        className="absolute bottom-[12%] left-[6%] w-[170px] md:w-[220px]"
        viewBox="0 0 200 140"
        fill="none"
      >
        <title>
          Notebook com fragmento de código
        </title>

        <rect
          x="10"
          y="20"
          width="180"
          height="110"
          rx="6"
          fill="#14100D"
          stroke="#B8935F"
          strokeWidth="0.6"
        />

        <rect
          x="26"
          y="48"
          width="70"
          height="4"
          fill="#B85C2E"
          opacity="0.55"
        />

        <rect
          x="26"
          y="60"
          width="100"
          height="4"
          fill="#B85C2E"
          opacity="0.35"
        />

        <rect
          x="26"
          y="72"
          width="46"
          height="4"
          fill="#B85C2E"
          opacity="0.25"
        />

        <path
          d="M0,130 L200,130 L188,140 L12,140 Z"
          fill="#241C16"
          opacity="0.6"
        />
      </svg>


      {/* Caderno */}
      <svg
        className="absolute right-[12%] top-[18%] w-[90px] rotate-[-4deg] md:w-[110px]"
        viewBox="0 0 140 100"
        fill="none"
      >

        <title>
          Caderno de anotações
        </title>

        <rect
          x="6"
          y="6"
          width="128"
          height="88"
          rx="4"
          fill="#F1E7D8"
          opacity="0.18"
        />

        <line
          x1="20"
          y1="34"
          x2="100"
          y2="34"
          stroke="#8A7E70"
          strokeWidth="0.5"
        />

        <line
          x1="20"
          y1="48"
          x2="80"
          y2="48"
          stroke="#B85C2E"
          strokeWidth="0.6"
        />

      </svg>


      {/* Café */}
      <svg
        className="absolute bottom-[9%] right-[18%] w-[36px] md:w-[44px]"
        viewBox="0 0 60 60"
        fill="none"
      >

        <title>
          Café
        </title>

        <ellipse
          cx="30"
          cy="34"
          rx="16"
          ry="16"
          fill="#241C16"
          stroke="#B85C2E"
          strokeWidth="0.5"
        />

        <ellipse
          cx="30"
          cy="24"
          rx="13"
          ry="5"
          fill="#6B4226"
        />

      </svg>

    </motion.div>
  );
}