import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/lib/site";

// Crawling stays allowed on non-indexed deployments so that crawlers can see
// the noindex header.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: indexable ? `${siteUrl}/sitemap.xml` : undefined,
  };
}
