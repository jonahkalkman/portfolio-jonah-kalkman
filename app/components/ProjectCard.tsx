import Image from "next/image";
import Link from "next/link";
import ProjectTransition, {
  projectTransitionTypes,
} from "./ProjectTransition";
import RevealOnScroll from "./RevealOnScroll";
import type { Project } from "../lib/projects";

/** Image, title and description of a project, linking to its own page. */
export default function ProjectCard({
  project,
  as: Heading = "h2",
  eager = false,
  delay = 0,
}: {
  project: Project;
  as?: "h2" | "h3";
  /** Load the image right away, for cards at the top of a page. */
  eager?: boolean;
  /** Delay before the fade-in, in ms. */
  delay?: number;
}) {
  return (
    <article>
      <Link
        href={`/work/${project.slug}`}
        transitionTypes={projectTransitionTypes(project.slug)}
        className="group flex flex-col gap-4"
      >
        <RevealOnScroll fade delay={delay}>
          <ProjectTransition slug={project.slug}>
            <div className="relative aspect-16/10 overflow-hidden">
              <Image
                className="object-cover transition-transform duration-700 group-hover:scale-103"
                style={{ objectPosition: project.image.position }}
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="100vw"
                decoding="sync"
                loading={eager ? "eager" : "lazy"}
              />
            </div>
          </ProjectTransition>
        </RevealOnScroll>
        <RevealOnScroll
          fade
          delay={delay + 100}
          className="flex flex-col gap-1"
        >
          <Heading className="w-fit text-2xl font-medium tracking-[-0.04em] md:text-3xl">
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
