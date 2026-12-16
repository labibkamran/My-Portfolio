/*
  Next config: www.labibkamran.com permanently redirects (308) to the apex
  domain so Google indexes one version of every page.
*/
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.labibkamran.com" }],
        destination: "https://labibkamran.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
