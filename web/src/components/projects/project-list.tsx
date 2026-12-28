"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ProjectPanel } from "@/components/projects/project-panel";
import { projects } from "@/lib/projects";
import type { Platform } from "@/types/project";

const filters: ("Semua" | Platform)[] = ["Semua", "Web", "Mobile"];

export function ProjectList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Semua");
  const visible = projects.filter(
    (project) => filter === "Semua" || project.platforms.includes(filter),
  );

  return (
    <>
      <div
        role="group"
        aria-label="Saring proyek"
        className="flex gap-2 px-4 pb-10 sm:px-8 lg:px-12"
      >
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={`relative min-h-11 rounded-full px-5 font-semibold transition-colors ${
              filter === item ? "text-ink" : "text-paper hover:text-signal"
            }`}
          >
            {filter === item && (
              <motion.span
                layoutId="filter-aktif"
                className="absolute inset-0 rounded-full bg-paper"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">{item}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {visible.length} proyek ditampilkan
      </p>
      <div>
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.slug}
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -120 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectPanel project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
