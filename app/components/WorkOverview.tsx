import ProjectCard from "./ProjectCard";
import RevealWords from "./RevealWords";
import { projects } from "../lib/projects";

export default function WorkOverview() {
  return (
    <>
      <section className="grid grid-cols-1 items-end gap-x-4 gap-y-4 pt-6 pb-10 md:gap-y-6 md:pt-8 md:pb-12 lg:grid-cols-12 lg:pt-12 lg:pb-16">
        <RevealWords
          as="h1"
          stagger={50}
          className="type-display -ml-[0.03em] text-4xl md:text-6xl lg:col-span-7 lg:text-[min(5vw,5rem)]"
        >
          Een selectie van mijn werk
        </RevealWords>
        <RevealWords
          as="p"
          delay={250}
          className="max-w-[44ch] text-lg md:text-xl tracking-tight text-pretty lg:col-span-5"
        >
          Bekijk de websites, webshops en apps die ik heb gemaakt voor klanten
          en merken.
        </RevealWords>
      </section>
      <div className="grid grid-cols-1 gap-x-4 gap-y-10 pb-8 md:gap-y-12 md:pb-16 md:grid-cols-2 lg:gap-y-16 lg:pb-24">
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
