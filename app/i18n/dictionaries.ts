import type { Locale } from "./config";
import en from "./en.json";
import nl from "./nl.json";

export type Dictionary = typeof nl;

// The type makes the build fail when a text is missing in one of them.
const dictionaries: Record<Locale, Dictionary> = { nl, en };

/**
 * All texts in a language. Only use it in server components, and pass client
 * components the texts they need. Otherwise visitors download both languages.
 */
export const getDictionary = (locale: Locale) => dictionaries[locale];

/** Replaces each `{name}` in a text with the value of that name. */
export const fillText = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
