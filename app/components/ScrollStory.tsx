"use client";

import RevealOnScroll from "./RevealOnScroll";
import RevealWords from "./RevealWords";
import { useReducedMotion } from "../lib/reducedMotion";
import { useScrollProgress } from "../lib/useScrollProgress";

const steps = [
  {
    title: "Kennismaken",
    description:
      "We bespreken je doelen, doelgroep en wat het project moet opleveren.",
  },
  {
    title: "Ontwerpen",
    description:
      "Van wireframe naar een uitgewerkt ontwerp, in overleg en met snelle feedbackrondes.",
  },
  {
    title: "Bouwen",
    description:
      "Ik bouw het ontwerp pixel-perfect uit met Next.js of React Native.",
  },
  {
    title: "Live en doorontwikkelen",
    description:
      "Na de lancering blijf ik meten, verbeteren en uitbreiden waar nodig.",
  },
];

export default function ScrollStory() {
  const { ref: sectionRef, progress } = useScrollProgress<HTMLElement>();
  const reduced = useReducedMotion();

  // Each step becomes visible in its own slice of the scroll range.
  const visibleCount = reduced
    ? steps.length
    : Math.min(steps.length, Math.floor(progress * (steps.length + 0.5)) + 1);

  return (
    // Full-width dark band. Swapping the two base colors here is enough: all
    // text and lines below derive from them.
    <section
      ref={sectionRef}
      aria-label="Werkwijze"
      className="relative ml-[calc(50%-50vw)] w-screen bg-background text-foreground [--background:#0f0f0f] [--foreground:#ffffff]"
      style={{ height: reduced ? "auto" : `${steps.length * 60 + 40}vh` }}
    >
      <div
        className={
          reduced
            ? "container mx-auto grid gap-x-4 gap-y-10 px-4 py-16 md:px-10 lg:grid-cols-12"
            : "container sticky top-0 mx-auto grid h-screen content-center gap-x-4 gap-y-8 px-4 py-6 md:px-10 lg:grid-cols-12 lg:gap-y-28 [@media(min-height:750px)]:max-lg:gap-y-12"
        }
      >
        <RevealWords
          as="h2"
          stagger={50}
          className="type-display text-3xl md:text-7xl lg:col-span-9 xl:text-8xl"
        >
          Van idee naar live, in vier stappen
        </RevealWords>
        <div
          aria-hidden
          className="h-0.5 self-start overflow-hidden bg-foreground/20 lg:col-span-2 lg:self-center"
        >
          <div
            className="h-full origin-left bg-foreground"
            style={{
              transform: `scaleX(${reduced ? 1 : progress})`,
            }}
          />
        </div>

        <RevealOnScroll
          fade
          delay={250}
          className="lg:col-span-9 lg:col-start-4"
        >
          <ol
            role="list"
            className="grid gap-x-4 gap-y-5 sm:grid-cols-2 lg:gap-y-10"
          >
            {steps.map((step, i) => {
              const shown = i < visibleCount;
              return (
                <li
                  key={step.title}
                  className="flex gap-4 transition-opacity duration-700 motion-reduce:transition-none"
                  style={{ opacity: shown ? 1 : 0.25 }}
                >
                  <span className="w-5 shrink-0 pt-1 text-sm text-foreground/60 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-medium tracking-tight md:text-3xl">
                      {step.title}
                    </h3>
                    <p className="max-w-[40ch] text-base text-pretty text-foreground/60">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </RevealOnScroll>
      </div>
    </section>
  );
}
