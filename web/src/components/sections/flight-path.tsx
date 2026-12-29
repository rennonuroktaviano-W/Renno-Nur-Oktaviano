"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Bird } from "@/components/city/bird";
import { useMotionState } from "@/components/motion/motion-provider";

/** Merpati terbang dari masa magang ke kontrak mengikuti scroll. */
export function FlightPath() {
  const ref = useRef<HTMLDivElement>(null);
  const { calm } = useMotionState();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0.1, 0.8], ["0%", "100%"]);
  const x = useTransform(scrollYProgress, [0.1, 0.8], ["0%", "-100%"]);
  const y = useTransform(scrollYProgress, [0.1, 0.45, 0.8], [30, -34, 30]);

  return (
    <div ref={ref} aria-hidden="true" className="relative my-10 h-[clamp(170px,22vw,240px)]">
      <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d="M0 170Q500-10 1000 170"
          fill="none"
          stroke="#2b0f3a"
          strokeWidth="5"
          strokeDasharray="4 16"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <motion.div
        style={calm ? { left: 0 } : { left, x, y }}
        className="flying absolute top-[18%] w-[clamp(120px,15vw,190px)]"
      >
        <Bird className="w-full" />
      </motion.div>
    </div>
  );
}
