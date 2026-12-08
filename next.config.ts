import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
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
        destination: "/#reviews",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
