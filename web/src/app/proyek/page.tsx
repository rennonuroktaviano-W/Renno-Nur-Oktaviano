import type { Metadata } from "next";
import { PageTitle } from "@/components/layout/page-title";
import { ProjectList } from "@/components/projects/project-list";

export const metadata: Metadata = {
  title: "Proyek",
  description:
    "Swasana POS, Villora, RecyTrack, Toko Madura, dan SILKA Finance.",
};

export default function ProyekPage() {
  return (
    <>
      <PageTitle>Semua jalur</PageTitle>
      <h2 className="sr-only">Daftar proyek</h2>
      <ProjectList />
    </>
  );
}
