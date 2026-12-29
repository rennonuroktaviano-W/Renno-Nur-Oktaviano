"use client";

import { useEffect, type RefObject } from "react";

/**
 * Menghentikan animasi CSS di dalam elemen selama tidak terlihat di layar.
 * Variabel `--play` diwariskan, jadi berlaku juga untuk gambar di dalam <use>.
 */
export function usePauseOffscreen(ref: RefObject<Element | null>) {
  useEffect(() => {
    const element = ref.current as HTMLElement | SVGElement | null;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.style.removeProperty("--play");
      else element.style.setProperty("--play", "paused");
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
}
