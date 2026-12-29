"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Bird } from "@/components/city/bird";
import { ContactLink } from "@/components/contact/contact-intent";
import { useMotionState } from "@/components/motion/motion-provider";
import { useFacing } from "@/hooks/use-facing";

const steps = [
  { name: "Discover", text: "We define who it serves and what to improve." },
  { name: "Design", text: "You review an interactive prototype first." },
  { name: "Build", text: "You review each finished part in stages." },
  { name: "Launch", text: "It goes live, with guidance for your team." },
];

/** Merpati berjalan dari tahap ke tahap mengikuti scroll, lalu lepas landas di tahap terakhir. */
export function Steps() {
  const ref = useRef<HTMLElement>(null);
  const { calm } = useMotionState();
  const [current, setCurrent] = useState(0);
  const [walking, setWalking] = useState(false);
  const [launched, setLaunched] = useState(false);
  const rest = useRef<number>(undefined);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const left = useTransform(scrollYProgress, [0.05, 0.9], ["0%", "100%"]);
  const shift = useTransform(scrollYProgress, [0.05, 0.9], ["0%", "-100%"]);

  const facing = useFacing(scrollYProgress);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setCurrent(Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length))));
    setLaunched(value > 0.84);
    setWalking(true);
    window.clearTimeout(rest.current);
    rest.current = window.setTimeout(() => setWalking(false), 180);
  });
  useEffect(() => () => window.clearTimeout(rest.current), []);

  const flying = launched && !calm;

  return (
    <section ref={ref} className={`bg-ink text-white ${calm ? "" : "h-[320svh]"}`}>
      <div className="gutter sticky top-0 flex min-h-svh flex-col justify-center overflow-x-clip py-5 sm:py-10">
        <h2 className="display relative z-10 text-[clamp(2.3rem,6vw,5.6rem)]">How we work together</h2>
        <div className="relative mt-3 h-[clamp(84px,20svh,210px)] sm:mt-6 border-b-8 border-pistachio">
          <motion.div
            style={calm ? { left: 0 } : { left, x: shift }}
            className="absolute -bottom-[3px] h-full"
          >
            <motion.div style={{ scaleX: calm ? 1 : facing }} className="h-full">
              <motion.div
                animate={flying ? { y: "-16%", rotate: -10 } : { y: "0%", rotate: 0 }}
                transition={{ type: "spring", stiffness: 90, damping: 13 }}
                className={`h-full ${walking && !flying && !calm ? "walking" : ""}`}
              >
                <Bird pose={flying ? "fly" : "stand"} className="h-full w-auto" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
        <ol className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.name}
              className={`rounded-3xl p-3.5 transition-colors duration-300 sm:p-6 ${calm || index === current ? "bg-pistachio text-ink" : "bg-plum"}`}
            >
              <h3 className="display text-[clamp(1.3rem,2.4vw,2.1rem)]">{step.name}</h3>
              <p className="mt-1 text-base leading-tight font-semibold sm:text-lg">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 sm:mt-8">
          <ContactLink intent="project" className="btn btn-light">
            Discuss your project
          </ContactLink>
        </div>
      </div>
    </section>
  );
}
