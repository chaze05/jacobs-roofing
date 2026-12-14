import type { MetadataRoute } from "next";
import { business } from "@/data/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${business.name} — Roofing Supplier in Orani, Bataan`,
    short_name: "Jacob's Roofing",
    description: business.description,
    start_url: "/",
    display: "standalone",
    background_color: "#15191F",
    theme_color: "#15191F",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
