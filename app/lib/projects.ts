export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Keeps the key part in view when the image is cropped to landscape. */
  position?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** What I did in the project. */
  role: string;
  /** Who made the design, when that wasn't me. */
  designer?: string;
  /** Main technologies. Leave out when unknown. */
  stack?: string[];
  description: string;
  about: string;
  /** Leave out while the client's site is offline. */
  website?: string;
  image: ProjectImage;
  /** Shown uncropped below the text on the detail page. */
  detailImage?: ProjectImage;
  highlighted: boolean;
};

export const projects: Project[] = [
  {
    slug: "cafe-de-wilde-mossel",
    title: "Café De Wilde Mossel",
    role: "Development",
    designer: "Vormlust",
    stack: ["Next.js", "Payload CMS", "Tailwind CSS"],
    description:
      "Een website en content management systeem voor een bistrobar in Rotterdam.",
    about:
      "De website laat de sfeer van de bistrobar zien met een collage van foto's. Via het content management systeem past het team de inhoud zelf aan.",
    website: "https://www.cafedewildemossel.nl/",
    image: {
      src: "/images/cafe-de-wilde-mossel.webp",
      alt: "Website van Café De Wilde Mossel",
      width: 1080,
      height: 1350,
    },
    highlighted: true,
  },
  {
    slug: "nom-nom-nom",
    title: "Nom Nom Nom",
    role: "Development",
    description:
      "Een opvallende gebruikersinterface voor NomNomNom's vending machines.",
    about:
      "Op het touchscreen van de automaat kies je een maaltijd, bekijk je je bestelling en reken je af. Grote foto's en felle kleuren wijzen de weg.",
    image: {
      src: "/images/nom-nom-nom.png",
      alt: "Automaat van Nom Nom Nom met een menu op het touchscreen",
      width: 1086,
      height: 1448,
      position: "50% 34%",
    },
    detailImage: {
      src: "/images/nom-nom-nom.webp",
      alt: "Startscherm en besteloverzicht van de Nom Nom Nom-interface",
      width: 2160,
      height: 2160,
    },
    highlighted: true,
  },
  {
    slug: "marseille-catering",
    title: "Marseille Catering",
    role: "Development en webdesign",
    description:
      "One-page website voor Marseille Catering. Catering door Café Marseille in Rotterdam.",
    about:
      "Alles staat op één pagina: de services, het menu, de locaties en de offerteaanvraag. De kleurrijke collage geeft de catering een eigen gezicht.",
    image: {
      src: "/images/marseille-catering-mockup.png",
      alt: "Website van Marseille Catering",
      width: 2160,
      height: 2700,
    },
    detailImage: {
      src: "/images/marseille-catering.jpg",
      alt: "Collage met een schip en kreeftenscharen op de website van Marseille Catering",
      width: 1080,
      height: 1080,
    },
    highlighted: true,
  },
  {
    slug: "bar-alaska",
    title: "Bar Alaska",
    role: "Development en webdesign",
    stack: ["HTML", "Tailwind CSS", "JavaScript"],
    description:
      "Een creatieve website voor een buurt eetcafé aan de Rotte in Crooswijk.",
    about:
      "Schuine vlakken, zwart-witfoto's en felle labels geven de website het karakter van de bar. Bezoekers vinden er het menu, de catering en het verhaal achter Bar Alaska.",
    website: "https://www.baralaska.nl/",
    image: {
      src: "/images/baralaska.png",
      alt: "Website van Bar Alaska op mobiel",
      width: 1080,
      height: 1350,
      position: "50% 38%",
    },
    detailImage: {
      src: "/images/baralaska.jpg",
      alt: "Website van Bar Alaska op desktop",
      width: 2160,
      height: 2160,
    },
    highlighted: true,
  },
  {
    slug: "eurobrouwers",
    title: "Eurobrouwers",
    role: "Development en webdesign",
    stack: ["HTML", "Tailwind CSS", "GSAP"],
    description: "Bierbrouwerij en restaurant in de Glasfabriek in Schiedam.",
    about:
      "De website brengt de brouwerij en het restaurant samen op één plek, met grote foto's en de rode letters die je ook in de Glasfabriek op de muur ziet.",
    website: "https://www.eurobrouwers.nl/",
    image: {
      src: "/images/eurobrouwers.jpg",
      alt: "Website van Eurobrouwers",
      width: 1080,
      height: 1080,
    },
    highlighted: false,
  },
  {
    slug: "green-label-logistics",
    title: "Green Label Logistics",
    role: "Development en webdesign",
    stack: ["WordPress"],
    description: "Logistieke dienstverlening voor transport en opslag.",
    about:
      "De website legt uit wat Green Label Logistics doet en zet de CO2-besparing meteen in beeld, direct onder de openingsfoto.",
    image: {
      src: "/images/green-label-logistics.jpg",
      alt: "Website van Green Label Logistics",
      width: 1080,
      height: 1080,
    },
    highlighted: false,
  },
];

export const highlightedProjects = projects.filter(
  (project) => project.highlighted,
);
