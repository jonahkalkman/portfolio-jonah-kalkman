/** `image` is the small photo beside the link in the mobile menu. */
export const navLinks = [
  {
    href: "/#services",
    label: "Diensten",
    image: "/images/services-desk.webp",
    imagePosition: "20% 40%",
  },
  {
    href: "/work",
    label: "Projecten",
    image: "/images/cafe-de-wilde-mossel.webp",
    imagePosition: "50% 50%",
  },
  {
    href: "/about",
    label: "Over mij",
    image: "/images/portrait-2.jpeg",
    imagePosition: "50% 45%",
  },
] as const;

/** Whether a link points to the current page and, if it has one, the hash. */
export function isNavLinkActive(href: string, pathname: string, hash: string) {
  const [path, target] = href.split("#");

  return path === pathname && (!target || hash === `#${target}`);
}
