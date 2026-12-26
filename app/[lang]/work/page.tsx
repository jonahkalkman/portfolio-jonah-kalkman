import type { Metadata } from "next";
import PageShell from "../../components/PageShell";
import WorkOverview from "../../components/WorkOverview";
import WorkTogetherSection from "../../components/WorkTogetherSection";
import { getDictionary } from "../../i18n/dictionaries";
import { readLocale } from "../../i18n/readLocale";
import { pageMetadata } from "../../lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work">): Promise<Metadata> {
  const locale = await readLocale(params);
  const { meta } = getDictionary(locale).work;

  return pageMetadata({ locale, path: "/work", ...meta });
}

export default async function WorkPage({
  params,
}: PageProps<"/[lang]/work">) {
  const locale = await readLocale(params);

  return (
    <PageShell locale={locale}>
      <WorkOverview locale={locale} />
      <WorkTogetherSection locale={locale} />
    </PageShell>
  );
}
