"use client";

import Link from "next/link";
import { isNavLinkActive, navLinks } from "../../lib/navLinks";
import { useNavLocation } from "../../lib/useNavLocation";
import { localePath, type Locale } from "../../i18n/config";
import type { Dictionary } from "../../i18n/dictionaries";

export default function HeaderNav({
  locale,
  labels,
}: {
  locale: Locale;
  labels: Dictionary["menu"]["links"];
}) {
  const { path, hash } = useNavLocation();

  return (
    <nav className="flex items-center gap-6 text-base max-md:hidden">
      {navLinks.map((link) => {
        const active = isNavLinkActive(link.path, path, hash);

        return (
          <Link
            key={link.key}
            href={localePath(locale, link.path)}
            className={
              active
                ? "text-foreground"
                : "text-foreground/60 hover:text-foreground"
            }
            aria-current={active ? "page" : undefined}
          >
            {labels[link.key]}
          </Link>
        );
      })}
    </nav>
  );
}
