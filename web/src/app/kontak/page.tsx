import type { Metadata } from "next";
import { CopyEmail } from "@/components/contact/copy-email";
import { PageTitle } from "@/components/layout/page-title";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Renno Nur Oktaviano lewat email, GitHub, atau LinkedIn.",
};

export default function KontakPage() {
  return (
    <>
      <PageTitle>Ayo ngobrol.</PageTitle>
      <section className="px-4 pb-16 sm:px-8 lg:px-12">
        <Reveal>
          <p className="max-w-[44ch] text-lg leading-relaxed text-dim md:text-xl">
            Ceritakan aplikasi yang ingin Anda buat dan siapa yang akan
            memakainya. Email adalah jalur tercepat.
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-10 block break-all text-[clamp(1.3rem,5vw,4.25rem)] font-bold leading-tight tracking-tight transition-colors hover:text-signal"
          >
            {siteConfig.email}
          </a>
          <div className="mt-8">
            <CopyEmail />
          </div>
        </Reveal>
      </section>
      <ul>
        {siteConfig.socials.map((social, index) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="social-row"
              data-line={index}
            >
              <span className="display text-[clamp(2.5rem,9vw,8rem)]">
                {social.label}
              </span>
              <span aria-hidden="true" className="text-[clamp(2rem,6vw,5rem)]">
                ↗
              </span>
              <span className="sr-only">(membuka tab baru)</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
