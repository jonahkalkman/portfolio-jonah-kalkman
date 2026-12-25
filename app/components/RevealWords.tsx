import type { ReactNode } from "react";
import RevealOnScroll from "./RevealOnScroll";
import RevealText from "./RevealText";

/** Title or paragraph that slides in word by word when it scrolls into view. */
export default function RevealWords({
  as,
  className,
  delay,
  stagger,
  children,
}: {
  as: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Delay before the first word, in ms. */
  delay?: number;
  /** Delay between words, in ms. Use less for longer texts. */
  stagger?: number;
  children: ReactNode;
}) {
  return (
    <RevealOnScroll as={as} className={className}>
      <RevealText delay={delay} stagger={stagger}>
        {children}
      </RevealText>
    </RevealOnScroll>
  );
}
