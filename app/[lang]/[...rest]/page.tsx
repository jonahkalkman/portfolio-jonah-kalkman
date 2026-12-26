import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "../../i18n/dictionaries";
import { readLocale } from "../../i18n/readLocale";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[...rest]">): Promise<Metadata> {
  const { metaTitle } = getDictionary(await readLocale(params)).notFound;

  return { title: metaTitle };
}

/** Every address without a page, so the 404 page gets the right language. */
export default function UnknownPage() {
  notFound();
}
