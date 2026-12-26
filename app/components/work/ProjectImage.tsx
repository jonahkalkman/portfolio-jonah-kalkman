import Image from "next/image";
import { ViewTransition } from "react";
import type { Project } from "../../lib/projects";

/**
 * Pass this to the `transitionTypes` of a link to a project. It makes only that
 * project's image move, not others that happen to be on both pages.
 */
export const projectTransitionTypes = (slug: string) => [`project-${slug}`];

/**
 * Main image of a project. It moves to its new place when navigating to another
 * page that shows it too, so use each project only once per page.
 *
 * All of them share the same `sizes`, so the next page reuses the file that is
 * already loaded. The move looks best between frames of the same proportions.
 */
export default function ProjectImage({
  project: { slug, image, imageAlt },
  className,
  imageClassName = "",
  portrait = false,
  eager = false,
}: {
  project: Project;
  /** Gives the frame its size. */
  className: string;
  imageClassName?: string;
  /** For a tall frame: crops from the center instead of `image.position`. */
  portrait?: boolean;
  /** Load the image right away, for the top of a page. */
  eager?: boolean;
}) {
  const [type] = projectTransitionTypes(slug);

  return (
    <ViewTransition
      name={`project-image-${slug}`}
      share={{ [type]: "project-image", default: "none" }}
      default="none"
    >
      <div className={`relative ${className}`}>
        <Image
          className={`object-cover ${imageClassName}`}
          style={{ objectPosition: portrait ? undefined : image.position }}
          src={image.src}
          alt={imageAlt}
          fill
          sizes="100vw"
          decoding="sync"
          loading={eager ? "eager" : "lazy"}
        />
      </div>
    </ViewTransition>
  );
}
