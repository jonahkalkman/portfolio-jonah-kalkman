import ProjectCard from "./ProjectCard";
import RevealOnScroll from "./RevealOnScroll";
import RevealText from "./RevealText";
import { projects } from "../lib/projects";

export default function WorkOverview() {
  return (
    <>
      <section className="grid grid-cols-1 items-end gap-x-4 gap-y-6 pt-8 pb-12 lg:grid-cols-12 lg:pt-12 lg:pb-16">
        <RevealOnScroll
          as="h1"
          className="type-display -ml-[0.03em] text-4xl md:text-6xl lg:col-span-7 lg:text-[min(5vw,5rem)]"
        >
          <RevealText stagger={50}>Een selectie van mijn werk</RevealText>
        </RevealOnScroll>
        <RevealOnScroll
          as="p"
          className="max-w-[44ch] text-xl tracking-tight text-pretty lg:col-span-5"
        >
          <RevealText delay={250}>
            Bekijk de websites, webshops en apps die ik heb gemaakt voor klanten
            en merken.
          </RevealText>
        </RevealOnScroll>
      </section>
      <div className="grid grid-cols-1 gap-x-4 gap-y-12 pb-16 md:grid-cols-2 lg:gap-y-16 lg:pb-24">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            eager={index < 2}
            delay={(index % 2) * 100}
          />
        ))}
      </div>
    </>
  );
}
