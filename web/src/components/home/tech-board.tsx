"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { FlapText } from "@/components/motion/flap-text";
import { Bullet } from "@/components/ui/bullet";
import { projects } from "@/lib/projects";

const technologies = [
  "Next.js",
  "TypeScript",
  "Flutter",
  "Supabase",
  "MariaDB",
  "Laravel",
];

function TechRow({ name }: { name: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const used = projects.filter((project) => project.stack.includes(name));

  return (
    <li
      ref={ref}
      className="flex items-center justify-between gap-4 border-t border-paper/25 py-4 md:py-5"
    >
      <FlapText
        text={name}
        length={10}
        active={inView}
        className="text-[clamp(1.1rem,4.6vw,3rem)]"
      />
      <span className="flex gap-1.5 md:gap-2">
        <span className="sr-only">
          Dipakai di {used.map((project) => project.name).join(", ")}
        </span>
        {used.map((project) => (
          <Bullet
            key={project.slug}
            {...project}
            className="size-7 text-sm md:size-11 md:text-xl"
          />
        ))}
      </span>
    </li>
  );
}

export function TechBoard() {
  return (
    <ul className="border-b border-paper/25">
      {technologies.map((name) => (
        <TechRow key={name} name={name} />
      ))}
    </ul>
  );
}
