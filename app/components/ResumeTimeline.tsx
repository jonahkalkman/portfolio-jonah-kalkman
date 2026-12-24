import Timeline, { type TimelineItem } from "./Timeline";

// Jobs only, with the dates from LinkedIn.
const timeline: TimelineItem[] = [
  {
    period: "aug. 2024 – heden",
    title: "Senior Developer",
    organization: "TodayTomorrow",
    logo: "/images/companies/todaytomorrow.jpg",
    location: "Rotterdam",
    description:
      "Digitale producten voor een gezonder leven bouwen bij een creatief digitaal bureau, met React (Next.js) en TypeScript.",
  },
  {
    period: "mrt. 2019 – heden",
    title: "Freelance Developer",
    organization: "JK AGENCY",
    logo: "/images/companies/jk-agency.jpg",
    location: "Rotterdam",
    description:
      "Merken helpen om ideeën uit te werken tot verzorgde websites en apps, van marketingsites tot complete platformen.",
  },
  {
    period: "mrt. 2021 – jul. 2024",
    title: "Frontend Developer",
    organization: "B.made",
    logo: "/images/companies/b-made.jpg",
    location: "Rotterdam",
    description:
      "Aan veel projecten gewerkt met Vue, React en React Native, waaronder de Feyenoord-app.",
  },
  {
    period: "aug. 2019 – jun. 2020",
    title: "Junior Developer en afstudeerstagiair",
    organization: "Keylane",
    logo: "/images/companies/keylane.png",
    location: "Randstad",
    description:
      "Naast mijn studie nieuwe componenten en pagina’s gebouwd voor het pensioenportaal van Allianz, met Vue en TypeScript. Daarna hier afgestudeerd.",
  },
  {
    period: "mei 2018 – sep. 2019",
    title: "Werkstudent en stagiair",
    organization: "Dept",
    logo: "/images/companies/dept.jpg",
    location: "Rotterdam",
    description:
      "Meegewerkt in het developmentteam, React snel opgepakt en de sollicitatieflow voor Timing gerefactord.",
  },
];

export default function ResumeTimeline() {
  return <Timeline id="resume" title="Waar ik heb gewerkt" items={timeline} />;
}
