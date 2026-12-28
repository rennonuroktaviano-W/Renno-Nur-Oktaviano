import { siteConfig } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground/10">
      <p className="mx-auto w-full max-w-5xl px-4 py-6 text-sm opacity-70 sm:px-6">
        {siteConfig.name}
      </p>
    </footer>
  );
}
