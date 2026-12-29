"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Bird } from "@/components/city/bird";
import { ContactLink } from "@/components/contact/contact-intent";
import { useMotionState } from "@/components/motion/motion-provider";

const steps = [
  { name: "Scout", text: "You tell me who uses it and what goes wrong today." },
  { name: "Sketch", text: "I turn it into something you can click before it gets built." },
  { name: "Build", text: "It comes together piece by piece, and you try each one." },
  { name: "Launch", text: "It goes live, and your team learns how to use it." },
];

/** Merpati berjalan dari tahap ke tahap mengikuti scroll. */
export function Steps() {
  const ref = useRef<HTMLElement>(null);
  const { calm } = useMotionState();
  const [current, setCurrent] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const left = useTransform(scrollYProgress, [0.05, 0.9], ["0%", "100%"]);
  const shift = useTransform(scrollYProgress, [0.05, 0.9], ["0%", "-100%"]);

  useMotionValueEvent(scrollYProgress, "change", (value) =>
    setCurrent(Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length)))),
  );

  return (
    <section ref={ref} className={`bg-ink text-white ${calm ? "" : "h-[320svh]"}`}>
      <div className="gutter sticky top-0 flex min-h-svh flex-col justify-center overflow-x-clip py-5 sm:py-10">
        <h2 className="display text-[clamp(2.3rem,6vw,5.6rem)]">How we get there</h2>
        <div className="relative mt-3 h-[clamp(84px,20svh,210px)] sm:mt-6 border-b-8 border-pistachio">
          <motion.div
            style={calm ? { left: 0 } : { left, x: shift }}
            className="absolute -bottom-[3px] h-full"
          >
            <Bird className="h-full w-auto" />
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
            Tell me about your project
          </ContactLink>
        </div>
      </div>
    </section>
  );
}
