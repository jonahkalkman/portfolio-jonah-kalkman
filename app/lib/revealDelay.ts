import type { CSSProperties } from "react";

/** Style that delays a reveal animation (see globals.css), in ms. */
export const revealDelay = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;
