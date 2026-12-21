import type { MetadataRoute } from "next";
import { services, projects } from "./data";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    "/work",
    "/studio",
    "/contact",
    "/privacy",
    "/terms",
    ...services.map((s) => "/services/" + s.slug),
    ...projects.map((p) => "/work/" + p.slug),
  ];
  return paths.map((path) => ({
    url: "https://visionthoughts.com" + path,
    changeFrequency: path === "/" ? "monthly" : "yearly",
    priority:
      path === "/" ? 1 : path === "/services" || path === "/work" ? 0.8 : 0.65,
  }));
}
