import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://rezis-portfolio-rezis-work.vercel.app/sitemap.xml",
  };
}
