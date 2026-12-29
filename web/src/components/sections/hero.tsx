"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Bird } from "@/components/city/bird";
import { Letters } from "@/components/motion/letters";
import { useMotionState } from "@/components/motion/motion-provider";
import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";
import { siteConfig } from "@/lib/config";

/** Merpati di atap. Terbang lalu kembali saat diklik. */
function RooftopBird() {
  const { calm } = useMotionState();
  const [flight, setFlight] = useState<"" | "away" | "back">("");

  useEffect(() => {
    if (!flight) return;
    const timer = window.setTimeout(
      () => setFlight(flight === "away" ? "back" : ""),
      flight === "away" ? 1500 : 1000,
    );
    return () => window.clearTimeout(timer);
  }, [flight]);

  return (
    <button
      type="button"
      aria-label="Make the pigeon fly"
      onClick={() => !calm && !flight && setFlight("away")}
      className="absolute right-[max(7vw,14px)] bottom-[7.2%] z-10 w-[clamp(190px,25vw,350px)] cursor-pointer"
    >
      <span className={`block ${flight ? `flying fly-${flight}` : ""}`}>
        <Bird className="block w-full" />
      </span>
    </button>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { calm } = useMotionState();
  usePauseOffscreen(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const far = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : 150]);
  const near = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : 70]);
  const sun = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : 230]);
  const pan = (distance: number) => ({
    transform: `translateX(calc(var(--px, 0) * ${distance}px))`,
  });

  return (
    <section
      ref={ref}
      className="relative h-[max(100svh,720px)] overflow-hidden bg-orchid lg:max-h-[1000px]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1280 520"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 -left-[2%] h-[66%] w-[104%]"
      >
        <motion.g style={{ y: sun }}>
          <g style={pan(-10)}>
            <g className="spin">
              <circle cx="980" cy="190" r="168" fill="none" stroke="#dcf27a" strokeWidth="30" strokeDasharray="22 30.78" />
            </g>
            <circle cx="980" cy="190" r="128" fill="#dcf27a" />
          </g>
        </motion.g>
        <g className="clouds" fill="#fff">
          <path d="M90 120a30 30 0 0 1 56-14 26 26 0 0 1 44 14zM690 80a26 26 0 0 1 48-12 22 22 0 0 1 38 12z" />
        </g>
        <motion.g style={{ y: far }}>
          <g style={pan(-18)}>
            <path
              fill="#93a4ff"
              d="M-60 520V260h70v-50h50v-60h20v60h50v90h50V180h30l10-70 10 70h30v120h60v-80h90v90h50V170h24l24-90 24 90h24v130h60v-70h90v100h60V200h70v-40h40v40h50v110h60v-70h90v90h60V210h90v310z"
            />
          </g>
        </motion.g>
        <motion.g style={{ y: near }}>
          <g style={pan(-34)}>
            <path
              fill="#19c5a3"
              d="M-60 520V340h90v-60h100v80h70V260h110v90h80v-50h110v70h90V270h40v-30h50v30h30v90h90v-60h110v70h80V260h110v90h90v-60h110v230z"
            />
            <g fill="#dcf27a">
              <path className="twinkle" d="M50 300h16v22H50zM90 300h16v22H90zM230 290h16v22h-16zM430 330h16v22h-16zM620 290h16v22h-16zM1010 290h16v22h-16z" />
              <path className="twinkle-late" d="M50 340h16v22H50zM270 290h16v22h-16zM230 330h16v22h-16zM470 330h16v22h-16zM660 290h16v22h-16zM620 330h16v22h-16zM810 330h16v22h-16zM1050 330h16v22h-16z" />
            </g>
          </g>
        </motion.g>
        <path fill="#2b0f3a" d="M-20 408h1330v10H-20zM60 416h12v104H60zM360 416h12v104h-12zM660 416h12v104h-12zM960 416h12v104h-12zM1230 416h12v104h-12z" />
        <g className="train">
          <path fill="#ff6d4d" d="M0 352h270v54H0zM280 352h270v54H280zM560 352h230q34 0 40 54H560z" />
          <path fill="#efe4ff" d="M18 364h44v20H18zM78 364h44v20H78zM138 364h44v20h-44zM198 364h44v20h-44zM298 364h44v20h-44zM358 364h44v20h-44zM418 364h44v20h-44zM478 364h44v20h-44zM578 364h44v20h-44zM638 364h44v20h-44zM698 364h44v20h-44zM762 364h34q14 4 18 20h-52z" />
        </g>
        <path fill="#2b0f3a" d="M-30 470h1340v60H-30z" />
        <path fill="#4a2360" d="M-30 458h1340v18H-30z" />
      </svg>

      <div className="gutter pointer-events-none relative z-20 pt-[clamp(28px,5svh,64px)]">
        <h1 className="display pointer-events-auto max-w-[11.5em] text-[clamp(2.9rem,min(8.7vw,17svh),8.6rem)]">
          <Letters text="Software built for business." when="load" />
        </h1>
        <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-x-7 gap-y-4">
          <p className="max-w-[40ch] text-xl leading-snug font-bold">
            I&apos;m {siteConfig.name}, a software engineer who turns daily operations into clear, dependable digital products.
          </p>
          <a href="#work" className="btn">
            View my work
            <svg aria-hidden="true" viewBox="0 0 16 22" className="w-4">
              <path d="M8 0v19M1 12l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="3.5" />
            </svg>
          </a>
        </div>
      </div>

      <RooftopBird />
      <svg
        aria-hidden="true"
        viewBox="0 0 200 130"
        className="absolute right-[calc(max(7vw,14px)+clamp(162px,22vw,310px))] bottom-[7%] w-[clamp(96px,13vw,180px)]"
      >
        <path fill="#ff6d4d" d="M26 8h132q10 0 10 10v92H16V18q0-10 10-10z" />
        <path fill="#2b0f3a" d="M28 20h128v80H28z" />
        <g fill="none" strokeWidth="7" strokeLinecap="round">
          <path className="typing" stroke="#dcf27a" d="M42 38h52" />
          <path className="typing" stroke="#f59bdb" d="M56 56h60" />
          <path className="typing" stroke="#19c5a3" d="M56 74h40" />
        </g>
        <path fill="#ff9478" d="M0 110h184l12 14H0z" />
      </svg>
    </section>
  );
}
