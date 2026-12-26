import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArrowLink from "../../../components/ui/ArrowLink";
import JsonLd from "../../../components/layout/JsonLd";
import PageShell from "../../../components/layout/PageShell";
import ProjectCard from "../../../components/work/ProjectCard";
import ProjectImage from "../../../components/work/ProjectImage";
import RevealOnScroll from "../../../components/motion/RevealOnScroll";
import RevealWords from "../../../components/motion/RevealWords";
import Spec from "../../../components/ui/Spec";
import WorkTogetherSection from "../../../components/layout/WorkTogetherSection";
import { localePath } from "../../../i18n/config";
import { fillText, getDictionary } from "../../../i18n/dictionaries";
import { readLocale } from "../../../i18n/readLocale";
import { getProjects, projectSlugs } from "../../../lib/projects";
import {
  pageMetadata,
  personJsonLd,
  projectJsonLd,
} from "../../../lib/site";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await readLocale(params);
  const project = getProjects(locale).find((item) => item.slug === slug);
  if (!project) return { title: getDictionary(locale).notFound.metaTitle };

  const { metaDescription, metaDescriptionWithStack } =
    getDictionary(locale).project;
  const { title, description, role, stack } = project;

  return pageMetadata({
    locale,
    path: `/work/${slug}`,
    title,
    description: fillText(stack ? metaDescriptionWithStack : metaDescription, {
      description,
      role,
      stack: new Intl.ListFormat(locale).format(stack ?? []),
    }),
    // Each project needs its own image in public/images/share.
    shareImage: slug,
    shareImageAlt: project.imageAlt,
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/[lang]/work/[slug]">) {
  const { slug } = await params;
  const locale = await readLocale(params);
  const { project: t, work } = getDictionary(locale);
  const projects = getProjects(locale);
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const others = [1, 2].map((step) => projects[(index + step) % projects.length]);
  const { detailImage } = project;
  const specs = [
    { label: t.stack, value: project.stack?.join(", ") },
    { label: t.role, value: project.role },
    { label: t.design, value: project.designer },
  ].filter((spec) => spec.value);

  return (
    <PageShell locale={locale}>
      <JsonLd graph={[...projectJsonLd(project, locale), personJsonLd(locale)]} />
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
            className="max-w-[44ch] text-lg tracking-tight text-pretty md:text-xl"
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
          className="full-bleed aspect-16/10"
          eager
        />
      </RevealOnScroll>

      <section className="grid grid-cols-1 gap-x-4 gap-y-4 py-16 md:gap-y-6 md:py-24 lg:grid-cols-12 lg:py-44">
        <RevealOnScroll
          as="h2"
          fade
          className="text-base text-foreground/60 md:text-lg lg:col-span-3 lg:pt-2"
        >
          {t.about}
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
                {t.website}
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
              alt={project.detailImageAlt ?? ""}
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
            {t.others}
          </RevealWords>
          <RevealOnScroll fade delay={250}>
            <ArrowLink
              href={localePath(locale, "/work")}
              className="md:text-lg"
            >
              {work.all}
            </ArrowLink>
          </RevealOnScroll>
        </div>
        <div className="grid grid-cols-1 gap-x-4 gap-y-10 md:grid-cols-2">
          {others.map((other, i) => (
            <ProjectCard
              key={other.slug}
              project={other}
              locale={locale}
              as="h3"
              delay={i * 100}
            />
          ))}
        </div>
      </section>

      <WorkTogetherSection locale={locale} />
    </PageShell>
  );
}
