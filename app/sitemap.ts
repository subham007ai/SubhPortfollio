import type { MetadataRoute } from "next";
import { routes, siteOrigin } from "@/lib/routes";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map(route => route.href),
    ...projects.map(project => `/work/${project.id}`)
  ].map(path => ({ url: siteOrigin + path }));
}
