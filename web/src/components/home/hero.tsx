import { RoleBoard } from "@/components/home/role-board";
import { Tracks } from "@/components/home/tracks";
import { KineticName } from "@/components/motion/kinetic-name";
import { ArrowLink } from "@/components/ui/arrow-link";

export function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-6 overflow-hidden pb-8 pt-6">
      <div className="px-4 sm:px-8 lg:px-12">
        <KineticName />
      </div>
      <Tracks />
      <div className="rise grid items-end gap-6 px-4 sm:px-8 md:grid-cols-[auto_1fr_auto] md:gap-12 lg:px-12">
        <RoleBoard />
        <p className="max-w-[44ch] leading-relaxed text-dim">
          Saya membangun aplikasi web dan mobile, dari kasir warkop sampai
          layanan angkut sampah.
        </p>
        <ArrowLink href="/proyek" className="button">
          Lihat proyek
        </ArrowLink>
      </div>
    </section>
  );
}
