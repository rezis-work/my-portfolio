import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rezi Karanadze — Senior Full-Stack Engineer",
    short_name: "Rezi.dev",
    description:
      "7+ years Full-Stack & Forward Deployed Software Engineer — TypeScript, Rust, and modern web frameworks.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#05050A",
    theme_color: "#05050A",
    categories: ["developer", "portfolio", "technology"],
    icons: [
      {
        src: "/pwa-icon/192",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa-icon/512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/rezi-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
    shortcuts: [
      {
        name: "Enterprise Brands",
        short_name: "Brands",
        url: "/#enterprise",
      },
      {
        name: "Personal Projects",
        short_name: "Projects",
        url: "/#projects",
      },
      {
        name: "Global Impact Map",
        short_name: "Map",
        url: "/#map",
      },
      {
        name: "Contact Rezi",
        short_name: "Contact",
        url: "/#contact",
      },
    ],
  };
}
