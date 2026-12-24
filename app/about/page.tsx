import Footer from "../components/Footer";
import Header from "../components/Header";
import AboutSection from "../components/AboutSection";
import EducationSection from "../components/EducationSection";
import ResumeTimeline from "../components/ResumeTimeline";
import SkillsSection from "../components/SkillsSection";
import ToolsSection from "../components/ToolsSection";
import WorkTogetherSection from "../components/WorkTogetherSection";

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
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
