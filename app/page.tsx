import ClientLogos from "./components/ClientLogos";
import HeroIntro from "./components/HeroIntro";
import HeroSection from "./components/HeroSection";
import JsonLd from "./components/JsonLd";
import PageShell from "./components/PageShell";
import RecentWork from "./components/RecentWork";
import ScrollStory from "./components/ScrollStory";
import ServicesSection from "./components/ServicesSection";
import StatementSection from "./components/StatementSection";
import WorkTogetherSection from "./components/WorkTogetherSection";
import { PERSON_ID, SITE_NAME, SITE_URL, personJsonLd } from "./lib/site";

export default function Home() {
  return (
    <HeroIntro>
      <JsonLd
        graph={[
          personJsonLd,
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: SITE_NAME,
            inLanguage: "nl",
            publisher: { "@id": PERSON_ID },
          },
        ]}
      />
      <PageShell>
        <HeroSection />
        <ClientLogos />
        <StatementSection />
        <RecentWork />
        <ScrollStory />
        <ServicesSection />
        <WorkTogetherSection />
      </PageShell>
    </HeroIntro>
  );
}
