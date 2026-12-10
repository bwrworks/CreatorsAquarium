import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  async redirects() {
    return [
      {
        source: "/services",
        destination: "/maintenance",
        permanent: true,
      },
      {
        source: "/services/setup",
        destination: "/setup",
        permanent: true,
      },
      {
        source: "/services/maintenance",
        destination: "/maintenance",
        permanent: true,
      },
      {
        source: "/services/planted-aquarium",
        destination: "/maintenance",
        permanent: true,
      },
      {
        source: "/services/marine-aquarium",
        destination: "/maintenance",
        permanent: true,
      },
      {
        source: "/services/relocation",
        destination: "/maintenance#relocation",
        permanent: true,
      },
      {
        source: "/maintenance-plans",
        destination: "/maintenance#plans",
        permanent: true,
      },
      {
        source: "/how-it-works",
        destination: "/maintenance#process",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/",
        permanent: true,
      },
      {
        source: "/faq",
        destination: "/#faq",
        permanent: true,
      },
      {
        source: "/reviews",
        destination: "/#builds",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
