import { Hero } from "@/components/home/hero";
import { ProjectStack } from "@/components/home/project-stack";
import { TechBoard } from "@/components/home/tech-board";
import { TrainDoors } from "@/components/home/train-doors";
import { Reveal, RevealWords } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section>
        <div className="flex flex-wrap items-end justify-between gap-6 bg-paper px-4 py-16 text-ink sm:px-8 md:py-24 lg:px-12">
          <h2 className="display max-w-[12ch] text-[clamp(2.75rem,8vw,7rem)]">
            <RevealWords text="Jalur yang sudah saya bangun" />
          </h2>
          <Reveal>
            <ArrowLink href="/proyek" className="font-semibold">
              Semua proyek
            </ArrowLink>
          </Reveal>
        </div>
        <ProjectStack />
      </section>

      <section className="relative z-10 grid gap-12 bg-ink px-4 py-24 sm:px-8 md:py-36 lg:grid-cols-[1fr_1.6fr] lg:px-12">
        <div>
          <h2 className="display text-[clamp(2.5rem,5.5vw,5rem)]">
            <RevealWords text="Teknologi yang saya pakai" />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-dim">
              Bulatan di kanan menunjukkan proyek yang memakainya.
            </p>
          </Reveal>
        </div>
        <TechBoard />
      </section>

      <TrainDoors />
    </>
  );
}
