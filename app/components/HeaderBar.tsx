"use client";

import { useEffect, useState, type ReactNode } from "react";
import { oncePerFrame } from "../lib/oncePerFrame";

/** Always show the header this close to the top of the page. */
const TOP_ZONE = 80;
/** Ignore smaller scroll movements, so the header doesn't flicker. */
const MIN_DELTA = 8;

/**
 * Sticky header bar. Shows a thin line once the page is scrolled, hides when
 * scrolling down and returns when scrolling up.
 */
export default function HeaderBar({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const update = () => {
      // Clamped, so the bounce at either end of the page doesn't count.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, max));

      setScrolled(y > 0);

      if (y <= TOP_ZONE) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(y - lastY) >= MIN_DELTA) {
        setHidden(y > lastY);
        lastY = y;
      }
    };
    const { request, cancel } = oncePerFrame(update);

    request();
    window.addEventListener("scroll", request, { passive: true });
    return () => {
      window.removeEventListener("scroll", request);
      cancel();
    };
  }, []);

  return (
    // Only translated while hidden: a transform would otherwise trap the
    // full-screen mobile menu inside the header.
    <header
      onFocus={() => setHidden(false)}
      className={`sticky top-0 z-50 ml-[calc(50%-50vw)] w-screen bg-background transition-[translate] duration-300 ease-out after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-foreground/15 after:transition-opacity after:duration-300 motion-reduce:transition-none ${
        scrolled ? "after:opacity-100" : "after:opacity-0"
      } ${hidden ? "-translate-y-full" : ""}`}
      style={{ viewTransitionName: "site-header" }}
    >
      {children}
    </header>
  );
}
