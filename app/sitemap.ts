import type { MetadataRoute } from "next";
import { locales } from "./i18n/config";
import { projectSlugs } from "./lib/projects";
import { languageUrls, pageUrl } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectPaths = projectSlugs.map((slug) => `/work/${slug}`);
  const paths = ["/", "/work", "/about", ...projectPaths];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: pageUrl(locale, path),
      alternates: { languages: languageUrls(path) },
    })),
  );
}
