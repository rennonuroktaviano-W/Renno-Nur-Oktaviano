"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMotionState } from "./motion-provider";

type RevealProps = {
  children: ReactNode;
  /** Urutan muncul, dipakai untuk jeda dan arah miring. */
  index?: number;
  className?: string;
};

/** Memantul masuk saat pertama terlihat. Tanpa JavaScript, isinya tetap tampil. */
export function Reveal({ children, index = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useRef(false);
  const { calm } = useMotionState();

  useEffect(() => {
    const element = ref.current;
    if (!element || calm || seen.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        seen.current = true;
        const tilt = index % 2 ? -5 : 5;
        element.animate(
          [
            { transform: `translateY(90px) rotate(${tilt}deg) scale(.88)`, opacity: 0 },
            { transform: "translateY(-10px) scale(1.02)", opacity: 1, offset: 0.7 },
            { transform: "none" },
          ],
          {
            duration: 750,
            delay: index * 110,
            fill: "backwards",
            easing: "cubic-bezier(.2,.8,.2,1)",
          },
        );
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [calm, index]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
