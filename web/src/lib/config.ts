/** Vercel mengisi alamat produksi sendiri, jadi NEXT_PUBLIC_SITE_URL hanya perlu untuk alamat khusus. */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: "Renno Nur Oktaviano",
  role: "Software Engineer, Web & Mobile",
  description:
    "Renno Nur Oktaviano is a software engineer who builds dependable web and mobile products for businesses.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "",
  email: "rennonuroktaviano@gmail.com",
  /** PDF di `public/`. Sumbernya ada di `docs/cv/`. Kosong berarti belum tersedia. */
  cv: "/cv-renno-nur-oktaviano.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/rennonuroktaviano-W" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/renno-nur-oktaviano-869675380",
    },
    { label: "X", href: "https://x.com/rennuroktavW" },
  ],
};
