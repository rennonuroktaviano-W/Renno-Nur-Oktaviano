export type Platform = "Web" | "Mobile";

export type ModuleArtName =
  | "order" | "cashier" | "dashboard" | "staff"
  | "explore" | "compare" | "price" | "facilities"
  | "residents" | "map" | "truck" | "schedule"
  | "checkout" | "products" | "history" | "store"
  | "transactions" | "balances" | "reports" | "targets"
  | "attendance" | "payroll" | "leave" | "tickets";

export type ProjectModule = {
  name: string;
  /** Nama ilustrasi di `module-art.tsx`. */
  art: ModuleArtName;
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
