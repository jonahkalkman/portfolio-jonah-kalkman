import type { ReactNode } from "react";

/** Small caption that sits in the left column of a section. */
export default function SectionLabel({
  children,
  as: Tag = "p",
  className = "",
}: {
  children: ReactNode;
  as?: "p" | "h2";
  className?: string;
}) {
  return (
    <Tag className={`text-base text-foreground/60 md:text-sm ${className}`}>
      {children}
    </Tag>
  );
}
