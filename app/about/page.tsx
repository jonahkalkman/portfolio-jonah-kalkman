import type { Metadata } from "next";
import Footer from "../components/Footer";
import Header from "../components/Header";
import AboutSection from "../components/AboutSection";
import EducationSection from "../components/EducationSection";
import ResumeTimeline from "../components/ResumeTimeline";
import SkillsSection from "../components/SkillsSection";
import ToolsSection from "../components/ToolsSection";
import WorkTogetherSection from "../components/WorkTogetherSection";
import JsonLd from "../components/JsonLd";
import { PERSON_ID, SITE_URL, personJsonLd } from "../lib/site";

export const metadata: Metadata = {
  title: "Over mij",
  description:
    "Ik ben Jonah Kalkman, senior developer bij TodayTomorrow en freelance developer in Rotterdam. Lees over mijn werkervaring, opleiding en skills.",
};

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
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
      <main className="container mx-auto px-4 md:px-10">
        <Header />
        <AboutSection />
        <ResumeTimeline />
        <EducationSection />
        <ToolsSection />
        <SkillsSection />
        <WorkTogetherSection />
      </main>
      <Footer />
    </div>
  );
}
