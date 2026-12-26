"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, locales, splitLocale } from "../i18n/config";
import type { Dictionary } from "../i18n/dictionaries";

/** Links to the current page in every language. */
export default function LanguageSwitcher({
  t,
  className = "",
}: {
  t: Dictionary["menu"];
  className?: string;
}) {
  const current = splitLocale(usePathname());

  return (
    <ul
      aria-label={t.language}
      className={`flex items-center gap-3 text-base ${className}`}
    >
      {locales.map((locale) => {
        const active = locale === current.locale;

        return (
          <li key={locale}>
            <Link
              href={localePath(locale, current.path)}
              hrefLang={locale}
              aria-label={`${locale.toUpperCase()}: ${t.languages[locale]}`}
              aria-current={active ? "true" : undefined}
              className={
                active
                  ? "text-foreground"
                  : "text-foreground/60 hover:text-foreground"
              }
            >
              {locale.toUpperCase()}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
