import type { Metadata } from "next";
import ClientLogos from "../components/ClientLogos";
import HeroIntro from "../components/HeroIntro";
import HeroSection from "../components/HeroSection";
import JsonLd from "../components/JsonLd";
import PageShell from "../components/PageShell";
import RecentWork from "../components/RecentWork";
import ScrollStory from "../components/ScrollStory";
import ServicesSection from "../components/ServicesSection";
import StatementSection from "../components/StatementSection";
import WorkTogetherSection from "../components/WorkTogetherSection";
import { getDictionary } from "../i18n/dictionaries";
import { readLocale } from "../i18n/readLocale";
import {
  PERSON_ID,
  SITE_URL,
  pageMetadata,
  pageUrl,
  personJsonLd,
} from "../lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const locale = await readLocale(params);
  const { description } = getDictionary(locale).site;

  return pageMetadata({ locale, path: "/", description });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const locale = await readLocale(params);

  return (
    <HeroIntro>
      <JsonLd
        graph={[
          personJsonLd(locale),
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: pageUrl(locale, "/"),
            name: getDictionary(locale).site.name,
            inLanguage: locale,
            publisher: { "@id": PERSON_ID },
          },
        ]}
      />
      <PageShell locale={locale}>
        <HeroSection locale={locale} />
        <ClientLogos locale={locale} />
        <StatementSection locale={locale} />
        <RecentWork locale={locale} />
        <ScrollStory t={getDictionary(locale).process} />
        <ServicesSection locale={locale} />
        <WorkTogetherSection locale={locale} />
      </PageShell>
    </HeroIntro>
  );
}
