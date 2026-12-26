import { notFound } from "next/navigation";
import { hasLocale } from "./config";

/** The language of a page, from the params of its route. */
export async function readLocale(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return lang;
}
