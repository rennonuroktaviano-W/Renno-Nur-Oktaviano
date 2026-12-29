import { Scene } from "@/components/city/scene";
import { Letters } from "@/components/motion/letters";
import { Tilt } from "@/components/motion/tilt";
import { ProjectModules } from "@/components/sections/project-modules";
import { projects } from "@/lib/projects";

const places = { Web: "On the web", Mobile: "on your phone" };

export function Work() {
  return (
    <section id="work">
      <h2 className="display gutter pt-14 pb-12 text-[clamp(2.6rem,9vw,8.5rem)]">
        <Letters text="Fresh off the block" />
      </h2>
      {projects.map((project, index) => (
        <div key={project.slug} className="contents">
          {/* Penanda di luar panel sticky supaya tautan #slug berhenti di posisi yang tepat. */}
          <span id={project.slug} className="block" />
          <article
            className="stack-panel gutter flex flex-col justify-center gap-[clamp(18px,3svh,36px)] overflow-hidden rounded-t-[40px] py-[clamp(28px,4svh,52px)]"
            style={{ background: project.color }}
          >
            <div className="flex flex-wrap items-center gap-x-[4vw] gap-y-6">
              <div className="grid min-w-0 flex-[1_1_300px] justify-items-start gap-4">
                <h3 className="display text-[clamp(2.7rem,min(6.4vw,13svh),6.8rem)]">
                  <Letters text={project.name} />
                </h3>
                <p className="max-w-[42ch] text-xl leading-snug font-semibold">{project.summary}</p>
                <p className="font-extrabold">
                  {project.platforms.map((platform) => places[platform]).join(" and ")}
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  {project.live && (
                    <a href={project.live} className="btn">
                      Open the live app
                    </a>
                  )}
                  <a href={project.repo} className={project.live ? "link" : "btn"}>
                    View on GitHub
                    <span className="sr-only">: {project.name}</span>
                  </a>
                  {/* Penanda sampai gambar layar proyek tersedia. */}
                  <span className="rounded-full border-[3px] border-dashed border-ink px-4 py-2 text-base font-extrabold">
                    Screenshots coming soon
                  </span>
                </div>
              </div>
              <Tilt className={`min-w-0 flex-[1_1_300px] ${index % 2 ? "lg:-order-1" : ""}`}>
                <Scene slug={project.slug} className="mx-auto block max-h-[46svh] w-full" />
              </Tilt>
            </div>
            <ProjectModules modules={project.modules} />
          </article>
        </div>
      ))}
    </section>
  );
}
