"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ProjectPanel } from "@/components/projects/project-panel";
import { featuredProjects } from "@/lib/projects";
import type { Project } from "@/types/project";

function StackedPanel({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);

  return (
    <div ref={ref} className="stack-item">
      <motion.div style={{ scale }} className="h-full origin-top">
        <ProjectPanel project={project} />
      </motion.div>
    </div>
  );
}

export function ProjectStack() {
  return (
    <div>
      {featuredProjects.map((project) => (
        <StackedPanel key={project.slug} project={project} />
      ))}
    </div>
  );
}
