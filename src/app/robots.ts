import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl();
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(base ? { sitemap: `${base.origin}/sitemap.xml`, host: base.origin } : {}),
  };
}
