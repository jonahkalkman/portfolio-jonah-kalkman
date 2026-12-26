"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { revealDelay } from "../../lib/revealDelay";
import { useIsNavigation } from "../../lib/useIsNavigation";

/** Halfway the page wipe: lets the reveals play as the new page comes in view. */
const WIPE_DELAY = 400;

/**
 * Reveals its content once, when it scrolls into view, by fading it in and up
 * with `fade`. Without it, only plays the RevealText inside; use RevealWords for
 * that. The hidden states are styled in globals.css (`data-reveal`).
 */
export default function RevealOnScroll({
  as: Tag = "div",
  fade = false,
  delay = 0,
  freshLoadOnly = false,
  className = "",
  children,
}: {
  as?: "div" | "h1" | "h2" | "h3" | "p";
  /** For smaller text and buttons, without a RevealText inside. */
  fade?: boolean;
  /** Delay before the fade, in ms. */
  delay?: number;
  /**
   * Show it right away after a navigation within the site. For images that
   * already move into place, like ProjectImage.
   */
  freshLoadOnly?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<
    HTMLDivElement & HTMLHeadingElement & HTMLParagraphElement
  >(null);
  const isNavigation = useIsNavigation();
  const [startDelay] = useState(isNavigation ? WIPE_DELAY : 0);
  const [shown, setShown] = useState(freshLoadOnly && isNavigation);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Fast scrolling can queue several entries at once.
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setShown(true);
        observer.disconnect();
      },
      // Wait until it is a little above the bottom edge of the screen. Keep
      // this below the footer's height plus some, or the last items on the page
      // could never get there.
      { rootMargin: "0px 0px -80px 0px" },
    );
    const timer = setTimeout(() => observer.observe(el), startDelay);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [startDelay]);

  return (
    <Tag
      ref={ref}
      data-reveal={shown ? "shown" : "hidden"}
      className={fade ? `fade-reveal ${className}` : className}
      style={fade ? revealDelay(delay) : undefined}
    >
      {children}
    </Tag>
  );
}
