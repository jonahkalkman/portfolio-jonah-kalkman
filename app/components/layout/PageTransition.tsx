"use client";

import { ViewTransition, type ReactNode } from "react";

/**
 * Wipes the new page up over the old one (`page-wipe` in globals.css). Used by
 * the templates, which mount again for every page.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter="page-wipe-in"
      exit="page-wipe-out"
      default="none"
      // The wipe covers the window, not the whole page, so it has to know which
      // part is in view: a link to a section opens the page further down.
      onEnter={() => {
        document.documentElement.style.setProperty(
          "--page-wipe-scroll",
          `${window.scrollY}px`,
        );
      }}
    >
      {children}
    </ViewTransition>
  );
}
