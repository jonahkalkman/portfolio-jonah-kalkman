import type { Metadata } from "next";
import AboutSection from "../../components/AboutSection";
import JsonLd from "../../components/JsonLd";
import PageShell from "../../components/PageShell";
import ResumeTimeline from "../../components/ResumeTimeline";
import SkillsSection from "../../components/SkillsSection";
import ToolsSection from "../../components/ToolsSection";
import WorkTogetherSection from "../../components/WorkTogetherSection";
import { getDictionary } from "../../i18n/dictionaries";
import { readLocale } from "../../i18n/readLocale";
import {
  PERSON_ID,
  pageMetadata,
  pageUrl,
  personJsonLd,
} from "../../lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/about">): Promise<Metadata> {
  const locale = await readLocale(params);
  const { meta } = getDictionary(locale).about;

  return pageMetadata({ locale, path: "/about", ...meta });
}

export default async function AboutPage({
  params,
}: PageProps<"/[lang]/about">) {
  const locale = await readLocale(params);

  return (
    <PageShell locale={locale}>
      <JsonLd
        graph={[
          {
            "@type": "ProfilePage",
            url: pageUrl(locale, "/about"),
            inLanguage: locale,
            mainEntity: { "@id": PERSON_ID },
          },
          personJsonLd(locale),
        ]}
      />
      <AboutSection locale={locale} />
      <ResumeTimeline locale={locale} />
      <ToolsSection locale={locale} />
      <SkillsSection locale={locale} />
      <WorkTogetherSection locale={locale} />
    </PageShell>
  );
}
