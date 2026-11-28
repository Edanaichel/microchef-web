import type { NextConfig } from "next";
import { indexable } from "./lib/site";

const nextConfig: NextConfig = {
  async headers() {
    if (indexable) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    // Pages from the earlier showcase site.
    return [
      { source: "/cinema", destination: "/", permanent: false },
      { source: "/three", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
