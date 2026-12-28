"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ.";
const TICK_MS = 45;

/** Mengacak huruf lalu berhenti satu per satu, seperti papan keberangkatan. */
export function useFlapText(text: string, length: number, active: boolean) {
  const target = text.toUpperCase().padEnd(length).slice(0, length);
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!active) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tick = reduced ? Number.POSITIVE_INFINITY : 0;

    const id = setInterval(() => {
      tick += 1;
      setDisplay(
        Array.from(target, (char, index) =>
          tick >= 5 + index * 0.9
            ? char
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        ).join(""),
      );
      if (tick >= 5 + length * 0.9) clearInterval(id);
    }, TICK_MS);

    return () => clearInterval(id);
  }, [target, length, active]);

  return display;
}
