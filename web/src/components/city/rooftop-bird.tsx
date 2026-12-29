"use client";

import { animate, motion, useMotionValue, type AnimationPlaybackControls } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bird } from "@/components/city/bird";
import { useMotionState } from "@/components/motion/motion-provider";
import { locate, loop } from "@/lib/flight";

type Stage = "arrive" | "idle" | "crouch" | "fly" | "land";

const restEvery = 16_000;
const trailLength = 0.3;

/**
 * Merpati di atap. Mendarat saat halaman dibuka, lalu sesekali atau saat diklik
 * terbang keluar layar, masuk lagi dari kiri, berputar di udara, dan mendarat.
 */
export function RooftopBird() {
  const { calm } = useMotionState();
  const [stage, setStage] = useState<Stage>("arrive");
  const button = useRef<HTMLButtonElement>(null);
  const exit = useRef<SVGPathElement>(null);
  const entry = useRef<SVGPathElement>(null);
  const controls = useRef<AnimationPlaybackControls>(undefined);
  const busy = useRef(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);

  const fly = useCallback(() => {
    const perch = button.current;
    const sky = perch?.parentElement;
    const out = exit.current;
    const back = entry.current;
    if (busy.current || !perch || !sky || !out || !back) return;
    busy.current = true;

    const width = sky.clientWidth;
    const height = sky.clientHeight;
    const size = perch.offsetWidth;
    const homeX = perch.offsetLeft + size / 2;
    const homeY = perch.offsetTop + perch.offsetHeight / 2;
    const radius = Math.min(height * 0.17, width * 0.2);
    const loopX = width * 0.42;
    const loopY = height * 0.74;
    out.setAttribute(
      "d",
      `M${homeX} ${homeY}C${homeX + size * 0.3} ${homeY - size * 0.1} ${homeX + size * 0.4} ${height * 0.35} ${width + size} ${height * 0.12}`,
    );
    back.setAttribute(
      "d",
      `M${-size} ${height * 0.5}C${width * 0.08} ${height * 0.62} ${width * 0.2} ${loopY} ${loopX} ${loopY}${loop(loopX, loopY, radius)}C${width * 0.56} ${loopY} ${homeX - size * 0.9} ${homeY - size * 0.9} ${homeX} ${homeY}`,
    );
    const total = back.getTotalLength();
    back.style.strokeDasharray = `0 ${total}`;

    const follow = (path: SVGPathElement, progress: number, flare = 0) => {
      const point = locate(path, progress);
      x.set(point.x - homeX);
      y.set(point.y - homeY);
      rotate.set(point.angle * (1 - flare) - 16 * Math.sin(flare * Math.PI));
    };
    const land = () => {
      x.set(0);
      y.set(0);
      rotate.set(0);
      back.style.strokeDasharray = `0 ${total}`;
      setStage("land");
      controls.current = animate(0, 1, {
        duration: 0.6,
        onComplete: () => {
          busy.current = false;
          setStage("idle");
        },
      });
    };
    const comeBack = () => {
      controls.current = animate(0, 1, {
        duration: 3.4,
        ease: [0.3, 0.1, 0.35, 1],
        onUpdate: (progress) => {
          follow(back, progress, Math.max(0, (progress - 0.86) / 0.14));
          // Jejak menyusut lagi menjelang mendarat.
          const tail = Math.min(trailLength, progress, (1 - progress) * 1.6) * total;
          back.style.strokeDasharray = `${tail} ${total * 2}`;
          back.style.strokeDashoffset = `${tail - progress * total}`;
        },
        onComplete: land,
      });
    };
    const takeOff = () => {
      setStage("fly");
      controls.current = animate(0, 1, {
        duration: 1.1,
        ease: [0.5, 0, 0.8, 0.6],
        onUpdate: (progress) => follow(out, progress),
        onComplete: comeBack,
      });
    };

    setStage("crouch");
    controls.current = animate(0, 1, { duration: 0.28, onComplete: takeOff });
  }, [rotate, x, y]);

  useEffect(() => {
    if (calm) return;
    const trail = entry.current;
    const timer = window.setInterval(() => {
      const box = button.current?.getBoundingClientRect();
      const visible = box && box.bottom > 0 && box.top < window.innerHeight;
      if (visible && !document.hidden) fly();
    }, restEvery);
    return () => {
      window.clearInterval(timer);
      controls.current?.stop();
      busy.current = false;
      x.set(0);
      y.set(0);
      rotate.set(0);
      if (trail) trail.style.strokeDasharray = "0 1";
      setStage("idle");
    };
  }, [calm, fly, rotate, x, y]);

  // Saat terbang, merpati lewat di belakang Renno.
  const pose = !calm && (stage === "fly" || stage === "arrive") ? "fly" : "stand";

  return (
    <>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        <path ref={exit} fill="none" />
        <path
          ref={entry}
          fill="none"
          stroke="#fff"
          strokeWidth="9"
          strokeLinecap="butt"
          strokeDasharray="0 1"
        />
      </svg>
      <button
        ref={button}
        type="button"
        aria-label="Make the pigeon fly"
        onClick={() => !calm && stage === "idle" && fly()}
        className={`greet absolute right-(--edge) bottom-[7.2%] ${pose === "fly" ? "z-[1]" : "z-10"} w-[calc(var(--unit)*25)] cursor-pointer`}
      >
        <motion.span style={{ x, y, rotate }} className="block">
          <span
            className={`block ${calm ? "" : `bird-${stage}`}`}
            onAnimationEnd={(event) => {
              if (event.animationName === "bird-arrive") setStage("land");
              else if (event.animationName === "bird-land" && !busy.current) setStage("idle");
            }}
          >
            <Bird pose={pose} className="block w-full" />
          </span>
        </motion.span>
      </button>
    </>
  );
}
