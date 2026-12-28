import { PageTitle } from "@/components/layout/page-title";
import { ArrowLink } from "@/components/ui/arrow-link";

export default function NotFound() {
  return (
    <>
      <PageTitle>Salah jalur.</PageTitle>
      <div className="px-4 pb-24 sm:px-8 lg:px-12">
        <p className="mb-8 text-lg text-dim">Halaman ini tidak ditemukan.</p>
        <ArrowLink href="/" className="button">
          Kembali ke beranda
        </ArrowLink>
      </div>
    </>
  );
}
