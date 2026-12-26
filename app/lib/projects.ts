import type { Locale } from "../i18n/config";
import { getDictionary, type Dictionary } from "../i18n/dictionaries";

type Picture = {
  src: string;
  width: number;
  height: number;
  /** Keeps the key part in view when the image is cropped to landscape. */
  position?: string;
};

/** The texts of a project are in the language files, under the same slug. */
type ProjectData = {
  slug: keyof Dictionary["projects"];
  /** Who made the design, when that wasn't me. */
  designer?: string;
  /** Main technologies. Leave out when unknown. */
  stack?: string[];
  /** Leave out while the client's site is offline. */
  website?: string;
  image: Picture;
  /** Shown uncropped below the text on the detail page. */
  detailImage?: Picture;
  highlighted: boolean;
};

type ProjectTexts = {
  title: string;
  /** What I did in the project. */
  role: string;
  description: string;
  about: string;
  imageAlt: string;
  detailImageAlt?: string;
};

export type Project = ProjectData & ProjectTexts;

const projects: ProjectData[] = [
  {
    slug: "cafe-de-wilde-mossel",
    designer: "Vormlust",
    stack: ["Next.js", "Payload CMS", "Tailwind CSS"],
    website: "https://www.cafedewildemossel.nl/",
    image: {
      src: "/images/cafe-de-wilde-mossel.webp",
      width: 1080,
      height: 1350,
    },
    highlighted: true,
  },
  {
    slug: "nom-nom-nom",
    image: {
      src: "/images/nom-nom-nom.png",
      width: 1086,
      height: 1448,
      position: "50% 34%",
    },
    detailImage: {
      src: "/images/nom-nom-nom.webp",
      width: 2160,
      height: 2160,
    },
    highlighted: true,
  },
  {
    slug: "marseille-catering",
    image: {
      src: "/images/marseille-catering-mockup.png",
      width: 2160,
      height: 2700,
    },
    detailImage: {
      src: "/images/marseille-catering.jpg",
      width: 1080,
      height: 1080,
    },
    highlighted: true,
  },
  {
    slug: "bar-alaska",
    stack: ["HTML", "Tailwind CSS", "JavaScript"],
    website: "https://www.baralaska.nl/",
    image: {
      src: "/images/baralaska.png",
      width: 1080,
      height: 1350,
      position: "50% 38%",
    },
    detailImage: {
      src: "/images/baralaska.jpg",
      width: 2160,
      height: 2160,
    },
    highlighted: true,
  },
  {
    slug: "eurobrouwers",
    stack: ["HTML", "Tailwind CSS", "GSAP"],
    website: "https://www.eurobrouwers.nl/",
    image: {
      src: "/images/eurobrouwers.jpg",
      width: 1080,
      height: 1080,
    },
    highlighted: false,
  },
  {
    slug: "green-label-logistics",
    stack: ["WordPress"],
    image: {
      src: "/images/green-label-logistics.jpg",
      width: 1080,
      height: 1080,
    },
    highlighted: false,
  },
];

export const projectSlugs = projects.map(({ slug }) => slug);

/** All projects with their texts, in the order of the site. */
export function getProjects(locale: Locale): Project[] {
  const texts: Record<ProjectData["slug"], ProjectTexts> =
    getDictionary(locale).projects;

  return projects.map((project) => ({ ...project, ...texts[project.slug] }));
}
