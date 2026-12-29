"use client";

import { Letters } from "@/components/motion/letters";
import { useMotionState } from "@/components/motion/motion-provider";
import { siteConfig } from "@/lib/config";

export function Footer() {
  const { still, toggle } = useMotionState();

  return (
    <footer className="gutter overflow-x-clip bg-ink pt-20 pb-9 text-white">
      <p className="display text-[clamp(2.4rem,10vw,10rem)] text-pistachio">
        <Letters text="Let's build something lasting." />
      </p>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <span>{siteConfig.name}</span>
        <div className="flex flex-wrap gap-x-8">
          <button type="button" className="link" onClick={toggle}>
            {still ? "Play motion" : "Pause motion"}
          </button>
          <a href="#top" className="link">
            Back to the top
          </a>
        </div>
      </div>
    </footer>
  );
}
