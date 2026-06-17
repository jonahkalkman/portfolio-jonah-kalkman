"use client";

import Link from "next/link";
import { isNavLinkActive, navLinks } from "../lib/navLinks";
import { useNavLocation } from "../lib/useNavLocation";
import { linkActive, linkHoverLine } from "../lib/linkStyles";
import ColorModeSwitchLoader from "./ColorModeSwitchLoader";

export default function HeaderNav() {
  const { pathname, hash } = useNavLocation();

  return (
    <nav className="hidden items-center gap-8 md:flex">
      {navLinks.map((link) => {
        const active = isNavLinkActive(link.href, pathname, hash);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`text-xl ${linkHoverLine} ${active ? linkActive : ""}`}
            aria-current={active ? "page" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
      <ColorModeSwitchLoader />
    </nav>
  );
}
