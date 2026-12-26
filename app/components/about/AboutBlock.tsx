import type { ReactNode } from "react";
import RevealWords from "../motion/RevealWords";

export default function AboutBlock({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-foreground/15 py-12 md:py-16 lg:py-24">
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
