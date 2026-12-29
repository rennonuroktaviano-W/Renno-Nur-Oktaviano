import type { Project } from "@/types/project";

const github = "https://github.com/rennonuroktaviano-W";

export const projects: Project[] = [
  {
    slug: "swasana-pos",
    name: "Swasana POS",
    color: "var(--color-coral)",
    summary:
      "Table ordering, payments, and staff operations for a coffee shop, managed in one system.",
    platforms: ["Web", "Mobile"],
    modules: [
      { name: "Table ordering", art: "order", text: "Guests place their order directly from the table." },
      { name: "Cashier", art: "cashier", text: "Cashiers receive and process every order in one place." },
      { name: "Admin", art: "dashboard", text: "Management oversees daily operations across the shop." },
      { name: "Staff app", art: "staff", text: "Employees have a dedicated mobile app." },
    ],
    stack: ["Next.js", "TypeScript", "Flutter", "Supabase"],
    repo: `${github}/Swasana-POS`,
  },
  {
    slug: "villora",
    name: "Villora",
    color: "var(--color-teal)",
    summary: "A clear way to explore and compare villas across Indonesia.",
    platforms: ["Web", "Mobile"],
    modules: [
      { name: "Explore", art: "explore", text: "Browse available villas and their models." },
      { name: "Compare", art: "compare", text: "Review villas side by side before making a decision." },
      { name: "Price and size", art: "price", text: "See the price and guest capacity at a glance." },
      { name: "Facilities", art: "facilities", text: "Review the amenities each villa offers." },
    ],
    stack: ["Next.js", "TypeScript", "Flutter"],
    repo: `${github}/Villora-Website-Villa-Indonesia`,
  },
  {
    slug: "recytrack",
    name: "RecyTrack",
    color: "var(--color-pistachio)",
    summary:
      "Household waste collection, coordinated between residents, field officers, and administrators.",
    platforms: ["Web", "Mobile"],
    modules: [
      { name: "Residents", art: "residents", text: "Residents register their address for collection." },
      { name: "Pickup points", art: "map", text: "Every collection point is shown on a map." },
      { name: "Officers", art: "truck", text: "Field officers know exactly where to collect." },
      { name: "Admin", art: "schedule", text: "Administrators manage schedules and fees." },
    ],
    stack: ["Flutter", "Next.js", "TypeScript", "Supabase"],
    repo: `${github}/RecyTrack-Waste-Management-System`,
  },
  {
    slug: "toko-madura",
    name: "Toko Madura",
    color: "var(--color-orchid)",
    summary:
      "A modern checkout and stock system for a neighborhood grocery store, now live.",
    platforms: ["Web"],
    modules: [
      { name: "Checkout", art: "checkout", text: "Accept QRIS or cash and print a receipt." },
      { name: "Products", art: "products", text: "Stock levels update automatically with every sale." },
      { name: "History", art: "history", text: "Review past transactions by date." },
      { name: "Settings", art: "store", text: "Keep store and payment details up to date." },
    ],
    stack: ["Next.js", "Prisma", "MariaDB"],
    repo: `${github}/Toko-Madura`,
    live: "https://toko-madura.vercel.app",
  },
  {
    slug: "silka",
    name: "SILKA Finance",
    color: "var(--color-periwinkle)",
    summary: "Income, expenses, and account balances for an internal finance team, organized in one place.",
    platforms: ["Web"],
    modules: [
      { name: "Transactions", art: "transactions", text: "Record income and expenses accurately." },
      { name: "Balances", art: "balances", text: "See the current balance of every account." },
      { name: "Reports", art: "reports", text: "Prepare financial reports that are ready to print." },
      { name: "Targets", art: "targets", text: "Set annual targets and monitor progress." },
    ],
    stack: ["Laravel", "PHP", "MariaDB"],
    repo: `${github}/SILKA-Project`,
  },
];

/** Teknologi unik dari semua proyek, jadi setiap keahlian pasti punya bukti. */
export const skills = [...new Set(projects.flatMap((project) => project.stack))];
