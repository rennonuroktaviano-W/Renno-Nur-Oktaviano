import { siteConfig } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="relative z-10 flex flex-wrap items-center justify-between gap-4 bg-ink px-4 py-8 text-dim sm:px-8 lg:px-12">
      <p>{siteConfig.name}</p>
      <ul className="flex gap-6">
        {siteConfig.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center transition-colors hover:text-signal"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
