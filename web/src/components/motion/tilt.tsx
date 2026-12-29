"use client";

import type { PointerEvent, ReactNode } from "react";
import { useMotionState } from "./motion-provider";

/** Isi yang miring mengikuti kursor. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { calm } = useMotionState();

  function set(event: PointerEvent<HTMLDivElement>, x: number, y: number) {
    event.currentTarget.style.setProperty("--ry", `${x * 16}deg`);
    event.currentTarget.style.setProperty("--rx", `${y * -12}deg`);
  }

  return (
    <div
      className={`tilt ${className}`}
      onPointerMove={(event) => {
        if (calm || event.pointerType === "touch") return;
        const box = event.currentTarget.getBoundingClientRect();
        set(
          event,
          (event.clientX - box.left) / box.width - 0.5,
          (event.clientY - box.top) / box.height - 0.5,
        );
      }}
      onPointerLeave={(event) => set(event, 0, 0)}
    >
      {children}
    </div>
  );
}
