"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import DeskObject from "@/components/ui/DeskObject";

const TRACK_HEIGHT = 3200;

interface SceneMarker {
  id: string;
  variant: "spark" | "notebook" | "code-screen" | "project-card" | "study-notes" | "warm-ember";
  worldY: number;
  x: string;
  size: number;
}

const markers: SceneMarker[] = [
  { id: "curiosidade", variant: "spark", worldY: 60, x: "10%", size: 90 },
  { id: "aprendizado", variant: "notebook", worldY: 640, x: "68%", size: 130 },
  { id: "criacao", variant: "code-screen", worldY: 1220, x: "18%", size: 140 },
  { id: "projetos", variant: "project-card", worldY: 1820, x: "64%", size: 120 },
  { id: "evolucao", variant: "study-notes", worldY: 2380, x: "22%", size: 110 },
  { id: "proposito", variant: "warm-ember", worldY: 2920, x: "50%", size: 170 },
];

export default function SceneEnvironment() {
  const { scrollYProgress } = useScroll();
  const [viewportH, setViewportH] = useState(900);

  useEffect(() => {
    const update = () => setViewportH(window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const travel = Math.max(TRACK_HEIGHT - viewportH, 0);

  const y = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const x = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.03, 1]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden" style={{ zIndex: -9 }}>
      <motion.div style={{ y, x, scale }} className="relative h-full w-full">
        {markers.map((m) => (
          <div
            key={m.id}
            className="absolute opacity-70"
            style={{ top: m.worldY, left: m.x, width: m.size, height: m.size }}
          >
            <DeskObject variant={m.variant} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}