import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import WorkOverview from "../components/WorkOverview";
import WorkTogetherSection from "../components/WorkTogetherSection";

export const metadata: Metadata = {
  title: "Projecten: websites en apps",
  description:
    "Een selectie van mijn werk als freelance developer: websites en interfaces voor onder andere Café De Wilde Mossel, Bar Alaska en Nom Nom Nom.",
};

export default function WorkPage() {
  return (
    <PageShell>
      <WorkOverview />
      <WorkTogetherSection />
    </PageShell>
  );
}
