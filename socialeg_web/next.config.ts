import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/docs-assets-proxy/:path*",
        destination: "https://docs-assets.developer.apple.com/:path*",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/tutorials/data/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
