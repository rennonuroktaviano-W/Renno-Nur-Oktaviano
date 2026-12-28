"use client";

import { motion } from "motion/react";

/** Bagian-bagian proyek sebagai stasiun; garisnya tergambar saat terlihat. */
export function RouteStops({ stops, fill }: { stops: string[]; fill: string }) {
  return (
    <motion.ol
      className="relative grid gap-5 md:auto-cols-fr md:grid-flow-col md:gap-0"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.18, delayChildren: 0.25 }}
    >
      <motion.span
        aria-hidden="true"
        className="absolute bottom-3 left-[9px] top-3 w-1.5 origin-top bg-current md:hidden"
        variants={{ hidden: { scaleY: 0 }, visible: { scaleY: 1 } }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute left-0 right-0 top-[9px] hidden h-1.5 origin-left bg-current md:block"
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
      {stops.map((stop) => (
        <li
          key={stop}
          className="relative flex items-center gap-4 font-semibold md:flex-col md:items-start"
        >
          <motion.span
            aria-hidden="true"
            className="size-6 shrink-0 rounded-full border-[5px] border-current"
            style={{ backgroundColor: fill }}
            variants={{ hidden: { scale: 0 }, visible: { scale: 1 } }}
            transition={{ type: "spring", stiffness: 420, damping: 18 }}
          />
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            {stop}
          </motion.span>
        </li>
      ))}
    </motion.ol>
  );
}
