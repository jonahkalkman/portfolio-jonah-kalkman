import HeroIntro from "./components/HeroIntro";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import StatementSection from "./components/StatementSection";
import UspSection from "./components/UspSection";
import ScrollStory from "./components/ScrollStory";
import RecentWork from "./components/RecentWork";
import WorkTogetherSection from "./components/WorkTogetherSection";
import Footer from "./components/Footer";
import ClientLogos from "./components/ClientLogos";

export default function Home() {
  return (
    <HeroIntro className="overflow-x-clip">
      <main className="container mx-auto px-4 md:px-10">
        <Header />
        <HeroSection />
        <ClientLogos />
        <StatementSection />
        {/* <UspSection /> */}
        <RecentWork />
        <ScrollStory />
        <ServicesSection />
        <WorkTogetherSection />
      </main>
      <Footer />
    </HeroIntro>
  );
}
