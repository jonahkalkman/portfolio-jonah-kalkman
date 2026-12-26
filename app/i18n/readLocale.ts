import { notFound } from "next/navigation";
import { hasLocale } from "./config";

export async function readLocale(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return lang;
}
