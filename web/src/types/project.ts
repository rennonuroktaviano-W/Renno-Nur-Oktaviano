export type Platform = "Web" | "Mobile";

export type Project = {
  slug: string;
  name: string;
  /** Huruf pada bulatan jalur, seperti rambu kereta. */
  letter: string;
  color: string;
  /** Warna teks yang terbaca di atas `color`. */
  ink: string;
  summary: string;
  platforms: Platform[];
  /** Bagian sistem, ditampilkan sebagai stasiun. */
  stops: string[];
  stack: string[];
  repo: string;
  live?: string;
};
