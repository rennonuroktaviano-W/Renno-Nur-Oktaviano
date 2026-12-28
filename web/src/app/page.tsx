import { siteConfig } from "@/lib/config";

export default function HomePage() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
        {siteConfig.name}
      </h1>
      <p className="mt-4 max-w-prose text-base opacity-80 sm:text-lg">
        Halaman awal siap dikembangkan.
      </p>
    </section>
  );
}
