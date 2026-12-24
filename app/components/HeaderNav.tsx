"use client";

import Link from "next/link";
import { isNavLinkActive, navLinks } from "../lib/navLinks";
import { useNavLocation } from "../lib/useNavLocation";

export default function HeaderNav() {
  const { pathname, hash } = useNavLocation();

  return (
    <nav className="flex items-center gap-6 text-base max-md:hidden">
      {navLinks.map((link) => {
        const active = isNavLinkActive(link.href, pathname, hash);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={
              active
                ? "text-foreground"
                : "text-foreground/60 hover:text-foreground"
            }
            aria-current={active ? "page" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
