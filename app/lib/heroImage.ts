/**
 * Shared by the hero photo and its copy on the load screen. These have to be
 * identical, or the photo visibly jumps when the load screen hands over to it.
 */
export const heroImage = {
  src: "/images/hero-desk.webp",
  width: 1633,
  height: 963,
  sizes: "(min-width: 1024px) 75vw, 225vw",
};

export const heroImageCrop =
  "aspect-square h-auto w-full object-cover object-[58%_50%] md:aspect-3/4 lg:aspect-square";
