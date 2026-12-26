import Link from "next/link";
import ArrowLink from "../ui/ArrowLink";
import ProjectImage, { projectTransitionTypes } from "../work/ProjectImage";
import RevealOnScroll from "../motion/RevealOnScroll";
import RevealWords from "../motion/RevealWords";
import { getProjects } from "../../lib/projects";
import { localePath, type Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export default function RecentWork({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).work;
  const projects = getProjects(locale).filter(({ highlighted }) => highlighted);

  return (
    <section className="flex flex-col gap-8 py-12 md:gap-10 md:py-16 lg:gap-14 lg:py-24">
      <div className="grid grid-cols-1 items-end gap-x-4 gap-y-6 lg:grid-cols-12">
        <RevealWords
          as="h2"
          stagger={50}
          className="type-display text-3xl md:text-7xl lg:col-span-7 xl:text-6xl"
        >
          {t.title}
        </RevealWords>
        <RevealOnScroll
          fade
          delay={250}
          className="lg:col-span-5 lg:justify-self-end"
        >
          <ArrowLink href={localePath(locale, "/work")} className="md:text-lg">
            {t.all}
          </ArrowLink>
        </RevealOnScroll>
      </div>
      <div className="grid grid-cols-1 gap-x-4 gap-y-10 md:grid-cols-12 lg:gap-y-14">
        {projects.map((project, index) => {
          // Rows alternate between wide/narrow and narrow/wide.
          const wide = index % 4 === 0 || index % 4 === 3;

          return (
            <Link
              key={project.slug}
              href={localePath(locale, `/work/${project.slug}`)}
              transitionTypes={projectTransitionTypes(project.slug)}
              className={`group flex flex-col gap-4 ${
                wide ? "md:col-span-7" : "md:col-span-5"
              }`}
            >
              <ProjectImage
                project={project}
                className="aspect-4/5 overflow-hidden md:aspect-auto md:h-[min(52vw,52rem)]"
                imageClassName="transition-transform duration-700 group-hover:scale-103"
                portrait
              />
              <RevealOnScroll fade className="flex flex-col gap-1">
                <h3 className="w-fit text-lg md:text-xl font-medium tracking-tight">
                  {project.title}
                </h3>
                <p className="max-w-[48ch] text-base text-pretty text-foreground/60 md:text-sm">
                  {project.description}
                </p>
              </RevealOnScroll>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
