import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Halaman lama kini menjadi bagian dari satu halaman.
  redirects: () => [
    { source: "/profil", destination: "/#hiring", permanent: false },
    { source: "/proyek", destination: "/#work", permanent: false },
    { source: "/kontak", destination: "/#contact", permanent: false },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
