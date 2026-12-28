import type { Project } from "@/types/project";

const github = "https://github.com/rennonuroktaviano-W";

export const projects: Project[] = [
  {
    slug: "swasana-pos",
    name: "Swasana POS",
    letter: "S",
    color: "#0062cf",
    ink: "#ffffff",
    summary:
      "Sistem lengkap untuk Warkop Swasana. Pelanggan memesan dari meja, kasir memproses, admin memantau, dan karyawan memakai aplikasinya sendiri.",
    platforms: ["Web", "Mobile"],
    stops: ["Pesan dari meja", "Kasir", "Admin", "Aplikasi karyawan"],
    stack: ["Next.js", "TypeScript", "Flutter", "Supabase"],
    repo: `${github}/Swasana-POS`,
  },
  {
    slug: "villora",
    name: "Villora",
    letter: "V",
    color: "#ff6319",
    ink: "#0b0b0b",
    summary:
      "Tempat melihat dan membandingkan villa di Indonesia, dari model, harga, dan kapasitas sampai fasilitasnya.",
    platforms: ["Web", "Mobile"],
    stops: ["Jelajah villa", "Bandingkan", "Harga", "Fasilitas"],
    stack: ["Next.js", "TypeScript", "Flutter"],
    repo: `${github}/Villora-Website-Villa-Indonesia`,
  },
  {
    slug: "recytrack",
    name: "RecyTrack",
    letter: "R",
    color: "#fccc0a",
    ink: "#0b0b0b",
    summary:
      "Layanan angkut sampah rumah tangga. Warga mendaftarkan rumah, petugas melihat titik angkut di peta, admin mengatur jadwal dan iuran.",
    platforms: ["Web", "Mobile"],
    stops: ["Warga", "Titik angkut", "Petugas", "Admin"],
    stack: ["Flutter", "Next.js", "TypeScript", "Supabase"],
    repo: `${github}/RecyTrack-Waste-Management-System`,
  },
  {
    slug: "toko-madura",
    name: "Toko Madura",
    letter: "T",
    color: "#00843d",
    ink: "#ffffff",
    summary:
      "Aplikasi kasir untuk toko kelontong, dengan pembayaran QRIS atau tunai, stok yang terpotong otomatis, dan struk siap cetak.",
    platforms: ["Web"],
    stops: ["Kasir", "Produk", "Riwayat", "Pengaturan toko"],
    stack: ["Next.js", "Prisma", "MariaDB"],
    repo: `${github}/Toko-Madura`,
    live: "https://toko-madura.vercel.app",
  },
  {
    slug: "silka",
    name: "SILKA Finance",
    letter: "F",
    color: "#c81e2b",
    ink: "#ffffff",
    summary:
      "Sistem keuangan internal untuk mengelola transaksi, saldo akun, laporan, dan target tahunan dalam satu back office.",
    platforms: ["Web"],
    stops: ["Transaksi", "Saldo akun", "Laporan", "Target tahunan"],
    stack: ["Laravel", "PHP", "MariaDB"],
    repo: `${github}/SILKA-Project`,
  },
];

export const featuredProjects = projects.slice(0, 3);
