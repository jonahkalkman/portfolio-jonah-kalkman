import type { ReactNode } from "react";

/** Small caption that sits in the left column of a section. */
export default function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="text-base text-foreground/60 md:text-sm">{children}</p>;
}
