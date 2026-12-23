import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  compress: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "brainrotnest.com" }],
        destination: "https://www.brainrotnest.com/:path*",
        permanent: true,
      },
      {
        source: "/characters/la-vaca-saturno-satalite",
        destination: "/characters/la-vaca-saturno-saturnita",
        permanent: true,
      },
      {
        source: "/pt-br/characters/la-vaca-saturno-satalite",
        destination: "/pt-br/characters/la-vaca-saturno-saturnita",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
