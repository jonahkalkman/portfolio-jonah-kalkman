import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { linkHoverLine } from "../lib/linkStyles";

const projects = [
  {
    href: "https://www.cafedewildemossel.nl/",
    imageSrc: "/images/cafe-de-wilde-mossel.webp",
    imageAlt: "Café De Wilde Mossel website",
    title: "Café De Wilde Mossel",
    description: "Development & Web Design",
    highlighted: true,
  },
  {
    href: "https://nomnomnom.nl/",
    imageSrc: "/images/nom-nom-nom.webp",
    imageAlt: "Nom Nom Nom vending interface",
    title: "Nom Nom Nom",
    description: "Development",
    highlighted: false,
  },
  {
    href: "https://www.marseillecatering.nl/",
    imageSrc: "/images/marseille-catering.jpg",
    imageAlt: "Marseille Catering",
    title: "Marseille Catering",
    description: "Development & Web Design",
    highlighted: false,
  },
  {
    href: "https://www.baralaska.nl/",
    imageSrc: "/images/baralaska.jpg",
    imageAlt: "Bar Alaska website",
    title: "Bar Alaska",
    description: "Development & Web Design",
    highlighted: true,
  },
  {
    href: "https://www.eurobrouwers.nl/",
    imageSrc: "/images/eurobrouwers.jpg",
    imageAlt: "Eurobrouwers website",
    title: "Eurobrouwers",
    description: "Development & Web Design",
    highlighted: false,
  },
  {
    href: "https://www.greenlabellogistics.com/",
    imageSrc: "/images/green-label-logistics.jpg",
    imageAlt: "Green Label Logistics",
    title: "Green Label Logistics",
    description: "Development & Web Design",
    highlighted: false,
  },
] as const;

export default function RecentWorkSection({
  isWorkPage = false,
}: {
  isWorkPage?: boolean;
}) {
  const displayedProjects = isWorkPage
    ? projects
    : projects.filter((project) => project.highlighted);

  return (
    <section className="flex flex-col gap-10 py-0 md:py-20">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0">
        <div className="flex flex-col items-start gap-2">
          <h2 className="text-4xl font-dm-sans font-bold">Recent Work</h2>
          <p className="text-base md:text-lg font-dm-sans">
            Some of my recent work for clients and brands.
          </p>
        </div>
        {!isWorkPage && (
          <Link
            href="/work"
            className="text-base md:text-lg font-dm-sans hover:opacity-50 transition-opacity duration-300 flex flex-row items-center gap-2"
          >
            <span className={linkHoverLine}>View all work</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-10">
        {displayedProjects.map((project) => (
          <Link
            key={project.href}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-3 text-lg font-dm-sans"
          >
            <div className="relative overflow-hidden">
              <Image
                className="aspect-square h-full w-full object-cover transition-all duration-500 group-hover:scale-105 md:group-hover:blur-sm"
                src={project.imageSrc}
                alt={project.imageAlt}
                width={500}
                height={500}
              />
              <div className="absolute bottom-[50%] left-[50%] hidden w-full translate-x-[-50%] translate-y-[50%] opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:block">
                <h3 className="text-shadow-md text-center text-4xl font-dm-sans font-bold text-white">
                  {project.title}
                </h3>
                <p className="text-shadow-md text-center text-lg font-dm-sans text-white">
                  {project.description}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-1 md:hidden">
              <h3 className="text-xl font-dm-sans font-bold">
                {project.title}
              </h3>
              <p className="text-base font-dm-sans">{project.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
