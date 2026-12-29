"use client";

import { useRef, useState } from "react";
import { ModuleArt } from "@/components/city/module-art";
import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";
import type { ProjectModule } from "@/types/project";

const discs = [
  "var(--color-pistachio)",
  "var(--color-orchid)",
  "var(--color-periwinkle)",
  "var(--color-teal)",
];

/** Bagian-bagian aplikasi. Yang dipilih melebar, menjelaskan isinya, dan gambarnya bergerak. */
export function ProjectModules({ modules }: { modules: ProjectModule[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(0);
  usePauseOffscreen(ref);

  return (
    <ul ref={ref} className="flex flex-col gap-2 lg:flex-row lg:gap-3">
      {modules.map((module, index) => {
        const active = index === open;
        return (
          <li
            key={module.name}
            className="module min-w-0 lg:basis-0"
            style={{ flexGrow: active ? 2.4 : 1 }}
          >
            <button
              type="button"
              data-active={active || undefined}
              aria-expanded={active}
              onClick={() => setOpen(index)}
              className={`module-card relative flex w-full cursor-pointer flex-col gap-2 overflow-hidden rounded-3xl px-5 py-4 text-left lg:h-[168px] ${active ? "min-h-[136px] bg-ink pr-[118px] text-white lg:pr-[158px]" : "min-h-[72px] justify-center bg-white pr-[92px] lg:justify-start lg:pr-5"}`}
            >
              <span className="display relative z-10 text-xl lg:text-lg xl:text-xl">{module.name}</span>
              {active && (
                <span className="module-text relative z-10 leading-snug font-semibold lg:text-lg xl:text-xl">
                  {module.text}
                </span>
              )}
              <ModuleArt
                name={module.art}
                disc={discs[index % discs.length]}
                className={`module-art absolute ${active ? "-right-3 -bottom-4 w-[120px] lg:-right-3 lg:-bottom-3 lg:w-[160px]" : "-right-2 -bottom-3 w-[84px] lg:-right-4 lg:-bottom-5 lg:w-[116px]"}`}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
