import Footer from "../components/Footer";
import Header from "../components/Header";
import WorkOverview from "../components/WorkOverview";
import WorkTogetherSection from "../components/WorkTogetherSection";

export default function WorkPage() {
  return (
    <div className="overflow-x-clip">
      <main className="container mx-auto px-4 md:px-10">
        <Header />
        <WorkOverview />
        <WorkTogetherSection />
      </main>
      <Footer />
    </div>
  );
}
