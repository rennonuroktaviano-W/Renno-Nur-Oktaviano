"use client";

import { useRef } from "react";
import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";

const front = [
  "Hey, how you doin'?",
  "Coffee first",
  "Pigeons welcome",
  "Take it easy",
  "Mind the feathers",
  "Bagels over meetings",
  "Nice scrolling, by the way",
  "Stay a while",
];

const back = [
  "Coo coo",
  "One more slice",
  "Lookin' good",
  "No rush",
  "Watch your fries",
  "Flap flap",
  "Best view in town",
  "Keep strolling",
  "Pizza counts as lunch",
];

function Row({ phrases, reverse = false }: { phrases: string[]; reverse?: boolean }) {
  return (
    <div
      className={`marquee ${reverse ? "marquee-reverse" : ""}`}
      style={{ animationDuration: "38s" }}
    >
      {[0, 1].map((copy) => (
        <span key={copy} className="flex shrink-0">
          {phrases.map((phrase) => (
            <span key={phrase} className="px-6">
              {phrase}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}

/** Pita berjalan berisi sapaan santai. Hanya hiasan, jadi dilewati pembaca layar. */
export function Ticker() {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="display relative z-20 -mt-6 h-[150px] overflow-x-clip text-[32px] whitespace-nowrap"
    >
      <div className="absolute -inset-x-[2%] top-12 rotate-2 bg-ink py-2.5 text-lilac">
        <Row phrases={back} reverse />
      </div>
      <div className="absolute -inset-x-[2%] top-10 -rotate-[1.5deg] bg-pistachio py-2.5">
        <Row phrases={front} />
      </div>
    </div>
  );
}
