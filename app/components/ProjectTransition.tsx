import { ViewTransition, type ReactNode } from "react";

/**
 * Pass this to the `transitionTypes` of a link to a project. It makes only that
 * project's image move, not others that happen to be on both pages.
 */
export const projectTransitionTypes = (slug: string) => [`project-${slug}`];

/**
 * Links a project's image to the same image on another page, so it moves to its
 * new place when navigating between them. Use each slug only once per page.
 *
 * For a clean image move, give both images the same `sizes`, so the next page
 * reuses the file that is already loaded, and preferably the same proportions.
 */
export default function ProjectTransition({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  const [type] = projectTransitionTypes(slug);

  return (
    <ViewTransition
      name={`project-image-${slug}`}
      share={{ [type]: "project-image", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
