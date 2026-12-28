"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { siteConfig } from "@/lib/config";

/** Pintu kereta yang terbuka mengikuti scroll dan memperlihatkan ajakan. */
export function TrainDoors() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const left = useTransform(scrollYProgress, [0.08, 0.85], ["0%", "-101%"]);
  const right = useTransform(scrollYProgress, [0.08, 0.85], ["0%", "101%"]);
  const scale = useTransform(scrollYProgress, [0.08, 0.95], [0.8, 1]);

  return (
    <section ref={ref} className="h-[220svh] motion-reduce:h-auto">
      <div className="sticky top-16 grid h-[calc(100svh-4rem)] place-items-center overflow-hidden bg-signal px-4 text-ink">
        <motion.div style={{ scale }} className="text-center">
          <h2 className="display text-[clamp(3rem,12vw,11rem)]">
            Punya ide?
            <br />
            Ayo berangkat.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ArrowLink href="/kontak" className="button button-dark">
              Hubungi saya
            </ArrowLink>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex min-h-12 items-center px-2 font-semibold underline underline-offset-4"
            >
              Kirim email
            </a>
          </div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ x: left }}
          className="door left-0 border-r-[3px]"
        >
          <span className="door-window" />
        </motion.div>
        <motion.div
          aria-hidden="true"
          style={{ x: right }}
          className="door right-0 border-l-[3px]"
        >
          <span className="door-window" />
        </motion.div>
      </div>
    </section>
  );
}
