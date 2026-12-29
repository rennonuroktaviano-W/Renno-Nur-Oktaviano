import { Bird } from "@/components/city/bird";
import { ContactLink } from "@/components/contact/contact-intent";
import { Letters } from "@/components/motion/letters";
import { siteConfig } from "@/lib/config";

export function Hiring() {
  return (
    <section
      id="hiring"
      className="gutter flex flex-wrap items-end gap-x-[4vw] overflow-x-clip bg-coral pt-[clamp(72px,10vw,130px)]"
    >
      <div className="grid min-w-0 flex-[1.5_1_320px] justify-items-start gap-6 pb-16">
        <h2 className="display text-[clamp(2.6rem,7vw,6.8rem)]">
          <Letters text="Ownership from start to finish." />
        </h2>
        <p className="max-w-[50ch] text-[21px] leading-snug font-semibold">
          I take responsibility for the full process: understanding the need, designing the
          experience, and refining the product until it serves the people who use it. AI helps me
          work faster, and every decision remains my own.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <ContactLink intent="role">Discuss a role</ContactLink>
          {siteConfig.cv ? (
            <a href={siteConfig.cv} download className="link">
              Download CV
            </a>
          ) : (
            <span className="rounded-full border-[3px] border-dashed border-ink px-5 py-3 font-extrabold">
              CV coming soon
            </span>
          )}
        </div>
      </div>
      <Bird className="greet -mb-1 block w-full max-w-[460px] min-w-0 flex-[1_1_260px]" />
    </section>
  );
}
