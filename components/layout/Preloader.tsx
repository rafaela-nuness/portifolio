"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const start = performance.now();
    const duration = 2200;

    let raf = 0;
    let timeout: NodeJS.Timeout;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));

      setProgress(pct);

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        timeout = setTimeout(() => {
          setIsDone(true);
          document.body.style.overflow = "auto";
        }, 400);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
      document.body.style.overflow = "auto";
    };
  }, []);

  const formatTimecode = (pct: number) => {
    const totalFrames = Math.floor((pct / 100) * 24);
    const seconds = Math.floor(totalFrames / 24);
    const frames = totalFrames % 24;

    return `00:${seconds.toString().padStart(2, "0")}:${frames
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <AnimatePresence mode="wait">
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-canvas"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: {
              duration: 1.1,
              ease: [0.83, 0, 0.17, 1],
            },
          }}
        >
          <motion.div
            className="flex flex-col items-center gap-6"
            exit={{
              opacity: 0,
              transition: {
                duration: 0.4,
              },
            }}
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-dust">
              CENA 01 / CARREGANDO
            </span>

            <span className="font-mono text-5xl tabular-nums text-ink md:text-7xl">
              {formatTimecode(progress)}
            </span>

            <div className="h-px w-48 overflow-hidden bg-dust/30">
              <motion.div
                className="h-full bg-gold"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}