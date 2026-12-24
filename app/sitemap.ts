import type { MetadataRoute } from "next";
import { projects } from "./lib/projects";
import { SITE_URL } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/work", "/about", ...projects.map(({ slug }) => `/work/${slug}`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
