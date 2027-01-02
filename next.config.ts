import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 for the avatar, 30 for the blurred background.
    qualities: [30, 75],
  },
};

export default nextConfig;
