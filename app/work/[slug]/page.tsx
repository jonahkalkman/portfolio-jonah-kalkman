import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArrowLink from "../../components/ArrowLink";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import ProjectCard from "../../components/ProjectCard";
import ProjectTransition from "../../components/ProjectTransition";
import RevealOnScroll from "../../components/RevealOnScroll";
import RevealText from "../../components/RevealText";
import WorkTogetherSection from "../../components/WorkTogetherSection";
import JsonLd from "../../components/JsonLd";
import { projects } from "../../lib/projects";
import { PERSON_ID, SITE_URL, openGraph, personJsonLd } from "../../lib/site";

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
  const { image, detailImage } = project;
  const url = `${SITE_URL}/work/${project.slug}`;
  const specs = [
    { label: "Stack", value: project.stack?.join(", ") },
    { label: "Rol", value: project.role },
    { label: "Design", value: project.designer },
  ].filter((spec) => spec.value);

  return (
    <div className="overflow-x-clip">
      <JsonLd
        graph={[
          {
            "@type": "CreativeWork",
            "@id": `${url}#project`,
            url,
            name: project.title,
            description: project.about,
            image: `${SITE_URL}${image.src}`,
            inLanguage: "nl",
            creator: { "@id": PERSON_ID },
            ...(project.website && { sameAs: project.website }),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { name: "Home", item: SITE_URL },
              { name: "Projecten", item: `${SITE_URL}/work` },
              { name: project.title, item: url },
            ].map((crumb, i) => ({
              "@type": "ListItem",
              position: i + 1,
              ...crumb,
            })),
          },
          personJsonLd,
        ]}
      />
      <main className="container mx-auto px-4 md:px-10">
        <Header />

        <section className="grid grid-cols-1 items-end gap-x-4 gap-y-6 pt-6 pb-10 md:gap-y-10 md:pt-12 md:pb-16 lg:grid-cols-12 lg:pt-28 lg:pb-24">
          <RevealOnScroll
            as="h1"
            className="type-display -ml-[0.03em] w-fit text-4xl text-balance md:text-7xl lg:col-span-7 lg:text-[min(7vw,7rem)]"
          >
            <RevealText stagger={50}>{project.title}</RevealText>
          </RevealOnScroll>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <RevealOnScroll
              as="p"
              className="max-w-[44ch] text-lg md:text-xl tracking-tight text-pretty"
            >
              <RevealText delay={250}>{project.description}</RevealText>
            </RevealOnScroll>
            <RevealOnScroll fade delay={500}>
              <dl className="flex flex-wrap gap-x-10 gap-y-4 text-base">
                {specs.map(({ label, value }) => (
                  <div key={label} className="flex flex-col gap-1">
                    <dt className="text-foreground/60">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </RevealOnScroll>
          </div>
        </section>

        <RevealOnScroll fade delay={300} freshLoadOnly>
          <ProjectTransition slug={project.slug}>
            <div className="relative ml-[calc(50%-50vw)] aspect-16/10 w-screen">
              <Image
                className="object-cover"
                style={{ objectPosition: image.position }}
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                decoding="sync"
                loading="eager"
              />
            </div>
          </ProjectTransition>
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
            <RevealOnScroll
              as="p"
              className="max-w-[32ch] text-2xl font-medium tracking-[-0.04em] text-pretty md:text-5xl"
            >
              <RevealText>{project.about}</RevealText>
            </RevealOnScroll>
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
            <RevealOnScroll
              as="h2"
              className="type-display text-3xl md:text-6xl lg:text-[min(5vw,5rem)]"
            >
              <RevealText stagger={50}>Andere projecten</RevealText>
            </RevealOnScroll>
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
      </main>
      <Footer />
    </div>
  );
}
