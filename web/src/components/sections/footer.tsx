"use client";

import { Subway } from "@/components/city/subway";
import { Letters } from "@/components/motion/letters";
import { useMotionState } from "@/components/motion/motion-provider";
import { siteConfig } from "@/lib/config";

/** Warna dan huruf bulatan meniru penanda jalur subway New York. */
const lines: Record<string, { mark: string; color: string }> = {
  GitHub: { mark: "G", color: "bg-coral" },
  LinkedIn: { mark: "L", color: "bg-periwinkle" },
  X: { mark: "X", color: "bg-orchid" },
};

const sign =
  "sign group flex min-h-[88px] flex-[1_1_230px] cursor-pointer items-center gap-4 rounded-2xl border-t-[6px] border-white bg-[#170820] px-5 py-4 text-left sm:max-w-[360px]";

export function Footer() {
  const { still, toggle } = useMotionState();

  return (
    <footer className="overflow-x-clip bg-ink text-white">
      <div className="gutter pt-20 pb-14">
        <p className="display text-[clamp(2.4rem,10vw,10rem)] text-pistachio">
          <Letters text="Let's build something lasting." />
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-8">
          <ul className="flex w-full flex-wrap gap-x-7 gap-y-3 xl:w-auto">
            {siteConfig.socials.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="line flex min-h-12 items-center gap-3 text-xl font-extrabold">
                  <span
                    aria-hidden="true"
                    className={`grid size-12 place-items-center rounded-full text-2xl text-ink ${lines[label]?.color ?? "bg-teal"}`}
                  >
                    {lines[label]?.mark ?? label[0]}
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex min-w-0 flex-[1_1_300px] flex-wrap gap-4 xl:justify-end">
            <button type="button" className={sign} onClick={toggle}>
              <Signal go={!still} />
              <span>
                <span className="block text-xl leading-tight font-extrabold">
                  {still ? "Play motion" : "Pause motion"}
                </span>
                <span className="block text-base text-lilac">
                  {still ? "Bring the city back to life" : "Stop all animations"}
                </span>
              </span>
            </button>
            <a href="#top" className={sign}>
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-pistachio text-ink">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="sign-arrow w-7">
                  <path d="M12 22V4M4 11l8-8 8 8" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
              </span>
              <span>
                <span className="block text-xl leading-tight font-extrabold">Back to the top</span>
                <span className="block text-base text-lilac">Next stop: the rooftop</span>
              </span>
            </a>
          </div>
        </div>
      </div>
      <Subway />
      <div className="gutter flex flex-wrap justify-between gap-x-8 gap-y-1 bg-plum py-6 font-bold">
        <span>{siteConfig.name}</span>
        <span>{siteConfig.role}</span>
      </div>
    </footer>
  );
}

/** Lampu penyeberangan: merpati berjalan saat animasi hidup, tangan saat berhenti. */
function Signal({ go }: { go: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 56 56" className="w-14 shrink-0">
      <rect width="56" height="56" rx="12" fill="#2b0f3a" stroke="#ff6d4d" strokeWidth="4" />
      {go ? (
        <path
          fill="#dcf27a"
          d="M10 33l10-3c3-7 9-9 14-11 1-6 5-8 8-8 4 0 6 3 6 5l4 2-5 2c0 9-5 17-13 18l3 7h4v3h-7l-4-10h-2l-4 10h-7v-3h5l3-7c-6 0-11-2-15-5z"
        />
      ) : (
        <path
          d="M20 27V17M26 25V13M32 25V13M38 27V17M20 27v8q0 9 9 9t9-9v-8M20 35l-6-6"
          fill="none"
          stroke="#ff6d4d"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {!go && <path fill="#ff6d4d" d="M20 25h18v12q-2 7-9 7t-9-7z" />}
    </svg>
  );
}
