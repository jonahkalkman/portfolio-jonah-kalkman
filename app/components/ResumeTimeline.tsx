import Image from "next/image";
import AboutBlock from "./AboutBlock";
import RevealOnScroll from "./RevealOnScroll";

// Newest first, with the dates from LinkedIn.
const jobs = [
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
  return (
    <AboutBlock id="resume" title="Waar ik heb gewerkt">
      <ol role="list" className="mt-4 flex flex-col lg:mt-6">
        {jobs.map((job) => (
          <li
            key={job.organization}
            className="border-b border-dashed border-foreground/15 py-6 md:py-8 last:border-b-0 last:pb-0"
          >
            <RevealOnScroll fade className="flex items-start gap-4 md:gap-6">
              <Image
                src={job.logo}
                alt=""
                width={96}
                height={96}
                className="size-10 shrink-0 object-cover md:size-12"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-medium tracking-tight text-balance md:text-2xl">
                  {job.title} @ {job.organization}
                </h3>
                <p className="text-base text-foreground/60">
                  {job.period} · {job.location}
                </p>
                <p className="mt-2 max-w-[64ch] text-base text-pretty text-foreground/60 md:text-lg">
                  {job.description}
                </p>
              </div>
            </RevealOnScroll>
          </li>
        ))}
      </ol>
    </AboutBlock>
  );
}
