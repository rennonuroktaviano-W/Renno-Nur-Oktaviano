"use client";

import { useEffect, useState } from "react";
import { FlapText } from "@/components/motion/flap-text";

const ROLES = [
  "Software Engineer",
  "Web Developer",
  "Mobile Developer",
  "Vibecoder",
];

/** Berputar satu kali melewati semua peran, lalu berhenti di peran utama. */
export function RoleBoard() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (
      step >= ROLES.length ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const id = setTimeout(() => setStep(step + 1), step === 0 ? 3600 : 2600);
    return () => clearTimeout(id);
  }, [step]);

  return (
    <p>
      <span className="sr-only">{ROLES.join(", ")}</span>
      <span aria-hidden="true">
        <FlapText
          text={ROLES[step % ROLES.length]}
          length={17}
          active
          className="text-[clamp(0.95rem,4.3vw,1.75rem)]"
        />
      </span>
    </p>
  );
}
