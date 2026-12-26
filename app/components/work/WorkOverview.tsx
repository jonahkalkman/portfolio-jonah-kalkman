import ProjectCard from "./ProjectCard";
import RevealWords from "../motion/RevealWords";
import { getProjects } from "../../lib/projects";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export default function WorkOverview({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).work;

  return (
    <>
      <section className="grid grid-cols-1 items-end gap-x-4 gap-y-4 pt-6 pb-10 md:gap-y-6 md:pt-8 md:pb-12 lg:grid-cols-12 lg:pt-12 lg:pb-16">
        <RevealWords
          as="h1"
          stagger={50}
          className="type-display -ml-[0.03em] text-4xl md:text-6xl lg:col-span-7 lg:text-[min(5vw,5rem)]"
        >
          {t.title}
        </RevealWords>
        <RevealWords
          as="p"
          delay={250}
          className="max-w-[44ch] text-lg md:text-xl tracking-tight text-pretty lg:col-span-5"
        >
          {t.description}
        </RevealWords>
      </section>
      <div className="grid grid-cols-1 gap-x-4 gap-y-10 pb-8 md:gap-y-12 md:pb-16 md:grid-cols-2 lg:gap-y-16 lg:pb-24">
        {getProjects(locale).map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            locale={locale}
            eager={index < 2}
            delay={(index % 2) * 100}
          />
        ))}
      </div>
    </>
  );
}
