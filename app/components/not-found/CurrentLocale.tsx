"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { splitLocale, type Locale } from "../../i18n/config";

/** Shows the version in the language of the current address. */
export default function CurrentLocale(versions: Record<Locale, ReactNode>) {
  return versions[splitLocale(usePathname()).locale];
}
