"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Scene } from "@/components/city/scene";
import { Letters } from "@/components/motion/letters";
import { useMotionState } from "@/components/motion/motion-provider";
import { Tilt } from "@/components/motion/tilt";
import { projects, skills } from "@/lib/projects";

export function Skills() {
  const { calm } = useMotionState();
  const [skill, setSkill] = useState(skills[0]);
  const proof = projects.filter((project) => project.stack.includes(skill));

  return (
    <section id="skills" className="gutter py-[clamp(72px,10vw,130px)]">
      <h2 className="display text-[clamp(2.4rem,6.4vw,6rem)]">
        <Letters text="Expertise, proven in practice" />
      </h2>
      <p className="mt-4 mb-6 text-xl font-semibold">Select a technology to see the projects behind it.</p>
      <div role="group" aria-label="Technology" className="flex flex-wrap gap-2.5">
        {skills.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === skill}
            onClick={() => setSkill(name)}
            className={`chip min-h-14 rounded-full px-6 text-xl font-extrabold ${name === skill ? "bg-ink text-white" : "bg-white"}`}
          >
            {name}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {skill}: {proof.map((project) => project.name).join(", ")}
      </p>
      <ul className="mt-9 grid grid-cols-[repeat(auto-fill,minmax(min(100%,250px),1fr))] gap-5 lg:min-h-[330px]">
        {proof.map((project, index) => (
          <motion.li
            key={project.slug}
            layout={!calm}
            initial={calm ? false : { scale: 0.6, rotate: index % 2 ? 7 : -7, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={calm ? { duration: 0 } : { type: "spring", bounce: 0.45, delay: index * 0.05 }}
          >
            <Tilt>
              <a href={`#${project.slug}`} className="block overflow-hidden rounded-3xl bg-white">
                <Scene slug={project.slug} className="block w-full" />
                <span className="display block px-5 py-5 text-2xl">{project.name}</span>
              </a>
            </Tilt>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
