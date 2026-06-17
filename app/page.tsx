import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import RecentWorkSection from "./components/RecentWorkSection";
import WorkTogetherSection from "./components/WorkTogetherSection";
import Footer from "./components/Footer";
import ClientLogos from "./components/ClientLogos";

export default function Home() {
  return (
    <>
      <main className="container mx-auto px-4 md:px-0">
        <Header />
        <HeroSection />
        <ClientLogos />
        <ServicesSection />
        <RecentWorkSection />
        <WorkTogetherSection />
      </main>
      <Footer />
    </>
  );
}
