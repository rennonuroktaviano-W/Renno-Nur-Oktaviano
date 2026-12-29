"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type MotionState = {
  /** Benar jika gerakan dihentikan pengunjung atau pengaturan perangkatnya. */
  calm: boolean;
  still: boolean;
  toggle: () => void;
};

const MotionContext = createContext<MotionState>({
  calm: false,
  still: false,
  toggle: () => {},
});

export const useMotionState = () => useContext(MotionContext);

export function MotionProvider({ children }: { children: ReactNode }) {
  const [still, setStill] = useState(false);
  const calm = useReducedMotion() || still;

  // Mata merpati dan latar kota mengikuti kursor lewat variabel CSS.
  useEffect(() => {
    if (calm) return;
    const root = document.documentElement.style;
    function look(event: PointerEvent) {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      root.setProperty("--px", x.toFixed(3));
      root.setProperty("--ex", `${(x * 8).toFixed(1)}px`);
      root.setProperty("--ey", `${(y * 7).toFixed(1)}px`);
    }
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [calm]);

  return (
    <MotionContext value={{ calm, still, toggle: () => setStill(!still) }}>
      <div data-still={still || undefined}>{children}</div>
    </MotionContext>
  );
}
