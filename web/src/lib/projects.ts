import type { Project } from "@/types/project";

const github = "https://github.com/rennonuroktaviano-W";

export const projects: Project[] = [
  {
    slug: "swasana-pos",
    name: "Swasana POS",
    color: "var(--color-coral)",
    summary:
      "Guests order from their table, and the whole coffee shop stays in step.",
    platforms: ["Web", "Mobile"],
    modules: [
      { name: "Table ordering", text: "Guests send their order straight from the table." },
      { name: "Cashier", text: "The cashier picks up and processes each order." },
      { name: "Admin", text: "Admins keep an eye on the whole shop." },
      { name: "Staff app", text: "Employees get a mobile app of their own." },
    ],
    stack: ["Next.js", "TypeScript", "Flutter", "Supabase"],
    repo: `${github}/Swasana-POS`,
  },
  {
    slug: "villora",
    name: "Villora",
    color: "var(--color-teal)",
    summary: "Explore villas across Indonesia and compare your favorites before you pack.",
    platforms: ["Web", "Mobile"],
    modules: [
      { name: "Explore", text: "Browse villas and their models." },
      { name: "Compare", text: "Put villas next to each other before deciding." },
      { name: "Price and size", text: "Check the cost and how many people fit." },
      { name: "Facilities", text: "See what each villa comes with." },
    ],
    stack: ["Next.js", "TypeScript", "Flutter"],
    repo: `${github}/Villora-Website-Villa-Indonesia`,
  },
  {
    slug: "recytrack",
    name: "RecyTrack",
    color: "var(--color-pistachio)",
    summary:
      "Residents, field officers, and admins share one plan for household waste pickup.",
    platforms: ["Web", "Mobile"],
    modules: [
      { name: "Residents", text: "Residents register their home for pickup." },
      { name: "Pickup points", text: "Every stop appears on a map." },
      { name: "Officers", text: "Officers see where to collect." },
      { name: "Admin", text: "Admins set schedules and fees." },
    ],
    stack: ["Flutter", "Next.js", "TypeScript", "Supabase"],
    repo: `${github}/RecyTrack-Waste-Management-System`,
  },
  {
    slug: "toko-madura",
    name: "Toko Madura",
    color: "var(--color-orchid)",
    summary:
      "A neighborhood grocery store with a modern checkout, already online.",
    platforms: ["Web"],
    modules: [
      { name: "Checkout", text: "Take QRIS or cash, then print the receipt." },
      { name: "Products", text: "Stock goes down by itself with every sale." },
      { name: "History", text: "Look back at past transactions." },
      { name: "Settings", text: "Manage the details of the store." },
    ],
    stack: ["Next.js", "Prisma", "MariaDB"],
    repo: `${github}/Toko-Madura`,
    live: "https://toko-madura.vercel.app",
  },
  {
    slug: "silka",
    name: "SILKA Finance",
    color: "var(--color-periwinkle)",
    summary: "A company's money, coming in and going out, organized in one place.",
    platforms: ["Web"],
    modules: [
      { name: "Transactions", text: "Record money coming in and going out." },
      { name: "Balances", text: "See what each account holds." },
      { name: "Reports", text: "See the full story of the month, ready to print." },
      { name: "Targets", text: "Set yearly targets and follow them." },
    ],
    stack: ["Laravel", "PHP", "MariaDB"],
    repo: `${github}/SILKA-Project`,
  },
];

/** Teknologi unik dari semua proyek, jadi setiap keahlian pasti punya bukti. */
export const skills = [...new Set(projects.flatMap((project) => project.stack))];
