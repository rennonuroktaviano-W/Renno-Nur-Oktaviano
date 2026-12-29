export type Platform = "Web" | "Mobile";

export type ProjectModule = {
  name: string;
  text: string;
};

export type Project = {
  slug: string;
  name: string;
  /** Warna latar panel, sama dengan warna adegannya. */
  color: string;
  summary: string;
  platforms: Platform[];
  modules: ProjectModule[];
  stack: string[];
  repo: string;
  live?: string;
};
