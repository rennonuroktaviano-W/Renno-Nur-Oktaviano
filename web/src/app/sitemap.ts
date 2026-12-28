import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { joinUrl } from "@/utils/join-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "profil", "proyek", "kontak"].map((path) => ({
    url: joinUrl(siteConfig.url, path),
  }));
}
