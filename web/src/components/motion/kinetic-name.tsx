"use client";

import { useEffect, useRef } from "react";

const LINES = ["Renno Nur", "Oktaviano"];
const REACH = 260;

/** Nama besar; lebar hurufnya mengikuti posisi kursor. */
export function KineticName() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (
      !root ||
      !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)")
        .matches
    )
      return;

    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-l]"));
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const pulls = letters.map((letter) => {
          const box = letter.getBoundingClientRect();
          const distance = Math.hypot(
            event.clientX - (box.left + box.width / 2),
            event.clientY - (box.top + box.height / 2),
          );
          return Math.max(0, 1 - distance / REACH);
        });
        letters.forEach((letter, index) => {
          letter.style.fontStretch = `${100 - pulls[index] * 36}%`;
        });
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      letters.forEach((letter) => (letter.style.fontStretch = ""));
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <h1 ref={ref} className="kinetic" aria-label="Renno Nur Oktaviano">
      {LINES.map((line, row) => (
        <span key={line} aria-hidden="true" className="kinetic-line">
          {Array.from(line, (char, index) => (
            <span
              key={index}
              data-l
              className="kinetic-letter"
              style={{ animationDelay: `${350 + (row * 5 + index) * 45}ms` }}
            >
              {char === " " ? "\u00a0" : char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
