"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Bird } from "@/components/city/bird";
import { useMotionState } from "@/components/motion/motion-provider";

const colors = ["bg-pistachio", "bg-coral", "bg-periwinkle"];

type LaneProps = { word: string; index: number; progress: MotionValue<number> };

function Lane({ word, index, progress }: LaneProps) {
  const { calm } = useMotionState();
  const wordX = useTransform(progress, [0, 1], index % 2 ? ["-45%", "0%"] : ["0%", "-45%"]);
  const birdX = useTransform(progress, [0.1 + index * 0.08, 0.75 + index * 0.08], ["-25vw", "105vw"]);

  return (
    <div className={`relative flex h-[clamp(120px,27svh,260px)] items-center overflow-hidden ${colors[index % 3]}`}>
      <motion.span
        style={{ x: calm ? 0 : wordX }}
        className="display shrink-0 text-[clamp(5rem,20svh,12rem)] whitespace-nowrap"
      >
        {Array.from({ length: 12 }, () => word).join(" ")}
      </motion.span>
      <motion.div
        style={{ x: calm ? "60vw" : birdX }}
        className="flying absolute left-0 w-[clamp(150px,20vw,260px)]"
      >
        <Bird className="w-full" />
      </motion.div>
    </div>
  );
}

/** Merpati melintasi pita warna mengikuti scroll, sebagai jeda antarbagian. */
export function Flock({ words }: { words: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <div ref={ref} aria-hidden="true" className="relative z-10">
      {words.map((word, index) => (
        <Lane key={word} word={word} index={index} progress={scrollYProgress} />
      ))}
    </div>
  );
}
