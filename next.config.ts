import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 for the avatar, 30 for the blurred background.
    qualities: [30, 75],
  },
  async redirects() {
    return [
      // Until the new design portfolio exists, send its subdomain to the
      // current one. Temporary (307), so browsers don't cache it for good.
      {
        source: "/:path*",
        has: [{ type: "host", value: "design.scmhall.blog" }],
        destination: "https://hamsall.blog",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
