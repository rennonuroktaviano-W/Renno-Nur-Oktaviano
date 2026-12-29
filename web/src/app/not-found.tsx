import type { Metadata } from "next";
import Link from "next/link";
import { Bird } from "@/components/city/bird";
import { Letters } from "@/components/motion/letters";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="gutter flex min-h-svh flex-wrap items-end gap-x-[4vw] overflow-x-clip bg-periwinkle pt-16">
      <div className="grid min-w-0 flex-[1.4_1_340px] justify-items-start gap-6 pb-20">
        <h1 className="display text-[clamp(3.25rem,9vw,8.75rem)]">
          <Letters text="Page not found." when="load" />
        </h1>
        <p className="text-xl font-semibold">This page may have moved, or the link is out of date.</p>
        <Link href="/" className="btn">
          Return home
        </Link>
      </div>
      <Bird className="w-full max-w-[430px] min-w-0 flex-[1_1_280px] -scale-x-100" />
    </main>
  );
}
