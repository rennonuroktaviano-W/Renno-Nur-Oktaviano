import type { Metadata, Viewport } from "next";
import { Bowlby_One, Figtree } from "next/font/google";
import { Sprite } from "@/components/city/sprite";
import { FeatherBurst } from "@/components/motion/feather-burst";
import { MotionProvider } from "@/components/motion/motion-provider";
import { siteConfig } from "@/lib/config";
import "./globals.css";

const bowlby = Bowlby_One({
  variable: "--font-bowlby",
  weight: "400",
  subsets: ["latin"],
});
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    locale: "en_US",
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: { card: "summary_large_image" },
  // Bukti kepemilikan untuk Google Search Console. Jangan dihapus.
  verification: { google: "wsd1NCrxaFOzLZvf0aqRuz8hz9eCIIadJxv3dCnXZxk" },
};

export const viewport: Viewport = { themeColor: "#f59bdb" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bowlby.variable} ${figtree.variable} antialiased`}
    >
      <body>
        <a href="#work" className="skip-link">
          Skip to the work
        </a>
        <MotionProvider>
          <Sprite />
          {children}
          <FeatherBurst />
        </MotionProvider>
      </body>
    </html>
  );
}
