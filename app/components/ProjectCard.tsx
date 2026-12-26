import Link from "next/link";
import ProjectImage, { projectTransitionTypes } from "./ProjectImage";
import RevealOnScroll from "./RevealOnScroll";
import { localePath, type Locale } from "../i18n/config";
import type { Project } from "../lib/projects";

/** Image, title and description of a project, linking to its own page. */
export default function ProjectCard({
  project,
  locale,
  as: Heading = "h2",
  eager = false,
  delay = 0,
}: {
  project: Project;
  locale: Locale;
  as?: "h2" | "h3";
  /** Load the image right away, for cards at the top of a page. */
  eager?: boolean;
  /** Delay before the fade-in, in ms. */
  delay?: number;
}) {
  return (
    <article>
      <Link
        href={localePath(locale, `/work/${project.slug}`)}
        transitionTypes={projectTransitionTypes(project.slug)}
        className="group flex flex-col gap-4"
      >
        <RevealOnScroll fade delay={delay}>
          <ProjectImage
            project={project}
            className="aspect-16/10 overflow-hidden"
            imageClassName="transition-transform duration-700 group-hover:scale-103"
            eager={eager}
          />
        </RevealOnScroll>
        <RevealOnScroll
          fade
          delay={delay + 100}
          className="flex flex-col gap-1"
        >
          <Heading className="w-fit text-xl font-medium tracking-[-0.04em] md:text-3xl">
            {project.title}
          </Heading>
          <p className="max-w-[48ch] text-base text-pretty text-foreground/60">
            {project.description}
          </p>
        </RevealOnScroll>
      </Link>
    </article>
  );
}
