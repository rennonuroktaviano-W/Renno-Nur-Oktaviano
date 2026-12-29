"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bird } from "@/components/city/bird";
import { useMotionState } from "@/components/motion/motion-provider";
import { useFacing } from "@/hooks/use-facing";
import { locate, loop } from "@/lib/flight";

function route(width: number, height: number, bird: number) {
  const start = bird / 2;
  const end = width - bird / 2;
  const middle = width * 0.46;
  const low = height * 0.82;
  const radius = Math.min(height * 0.32, width * 0.17);
  return `M${start} ${height * 0.62}C${width * 0.2} ${height * 0.5} ${width * 0.3} ${low} ${middle} ${low}${loop(middle, low, radius)}C${width * 0.66} ${low} ${width * 0.74} ${height * 0.3} ${end} ${height * 0.42}`;
}

/** Merpati terbang dari masa magang ke kontrak dan berputar sekali di tengah jalan. */
export function FlightPath() {
  const ref = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const { calm } = useMotionState();
  const [size, setSize] = useState({ width: 1000, height: 300, bird: 150 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const flight = useTransform(scrollYProgress, [0.16, 0.78], [0, 1]);
  const progress = useSpring(flight, { stiffness: 140, damping: 28 });
  const facing = useFacing(progress);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const path = route(size.width, size.height, size.bird);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      const width = element.clientWidth;
      setSize({ width, height: element.clientHeight, bird: Math.min(190, Math.max(110, width * 0.15)) });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const place = useCallback(() => {
    if (!line.current || !reveal.current) return;
    const at = calm ? 1 : progress.get();
    const point = locate(line.current, at);
    x.set(point.x);
    y.set(point.y);
    rotate.set(calm ? 0 : point.angle);
    if (calm) facing.set(1);
    reveal.current.style.strokeDashoffset = `${1 - at}`;
  }, [calm, facing, progress, rotate, x, y]);

  useMotionValueEvent(progress, "change", place);
  useEffect(place, [place, path]);

  return (
    <div ref={ref} aria-hidden="true" className="relative my-10 h-[clamp(230px,30vw,380px)]">
      <svg
        viewBox={`0 0 ${size.width} ${size.height}`}
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
        strokeLinecap="round"
      >
        <mask id="flight-trail" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <path ref={reveal} d={path} pathLength={1} stroke="#fff" strokeWidth="16" strokeLinecap="butt" strokeDasharray="1 1" />
        </mask>
        <path d={path} stroke="#2b0f3a" strokeWidth="5" strokeDasharray="1 16" opacity="0.35" />
        <path ref={line} d={path} stroke="#2b0f3a" strokeWidth="6" strokeDasharray="6 16" mask="url(#flight-trail)" />
      </svg>
      <motion.div style={{ x, y, rotate, scaleX: facing }} className="absolute top-0 left-0 h-0 w-0">
        <div className="absolute" style={{ width: size.bird, left: -size.bird / 2, top: -size.bird * 0.46 }}>
          <Bird pose="fly" className="w-full" />
        </div>
      </motion.div>
    </div>
  );
}
