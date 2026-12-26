/** Every language of the site. The texts are in the JSON file of the same name. */
export const locales = ["nl", "en"] as const;

export type Locale = (typeof locales)[number];

/** Has no language in its addresses: /work is Dutch, /en/work is English. */
export const defaultLocale: Locale = "nl";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Address of a page in a language. `path` is the Dutch one, like "/work". */
export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale) return path;

  return `/${locale}${path.replace(/^\/(?=#|$)/, "")}`;
}

/**
 * The opposite of `localePath`. Also takes the /nl that next.config.ts adds
 * behind the scenes, which is the path components see while prerendering.
 */
export function splitLocale(pathname: string) {
  const [, first] = pathname.split("/");
  if (!hasLocale(first)) return { locale: defaultLocale, path: pathname };

  return { locale: first, path: pathname.slice(first.length + 1) || "/" };
}
