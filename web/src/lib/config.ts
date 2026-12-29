export const siteConfig = {
  name: "Renno Nur Oktaviano",
  role: "Software Engineer, Web & Mobile",
  description:
    "Renno Nur Oktaviano is a software engineer who builds web and mobile apps with Next.js, Flutter, and Laravel.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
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
