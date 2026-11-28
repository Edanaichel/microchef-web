import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return ["/", "/support", "/privacy"].map((path) => ({ url: `${siteUrl}${path}` }));
}
