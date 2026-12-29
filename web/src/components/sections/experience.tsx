import { Scene } from "@/components/city/scene";
import { Letters } from "@/components/motion/letters";
import { Reveal } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { FlightPath } from "@/components/sections/flight-path";
import { ProjectModules } from "@/components/sections/project-modules";
import { experience } from "@/lib/experience";

const colors = ["bg-orchid", "bg-white", "bg-teal"];

export function Experience() {
  const { company, internship, contract } = experience;

  return (
    <section
      id="experience"
      className="gutter overflow-x-clip bg-periwinkle py-[clamp(72px,10vw,130px)]"
    >
      <h2 className="display max-w-[11em] text-[clamp(2.6rem,7.6vw,7.4rem)]">
        <Letters text="Came as an intern. Got kept." />
      </h2>

      <div className="mt-12">
        <h3 className="display text-[clamp(1.6rem,3.2vw,2.75rem)]">{internship.title}</h3>
        <p className="mt-2 text-xl font-bold">
          {company}, {internship.period}
        </p>
        <p className="mt-1 text-xl font-semibold">{internship.summary}</p>
        <ul className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5">
          {internship.work.map((item, index) => (
            <li key={item.name}>
              <Reveal index={index} className="h-full">
                <div
                  className={`grid h-full content-start justify-items-start gap-3 rounded-[28px] p-7 ${colors[index % colors.length]}`}
                >
                  <h4 className="display text-[1.7rem]">{item.name}</h4>
                  <p className="text-lg font-semibold">{item.text}</p>
                  {item.href && (
                    <a href={item.href} className="link">
                      See the project
                    </a>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <FlightPath />

      <h3 className="display text-[clamp(1.6rem,3.2vw,2.75rem)]">{contract.title}</h3>
      <p className="mt-2 text-xl font-bold">
        {company}, {contract.period}
      </p>
      <Reveal className="mt-7">
        <div className="grid gap-7 rounded-[40px] bg-pistachio p-[clamp(20px,3.4vw,48px)]">
          <div className="flex flex-wrap items-center gap-x-[4vw] gap-y-6">
            <Tilt className="min-w-0 flex-[1_1_260px]">
              <Scene slug="hris" className="mx-auto block max-h-[46svh] w-full" />
            </Tilt>
            <div className="grid min-w-0 flex-[1.1_1_280px] gap-4">
              <h4 className="display text-[clamp(2.4rem,5.6vw,5.4rem)]">
                <Letters text={contract.product} />
              </h4>
              <p className="max-w-[42ch] text-xl leading-snug font-semibold">{contract.summary}</p>
              <p className="font-extrabold">Built with {contract.stack.join(", ")}</p>
            </div>
          </div>
          <ProjectModules modules={contract.modules} />
        </div>
      </Reveal>
    </section>
  );
}
