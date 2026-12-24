"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";

const noSubscription = () => () => {};

/**
 * Reveals its content once, when it scrolls into view: either by playing the
 * RevealText inside it, or with `fade` by fading everything in and up. The
 * hidden states are styled in globals.css (`data-reveal`).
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
   * already move into place through a ProjectTransition.
   */
  freshLoadOnly?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<
    HTMLDivElement & HTMLHeadingElement & HTMLParagraphElement
  >(null);
  // False while hydrating a fresh page load, true after a navigation.
  const inBrowser = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
  const [shown, setShown] = useState(freshLoadOnly && inBrowser);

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
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={shown ? "shown" : "hidden"}
      className={fade ? `fade-reveal ${className}` : className}
      style={
        fade ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined
      }
    >
      {children}
    </Tag>
  );
}
