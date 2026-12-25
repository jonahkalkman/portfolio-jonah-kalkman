import type { Metadata } from "next";
import AboutSection from "../components/AboutSection";
import EducationSection from "../components/EducationSection";
import JsonLd from "../components/JsonLd";
import PageShell from "../components/PageShell";
import ResumeTimeline from "../components/ResumeTimeline";
import SkillsSection from "../components/SkillsSection";
import ToolsSection from "../components/ToolsSection";
import WorkTogetherSection from "../components/WorkTogetherSection";
import { PERSON_ID, SITE_URL, personJsonLd } from "../lib/site";

export const metadata: Metadata = {
  title: "Over mij",
  description:
    "Ik ben Jonah Kalkman, senior developer bij TodayTomorrow en freelance developer in Rotterdam. Lees over mijn werkervaring, opleiding en skills.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd
        graph={[
          {
            "@type": "ProfilePage",
            url: `${SITE_URL}/about`,
            inLanguage: "nl",
            mainEntity: { "@id": PERSON_ID },
          },
          personJsonLd,
        ]}
      />
      <AboutSection />
      <ResumeTimeline />
      <EducationSection />
      <ToolsSection />
      <SkillsSection />
      <WorkTogetherSection />
    </PageShell>
  );
}
