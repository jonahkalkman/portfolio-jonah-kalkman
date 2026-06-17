import Footer from "../components/Footer";
import Header from "../components/Header";
import AboutSection from "../components/AboutSection";
import WorkTogetherSection from "../components/WorkTogetherSection";

export default function AboutPage() {
  return (
    <>
      <main className="container mx-auto px-4 md:px-0">
        <Header />
        <AboutSection />
        <WorkTogetherSection />
      </main>
      <Footer />
    </>
  );
}
