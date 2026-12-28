import { Reveal, RevealWords } from "@/components/motion/reveal";
import { RollIn } from "@/components/motion/roll-in";
import { RouteStops } from "@/components/projects/route-stops";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Bullet } from "@/components/ui/bullet";
import type { Project } from "@/types/project";

export function ProjectPanel({ project }: { project: Project }) {
  return (
    <article
      className="flex h-full flex-col justify-between gap-12 px-4 py-10 sm:px-8 md:py-14 lg:px-12"
      style={{ backgroundColor: project.color, color: project.ink }}
    >
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>
          <RollIn>
            <Bullet
              letter={project.letter}
              color={project.ink}
              ink={project.color}
              className="size-16 text-4xl md:size-20 md:text-5xl"
            />
          </RollIn>
          <h3 className="display mt-6 text-[clamp(2.75rem,8.5vw,7.5rem)]">
            <RevealWords text={project.name} />
          </h3>
        </div>
        <Reveal delay={0.15}>
          <p className="max-w-[46ch] text-lg leading-relaxed md:text-xl">
            {project.summary}
          </p>
        </Reveal>
      </div>

      <RouteStops stops={project.stops} fill={project.color} />

      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 font-semibold">
        <p>{project.stack.join(", ")}</p>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {project.live && (
            <ArrowLink href={project.live}>Buka aplikasi</ArrowLink>
          )}
          <ArrowLink href={project.repo}>Lihat kode</ArrowLink>
        </div>
      </div>
    </article>
  );
}
