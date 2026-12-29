"use client";

import { useRef } from "react";
import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";
import { skills } from "@/lib/projects";

function Row({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`marquee ${reverse ? "marquee-reverse" : ""}`}>
      {[0, 1].map((copy) => (
        <span key={copy} className="flex shrink-0">
          {[...skills, "Web", "Mobile", "Backend"].map((word) => (
            <span key={word} className="px-5">
              {word}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}

/** Pita berjalan sebagai hiasan. Daftar aslinya ada di bagian keahlian. */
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
        <Row reverse />
      </div>
      <div className="absolute -inset-x-[2%] top-10 -rotate-[1.5deg] bg-pistachio py-2.5">
        <Row />
      </div>
    </div>
  );
}
