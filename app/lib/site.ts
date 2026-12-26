import type { Metadata } from "next";
import { SOCIALS } from "./contact";
import type { Project } from "./projects";
import {
  defaultLocale,
  localePath,
  locales,
  type Locale,
} from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

export const SITE_URL = "https://jonahkalkman.nl";

/** Full address of a page in a language. */
export const pageUrl = (locale: Locale, path: string) =>
  `${SITE_URL}${localePath(locale, path)}`.replace(/\/$/, "");

/** The address of a page in every language, for search engines. */
export const languageUrls = (path: string) =>
  Object.fromEntries(locales.map((locale) => [locale, pageUrl(locale, path)]));

const openGraphLocales: Record<Locale, string> = { nl: "nl_NL", en: "en_US" };

/**
 * Title, description, address and link preview (LinkedIn, WhatsApp) of a page.
 * `shareImage` is a 1200x630 JPEG in public/images/share, with the English
 * version in the `en` folder there.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  shareImage = "home",
  shareImageAlt = getDictionary(locale).site.shareImageAlt,
}: {
  locale: Locale;
  path: string;
  /** Leave out for the default title of the site. */
  title?: string;
  description: string;
  shareImage?: string;
  shareImageAlt?: string;
}): Metadata {
  const url = pageUrl(locale, path);

  return {
    ...(title && { title }),
    description,
    alternates: {
      canonical: url,
      languages: {
        ...languageUrls(path),
        "x-default": pageUrl(defaultLocale, path),
      },
    },
    // Next.js fills in the title and description.
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      siteName: getDictionary(locale).site.name,
      url,
      images: [
        {
          url: `/images/share${localePath(locale, `/${shareImage}.jpg`)}`,
          width: 1200,
          height: 630,
          alt: shareImageAlt,
        },
      ],
    },
  };
}

/** Identifies Jonah across the structured data of all pages. */
export const PERSON_ID = `${SITE_URL}/#person`;

export function personJsonLd(locale: Locale) {
  const { site } = getDictionary(locale);

  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    url: SITE_URL,
    image: `${SITE_URL}/images/portrait.webp`,
    jobTitle: site.jobTitle,
    worksFor: {
      "@type": "Organization",
      name: "TodayTomorrow",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rotterdam",
      addressCountry: "NL",
    },
    knowsAbout: site.knowsAbout,
    sameAs: SOCIALS.map(({ href }) => href),
  };
}

/** Describes a project and where its page sits in the site. */
export function projectJsonLd(project: Project, locale: Locale) {
  const { menu, project: t } = getDictionary(locale);
  const url = pageUrl(locale, `/work/${project.slug}`);
  const breadcrumbs = [
    { name: t.home, item: pageUrl(locale, "/") },
    { name: menu.links.work, item: pageUrl(locale, "/work") },
    { name: project.title, item: url },
  ];

  return [
    {
      "@type": "CreativeWork",
      "@id": `${url}#project`,
      url,
      name: project.title,
      description: project.about,
      image: `${SITE_URL}${project.image.src}`,
      inLanguage: locale,
      creator: { "@id": PERSON_ID },
      ...(project.website && { sameAs: project.website }),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        ...crumb,
      })),
    },
  ];
}
