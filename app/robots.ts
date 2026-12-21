import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
    host: "https://visionthoughts.com",
    sitemap: "https://visionthoughts.com/sitemap.xml",
  };
}
