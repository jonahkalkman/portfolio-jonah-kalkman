export const navLinks = [
  { href: "/#services", label: "Diensten" },
  { href: "/work", label: "Projecten" },
  { href: "/about", label: "Over mij" },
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
