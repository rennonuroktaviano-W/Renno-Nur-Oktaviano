"use client";

import { useRef } from "react";
import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";

type BirdProps = { className?: string; pose?: "stand" | "fly" };

export function Bird({ className, pose = "stand" }: BirdProps) {
  const ref = useRef<SVGSVGElement>(null);
  usePauseOffscreen(ref);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 290 250"
      className={`overflow-visible ${className ?? ""}`}
    >
      <use href={pose === "fly" ? "#bird-fly" : "#bird"} width="290" height="250" />
    </svg>
  );
}
