import type { MetadataRoute } from "next";
import { projects } from "./lib/projects";
import { SITE_URL } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectPaths = projects.map(({ slug }) => `/work/${slug}`);
  const paths = ["", "/work", "/about", ...projectPaths];

  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
