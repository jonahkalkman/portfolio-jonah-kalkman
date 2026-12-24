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

export function isNavLinkActive(
  href: string,
  pathname: string,
  hash = "",
): boolean {
  if (href.startsWith("mailto:")) return false;

  const [path = "/", hrefHash] = href.split("#");
  const normalizedPath = path || "/";

  if (normalizedPath !== pathname) return false;

  if (hrefHash) {
    const normalizedHash = hash.replace(/^#/, "");
    return normalizedHash === hrefHash;
  }

  return true;
}
