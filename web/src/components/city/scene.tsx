"use client";

import { useRef } from "react";
import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";

type SceneProps = { slug: string; className?: string };

/** Adegan bergerak milik satu proyek. Gambarnya ada di `sprite.tsx`. */
export function Scene({ slug, className }: SceneProps) {
  const ref = useRef<SVGSVGElement>(null);
  usePauseOffscreen(ref);

  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 400 300" className={className}>
      <use href={`#scene-${slug}`} width="400" height="300" />
    </svg>
  );
}
