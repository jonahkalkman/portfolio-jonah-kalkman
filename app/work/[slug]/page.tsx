import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArrowLink from "../../components/ArrowLink";
import JsonLd from "../../components/JsonLd";
import PageShell from "../../components/PageShell";
import ProjectCard from "../../components/ProjectCard";
import ProjectImage from "../../components/ProjectImage";
import RevealOnScroll from "../../components/RevealOnScroll";
import RevealWords from "../../components/RevealWords";
import Spec from "../../components/Spec";
import WorkTogetherSection from "../../components/WorkTogetherSection";
import { projects } from "../../lib/projects";
import { openGraph, personJsonLd, projectJsonLd } from "../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  const stack =
    project.stack &&
    ` met ${new Intl.ListFormat("nl").format(project.stack)}`;

  return {
    title: project.title,
    description: `${project.description} ${project.role} door Jonah Kalkman${stack ?? ""}.`,
    // Each project needs its own image in public/images/share.
    openGraph: openGraph(project.slug, project.image.alt),
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const others = [1, 2].map((step) => projects[(index + step) % projects.length]);
  const { detailImage } = project;
  const specs = [
    { label: "Stack", value: project.stack?.join(", ") },
    { label: "Rol", value: project.role },
    { label: "Design", value: project.designer },
  ].filter((spec) => spec.value);

  return (
    <PageShell>
      <JsonLd graph={[...projectJsonLd(project), personJsonLd]} />
      <section className="grid grid-cols-1 items-end gap-x-4 gap-y-6 pt-6 pb-10 md:gap-y-10 md:pt-12 md:pb-16 lg:grid-cols-12 lg:pt-28 lg:pb-24">
        <RevealWords
          as="h1"
          stagger={50}
          className="type-display -ml-[0.03em] w-fit text-4xl text-balance md:text-7xl lg:col-span-7 lg:text-[min(7vw,7rem)]"
        >
          {project.title}
        </RevealWords>
        <div className="flex flex-col gap-6 lg:col-span-5">
          <RevealWords
            as="p"
            delay={250}
            className="max-w-[44ch] text-lg md:text-xl tracking-tight text-pretty"
          >
            {project.description}
          </RevealWords>
          <RevealOnScroll fade delay={500}>
            <dl className="flex flex-wrap gap-x-10 gap-y-4 text-base">
              {specs.map(({ label, value }) => (
                <Spec key={label} label={label}>
                  {value}
                </Spec>
              ))}
            </dl>
          </RevealOnScroll>
        </div>
      </section>

      <RevealOnScroll fade delay={300} freshLoadOnly>
        <ProjectImage
          project={project}
          className="ml-[calc(50%-50vw)] aspect-16/10 w-screen"
          eager
        />
      </RevealOnScroll>

      <section className="grid grid-cols-1 gap-x-4 gap-y-4 py-16 md:gap-y-6 md:py-24 lg:grid-cols-12 lg:py-44">
        <RevealOnScroll
          as="h2"
          fade
          className="text-base text-foreground/60 md:text-lg lg:col-span-3 lg:pt-2"
        >
          Over het project
        </RevealOnScroll>
        <div className="flex flex-col items-start gap-6 md:gap-10 lg:col-span-9">
          <RevealWords
            as="p"
            className="max-w-[32ch] text-2xl font-medium tracking-[-0.04em] text-pretty md:text-5xl"
          >
            {project.about}
          </RevealWords>
          {project.website && (
            <RevealOnScroll fade delay={300}>
              <ArrowLink
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="md:text-lg"
              >
                Bekijk website
              </ArrowLink>
            </RevealOnScroll>
          )}
        </div>
        {detailImage && (
          // Lines up with the text above it.
          <RevealOnScroll
            fade
            className="mt-10 md:mt-14 lg:col-span-9 lg:col-start-4 lg:mt-32"
          >
            <Image
              className="h-auto w-full"
              src={detailImage.src}
              alt={detailImage.alt}
              width={detailImage.width}
              height={detailImage.height}
              sizes="(min-width: 1024px) 75vw, 100vw"
            />
          </RevealOnScroll>
        )}
      </section>

      <section className="flex flex-col gap-8 border-t border-foreground/15 py-12 md:gap-10 md:py-20 lg:gap-14 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-6">
          <RevealWords
            as="h2"
            stagger={50}
            className="type-display text-3xl md:text-6xl lg:text-[min(5vw,5rem)]"
          >
            Andere projecten
          </RevealWords>
          <RevealOnScroll fade delay={250}>
            <ArrowLink href="/work" className="md:text-lg">
              Alle projecten
            </ArrowLink>
          </RevealOnScroll>
        </div>
        <div className="grid grid-cols-1 gap-x-4 gap-y-10 md:grid-cols-2">
          {others.map((other, i) => (
            <ProjectCard
              key={other.slug}
              project={other}
              as="h3"
              delay={i * 100}
            />
          ))}
        </div>
      </section>

      <WorkTogetherSection />
    </PageShell>
  );
}
