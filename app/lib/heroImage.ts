/**
 * Shared by the hero photo and its copy on the load screen. These have to be
 * identical, or the photo visibly jumps when the load screen hands over to it.
 */
export const heroImage = {
  src: "/images/hero-office.webp",
  width: 1536,
  height: 1024,
  sizes: "(min-width: 1024px) 60vw, (min-width: 768px) 180vw, 140vw",
};

export const heroImageCrop =
  "aspect-square h-auto w-full object-cover object-[52%_50%] md:aspect-3/4 md:object-[58%_50%] lg:aspect-square lg:object-[52%_50%]";
