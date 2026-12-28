import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { joinUrl } from "@/utils/join-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: joinUrl(siteConfig.url, "sitemap.xml"),
  };
}
