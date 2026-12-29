"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useMotionState } from "./motion-provider";

const colors = ["orchid", "teal", "pistachio", "coral", "periwinkle", "ink"];

type Burst = { id: number; x: number; y: number };

/** Bulu berhamburan di titik yang diklik. */
export function FeatherBurst() {
  const { calm } = useMotionState();
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    if (calm) return;
    const timers = new Set<number>();
    let id = 0;
    function burst(event: MouseEvent) {
      // Klik dari keyboard tidak punya posisi.
      if (event.detail === 0) return;
      const next = { id: ++id, x: event.clientX, y: event.clientY };
      setBursts((current) => [...current.slice(-3), next]);
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        setBursts((current) => current.filter((item) => item.id !== next.id));
      }, 800);
      timers.add(timer);
    }
    window.addEventListener("click", burst);
    return () => {
      window.removeEventListener("click", burst);
      timers.forEach((timer) => window.clearTimeout(timer));
      setBursts([]);
    };
  }, [calm]);

  return bursts.map((burst) =>
    colors.map((color, index) => {
      const angle = (index / colors.length) * Math.PI * 2 + 0.4;
      const distance = 60 + index * 9;
      const style = {
        left: burst.x - 15,
        top: burst.y - 7,
        color: `var(--color-${color})`,
        "--dx": `${Math.round(Math.cos(angle) * distance)}px`,
        "--dy": `${Math.round(Math.sin(angle) * distance + 30)}px`,
        "--dr": `${index * 90 - 200}deg`,
      } as CSSProperties;
      return (
        <svg
          key={`${burst.id}-${color}`}
          aria-hidden="true"
          viewBox="0 0 30 14"
          className="feather pointer-events-none fixed z-50 w-[30px]"
          style={style}
        >
          <path d="M0 7Q10-4 30 7 10 18 0 7z" fill="currentColor" />
        </svg>
      );
    }),
  );
}
