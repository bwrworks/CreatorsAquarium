import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Creators Aquarium | Custom Aquariums & Maintenance Bengaluru",
    short_name: "Creators Aquarium",
    description:
      "Custom aquarium design, turnkey setup (1 ft – 6 ft), scheduled cleaning, AMC plans, and water testing across Bengaluru.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#0A0A0A",
    icons: [
      {
        src: "/brand/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
