"use client";

import { useState } from "react";
import type { ProjectModule } from "@/types/project";

/** Bagian-bagian aplikasi. Yang dipilih melebar dan menampilkan penjelasannya. */
export function ProjectModules({ modules }: { modules: ProjectModule[] }) {
  const [open, setOpen] = useState(0);

  return (
    <ul className="flex flex-col gap-2 lg:flex-row">
      {modules.map((module, index) => {
        const active = index === open;
        return (
          <li
            key={module.name}
            className="module min-w-0 lg:basis-0"
            style={{ flexGrow: active ? 2.6 : 1 }}
          >
            <button
              type="button"
              aria-expanded={active}
              onClick={() => setOpen(index)}
              className={`flex h-full w-full cursor-pointer flex-col justify-between gap-2 rounded-3xl px-5 py-4 text-left transition-colors lg:h-[150px] ${active ? "bg-ink text-white" : "bg-white hover:bg-lilac"}`}
            >
              <span className="display text-xl">{module.name}</span>
              {active && <span className="text-lg leading-snug font-semibold">{module.text}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
