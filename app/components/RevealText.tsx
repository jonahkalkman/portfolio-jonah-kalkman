import { Children, Fragment, type CSSProperties, type ReactNode } from "react";

/**
 * Groups children into words. Elements (e.g. a link) count as part of a word,
 * so punctuation directly after one stays attached to it.
 */
function toWords(children: ReactNode): ReactNode[][] {
  const words: ReactNode[][] = [];
  let startNew = true;

  for (const child of Children.toArray(children)) {
    const parts = typeof child === "string" ? child.split(/(\s+)/) : [child];
    for (const part of parts) {
      if (part === "") continue;
      if (typeof part === "string" && /^\s+$/.test(part)) {
        startNew = true;
        continue;
      }
      if (startNew) words.push([]);
      words[words.length - 1].push(part);
      startNew = false;
    }
  }

  return words;
}

/**
 * Slides each word up from behind its own mask, one after the other.
 * Triggered by HeroIntro, or by a RevealOnScroll around it (`word-reveal` in
 * globals.css).
 */
export default function RevealText({
  children,
  delay = 0,
  stagger = 25,
}: {
  children: ReactNode;
  /** Delay before the first word, in ms. */
  delay?: number;
  /** Delay between words, in ms. */
  stagger?: number;
}) {
  return toWords(children).map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="word-reveal">
        <span
          className="word-reveal-inner"
          style={
            { "--reveal-delay": `${delay + i * stagger}ms` } as CSSProperties
          }
        >
          {word}
        </span>
      </span>
    </Fragment>
  ));
}
