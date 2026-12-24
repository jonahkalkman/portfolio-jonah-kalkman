import type { Metadata } from "next";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WorkOverview from "../components/WorkOverview";
import WorkTogetherSection from "../components/WorkTogetherSection";

export const metadata: Metadata = {
  title: "Projecten: websites en apps",
  description:
    "Een selectie van mijn werk als freelance developer: websites en interfaces voor onder andere Café De Wilde Mossel, Bar Alaska en Nom Nom Nom.",
};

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
