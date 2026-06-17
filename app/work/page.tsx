import Footer from "../components/Footer";
import Header from "../components/Header";
import RecentWorkSection from "../components/RecentWorkSection";

export default function WorkPage() {
  return (
    <main className="container mx-auto px-4 md:px-0">
      <Header />
      <RecentWorkSection isWorkPage={true} />
      <Footer />
    </main>
  );
}
