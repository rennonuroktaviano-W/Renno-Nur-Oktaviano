"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Menggelinding masuk dari kanan, dipakai untuk bulatan jalur. */
export function RollIn({ children }: { children: ReactNode }) {
  return (
    <motion.div
      className="w-fit"
      initial={{ x: "40vw", rotate: 540, opacity: 0 }}
      whileInView={{ x: 0, rotate: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
