import { ContactForm } from "@/components/contact/contact-form";
import { CopyButton } from "@/components/contact/copy-button";
import { Letters } from "@/components/motion/letters";
import { siteConfig } from "@/lib/config";

export function Contact() {
  return (
    <section
      id="contact"
      className="gutter flex flex-wrap gap-x-[5vw] gap-y-36 overflow-x-clip bg-orchid py-[clamp(72px,10vw,130px)]"
    >
      <div className="grid min-w-0 flex-[1_1_300px] content-start justify-items-start gap-5">
        <h2 className="display text-[clamp(2.9rem,7vw,6.8rem)]">
          <Letters text="Let's work together" />
        </h2>
        <p className="max-w-[34ch] text-[21px] leading-snug font-semibold">
          Tell me about your project or an open role. You are also welcome to email me directly.
        </p>
        <a href={`mailto:${siteConfig.email}`} className="link max-w-full wrap-anywhere">
          {siteConfig.email}
        </a>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <CopyButton text={siteConfig.email} label="Copy email" />
          {siteConfig.socials.map((social) => (
            <a key={social.label} href={social.href} className="link">
              {social.label}
            </a>
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-[1.2_1_320px] lg:pt-16">
        <ContactForm direct={Boolean(process.env.RESEND_API_KEY)} />
      </div>
    </section>
  );
}
