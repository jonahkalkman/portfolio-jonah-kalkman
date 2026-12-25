import type { ReactNode } from "react";
import RevealWords from "./RevealWords";

/** Titled section on the about page, with a line above it. */
export default function AboutBlock({
  id,
  title,
  children,
}: {
  id?: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="border-t border-foreground/15 py-12 md:py-16 lg:py-24"
    >
      <RevealWords
        as="h2"
        stagger={50}
        className="text-2xl font-medium tracking-[-0.04em] md:text-4xl"
      >
        {title}
      </RevealWords>
      {children}
    </section>
  );
}
