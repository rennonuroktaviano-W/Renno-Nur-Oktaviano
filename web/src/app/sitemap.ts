import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { joinUrl } from "@/utils/join-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: joinUrl(siteConfig.url, "") }];
}
