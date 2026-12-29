"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Bird } from "@/components/city/bird";
import { useMotionState } from "@/components/motion/motion-provider";
import { useFacing } from "@/hooks/use-facing";

const colors = ["bg-pistachio", "bg-coral", "bg-periwinkle"];
const turn = Math.PI * 2;

/** Geseran dari garis lurus. `x` dan `y` dalam lebar burung, `rotate` dalam derajat. */
type Trick = (progress: number) => { x: number; y: number; rotate: number; roll: number };

const wave: Trick = (progress) => ({
  x: 0,
  y: Math.sin(progress * turn * 2) * 0.22,
  rotate: Math.cos(progress * turn * 2) * 16,
  roll: 1,
});
const loopTheLoop: Trick = (progress) => {
  const angle = Math.min(1, Math.max(0, (progress - 0.3) / 0.4)) * turn;
  return {
    x: Math.sin(angle) * 0.6,
    y: (Math.cos(angle) - 1) * 0.6 + 0.35,
    rotate: (-angle * 360) / turn,
    roll: 1,
  };
};
const barrelRoll: Trick = (progress) => {
  const spin = Math.min(1, Math.max(0, (progress - 0.35) / 0.35));
  return {
    x: 0,
    y: -0.45 * Math.cos(progress * turn),
    rotate: 24 * Math.sin(progress * turn),
    roll: Math.cos(spin * turn * 2),
  };
};
const tricks = [wave, loopTheLoop, barrelRoll];

/** Teman terbang di belakang pemimpin, membentuk huruf V. */
const wingmen = [
  { back: 0.9, side: -0.42, size: 0.5 },
  // Di HP cukup satu teman supaya tetap ringan.
  { back: 1.15, side: 0.38, size: 0.42, className: "max-md:hidden" },
];

type FlyerProps = {
  progress: MotionValue<number>;
  trick: Trick;
  size?: number;
  back?: number;
  side?: number;
  className?: string;
};

function Flyer({ progress, trick, size = 1, back = 0, side = 0, className = "" }: FlyerProps) {
  const { calm } = useMotionState();
  const facing = useFacing(progress);
  const transform = useTransform(() => {
    const at = calm ? 0.62 : progress.get();
    const move = calm ? { x: 0, y: 0, rotate: 0, roll: 1 } : trick(at - back * 0.06);
    return `translate(calc(${at * 150 - 30}vw + ${move.x - back}em), ${move.y + side}em) rotate(${move.rotate}deg) scale(${size * (calm ? 1 : facing.get())}, ${size * move.roll})`;
  });

  return (
    <motion.div
      style={{ transform }}
      className={`absolute top-[calc(50%-0.43em)] left-0 w-[1em] text-[clamp(150px,20vw,260px)] will-change-transform ${className}`}
    >
      <Bird pose="fly" className="w-full" />
    </motion.div>
  );
}

type LaneProps = { word: string; index: number; progress: MotionValue<number> };

function Lane({ word, index, progress }: LaneProps) {
  const { calm } = useMotionState();
  const wordX = useTransform(progress, [0, 1], index % 2 ? ["-45%", "0%"] : ["0%", "-45%"]);
  const flight = useTransform(progress, [0.1 + index * 0.08, 0.75 + index * 0.08], [0, 1]);

  return (
    <div className="relative">
      <div
        className={`flex h-[clamp(120px,27svh,260px)] items-center overflow-hidden ${colors[index % 3]}`}
      >
        <motion.span
          style={{ x: calm ? 0 : wordX }}
          className="display shrink-0 text-[clamp(5rem,20svh,12rem)] whitespace-nowrap"
        >
          {Array.from({ length: 12 }, () => word).join(" ")}
        </motion.span>
      </div>
      {/* Pita tengah dilintasi dari arah sebaliknya. */}
      <div className={`absolute inset-0 z-10 ${index % 2 ? "-scale-x-100" : ""}`}>
        {index === 0 &&
          wingmen.map((mate) => (
            <Flyer key={mate.size} progress={flight} trick={wave} {...mate} />
          ))}
        <Flyer progress={flight} trick={tricks[index % tricks.length]} />
      </div>
    </div>
  );
}

/** Merpati bermanuver di atas pita warna mengikuti scroll, sebagai jeda antarbagian. */
export function Flock({ words }: { words: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <div ref={ref} aria-hidden="true" className="relative z-10 overflow-x-clip">
      {words.map((word, index) => (
        <Lane key={word} word={word} index={index} progress={progress} />
      ))}
    </div>
  );
}
