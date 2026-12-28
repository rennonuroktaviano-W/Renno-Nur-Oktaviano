"use client";

import { useFlapText } from "@/hooks/use-flap-text";

type FlapTextProps = {
  text: string;
  length: number;
  active: boolean;
  className?: string;
};

export function FlapText({
  text,
  length,
  active,
  className = "",
}: FlapTextProps) {
  const display = useFlapText(text, length, active);

  return (
    <span className={`flap ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="flex gap-[2px]">
        {Array.from(display, (char, index) => (
          <span key={index} className="flap-cell">
            <span key={char} className="flap-char">
              {char}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
