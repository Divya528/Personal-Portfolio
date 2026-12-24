import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** One page today. Add an entry here when articles or case studies get their own pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  if (!base) return [];
  return [{ url: `${base.origin}/`, changeFrequency: "monthly", priority: 1 }];
}
