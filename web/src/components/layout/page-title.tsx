import { RevealWords } from "@/components/motion/reveal";

export function PageTitle({ children }: { children: string }) {
  return (
    <h1 className="display px-4 pb-10 pt-14 text-[clamp(3.25rem,13vw,12rem)] sm:px-8 md:pt-20 lg:px-12">
      <RevealWords text={children} />
    </h1>
  );
}
