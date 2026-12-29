"use client";

import { useEffect, useRef } from "react";
import { useMotionState } from "./motion-provider";

type LettersProps = {
  text: string;
  /** `load` untuk judul pertama, `view` untuk judul yang muncul saat di-scroll. */
  when?: "load" | "view";
};

/** Judul yang hurufnya melompat masuk satu per satu dan bergerak saat disentuh. */
export function Letters({ text, when = "view" }: LettersProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useRef(false);
  const { calm } = useMotionState();

  useEffect(() => {
    const element = ref.current;
    if (!element || when === "load" || calm || seen.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        seen.current = true;
        element.querySelectorAll(".letter").forEach((letter, index) =>
          letter.animate(
            [
              { transform: "translateY(.8em) rotate(22deg) scale(.3)", opacity: 0 },
              { transform: "none", opacity: 1 },
            ],
            {
              duration: 600,
              delay: index * 28,
              fill: "backwards",
              easing: "cubic-bezier(.3,1.7,.5,1)",
            },
          ),
        );
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [calm, when]);

  const words = text.split(" ");
  const starts = words.map((_, index) => words.slice(0, index).join("").length);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="word">
            {[...word].map((letter, index) => (
              <span
                key={index}
                className={when === "load" ? "letter letter-in" : "letter"}
                style={
                  when === "load"
                    ? { animationDelay: `${(starts[wordIndex] + index) * 35}ms` }
                    : undefined
                }
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
