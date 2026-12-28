import type { Metadata } from "next";
import { PageTitle } from "@/components/layout/page-title";
import { Reveal, RevealWords } from "@/components/motion/reveal";
import { RollIn } from "@/components/motion/roll-in";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Bullet } from "@/components/ui/bullet";

export const metadata: Metadata = {
  title: "Profil",
  description:
    "Renno Nur Oktaviano, software engineer untuk aplikasi web, mobile, dan backend.",
};

const lines = [
  {
    letter: "W",
    color: "#0062cf",
    ink: "#ffffff",
    title: "Web",
    text: "Situs, dashboard admin, dan sistem kasir dengan Next.js, TypeScript, dan Laravel.",
  },
  {
    letter: "M",
    color: "#ff6319",
    ink: "#0b0b0b",
    title: "Mobile",
    text: "Aplikasi untuk pelanggan, petugas, dan karyawan dengan Flutter.",
  },
  {
    letter: "B",
    color: "#fccc0a",
    ink: "#0b0b0b",
    title: "Backend",
    text: "API, hak akses, dan database dengan Supabase, MariaDB, dan Prisma.",
  },
];

export default function ProfilPage() {
  return (
    <>
      <PageTitle>Halo, saya Renno.</PageTitle>

      <section className="grid gap-10 px-4 pb-24 sm:px-8 md:pb-36 lg:grid-cols-2 lg:px-12">
        <p className="text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-tight">
          <RevealWords text="Software engineer yang suka membawa ide dari obrolan pertama sampai menjadi aplikasi yang jalan." />
        </p>
        <Reveal className="space-y-5 text-lg leading-relaxed text-dim">
          <p>
            Saya mengerjakan web dan mobile sekaligus, jadi pelanggan, kasir,
            petugas, dan admin bisa memakai satu sistem yang sama. Yang saya
            jaga: kode yang bersih, tampilan yang rapi, dan backend yang kokoh.
          </p>
          <p>
            Saya juga vibecoder. AI membantu saya bergerak lebih cepat,
            sementara arah dan keputusannya tetap saya pegang.
          </p>
          <p>
            Di luar kode, saya biasanya bermain game kompetitif atau berkeliling
            di dunia open world.
          </p>
        </Reveal>
      </section>

      <section className="bg-paper px-4 py-20 text-ink sm:px-8 md:py-32 lg:px-12">
        <h2 className="display text-[clamp(2.75rem,8vw,7rem)]">
          <RevealWords text="Tiga jalur utama" />
        </h2>
        <ul className="mt-14">
          {lines.map((line) => (
            <li key={line.title} className="border-t-2 border-ink">
              <div className="line-row">
                <RollIn>
                  <Bullet
                    {...line}
                    className="size-16 text-4xl md:size-24 md:text-6xl"
                  />
                </RollIn>
                <h3 className="display text-[clamp(2.25rem,6vw,5rem)]">
                  {line.title}
                </h3>
                <p className="max-w-[44ch] text-lg leading-relaxed">
                  {line.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-wrap gap-6 px-4 py-20 sm:px-8 md:py-28 lg:px-12">
        <ArrowLink href="/proyek" className="button">
          Lihat proyek
        </ArrowLink>
        <ArrowLink href="/kontak" className="min-h-12 font-semibold">
          Hubungi saya
        </ArrowLink>
      </section>
    </>
  );
}
