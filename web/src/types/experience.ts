import type { ProjectModule } from "@/types/project";

export type Role = {
  title: string;
  period: string;
  summary: string;
};

export type InternshipWork = {
  name: string;
  text: string;
  /** Tautan ke panel proyek jika proyeknya juga tampil di halaman. */
  href?: string;
};

export type Experience = {
  company: string;
  internship: Role & { work: InternshipWork[] };
  contract: Role & { product: string; stack: string[]; modules: ProjectModule[] };
};
