import { Subway } from "@/components/city/subway";
import { Letters } from "@/components/motion/letters";
import { siteConfig } from "@/lib/config";

/** Warna dan huruf bulatan meniru penanda jalur subway New York. */
const lines: Record<string, { mark: string; color: string }> = {
  GitHub: { mark: "G", color: "bg-coral" },
  LinkedIn: { mark: "L", color: "bg-periwinkle" },
  X: { mark: "X", color: "bg-orchid" },
};

const sign =
  "sign group flex min-h-[88px] flex-[1_1_270px] cursor-pointer items-center gap-4 rounded-2xl border-t-[6px] border-white bg-[#170820] px-5 py-4 text-left sm:max-w-[360px]";

export function Footer() {
  return (
    <footer className="overflow-x-clip bg-ink text-white">
      <div className="gutter pt-20 pb-14">
        <p className="display text-[clamp(2.4rem,10vw,10rem)] text-pistachio">
          <Letters text="Let's build something lasting." />
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-8">
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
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
      <Subway />
      <div className="gutter flex flex-wrap justify-between gap-x-8 gap-y-1 bg-plum py-6 font-bold">
        <span>{siteConfig.name}</span>
        <span>{siteConfig.role}</span>
      </div>
    </footer>
  );
}
