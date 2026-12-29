"use client";

import { useMotionValue, useMotionValueEvent, type MotionValue } from "motion/react";

/** 1 saat progres maju, -1 saat mundur, supaya merpati berbalik ketika scroll ke atas. */
export function useFacing(progress: MotionValue<number>) {
  const facing = useMotionValue(1);
  useMotionValueEvent(progress, "change", (value) => {
    const change = value - (progress.getPrevious() ?? value);
    if (Math.abs(change) > 0.0004) facing.set(change > 0 ? 1 : -1);
  });
  return facing;
}
