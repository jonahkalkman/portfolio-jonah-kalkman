import type { Metadata } from "next";
import { SOCIALS } from "./contact";

export const SITE_URL = "https://jonahkalkman.nl";
export const SITE_NAME = "Jonah Kalkman";

/**
 * Link preview for LinkedIn, WhatsApp and the like. Next fills in the title and
 * description of the page. `image` is a 1200x630 JPEG in public/images/share.
 */
export const openGraph = (image: string, alt: string): Metadata["openGraph"] => ({
  type: "website",
  locale: "nl_NL",
  siteName: SITE_NAME,
  // Relative, so it becomes the address of the page itself.
  url: "./",
  images: [
    { url: `/images/share/${image}.jpg`, width: 1200, height: 630, alt },
  ],
});

/** Identifies Jonah across the structured data of all pages. */
export const PERSON_ID = `${SITE_URL}/#person`;

export const personJsonLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/images/portrait.webp`,
  jobTitle: "Freelance creative developer",
  worksFor: {
    "@type": "Organization",
    name: "TodayTomorrow",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rotterdam",
    addressCountry: "NL",
  },
  knowsAbout: [
    "Webdevelopment",
    "Mobiele apps",
    "Webdesign",
    "React",
    "Next.js",
    "TypeScript",
    "React Native",
    "Flutter",
  ],
  sameAs: SOCIALS.map(({ href }) => href),
};
