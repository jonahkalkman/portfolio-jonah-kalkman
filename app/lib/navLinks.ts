/**
 * Links of the menu. `key` is the name of the label in the language files,
 * `path` goes through `localePath`, and `image` is the small photo beside the
 * link in the mobile menu.
 */
export const navLinks = [
  {
    key: "services",
    path: "/#services",
    image: "/images/services-desk.webp",
    imagePosition: "20% 40%",
  },
  {
    key: "work",
    path: "/work",
    image: "/images/cafe-de-wilde-mossel.webp",
    imagePosition: "50% 50%",
  },
  {
    key: "about",
    path: "/about",
    image: "/images/portrait-2.jpeg",
    imagePosition: "50% 45%",
  },
] as const;

/** Whether a link points to the current page and, if it has one, the hash. */
export function isNavLinkActive(
  linkPath: string,
  currentPath: string,
  hash: string,
) {
  const [path, target] = linkPath.split("#");

  return path === currentPath && (!target || hash === `#${target}`);
}
