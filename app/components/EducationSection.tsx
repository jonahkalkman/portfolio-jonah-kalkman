import Timeline, { type TimelineItem } from "./Timeline";

const education: TimelineItem[] = [
  {
    period: "sep. 2021 – mei 2022",
    title: "Pre-master Computing Science",
    organization: "Universiteit Utrecht",
    logo: "/images/companies/universiteit-utrecht.png",
    description:
      "Logica voor informatica, functioneel programmeren en talen en compilers.",
  },
  {
    period: "2016 – 2020",
    title: "Bachelor Informatica",
    organization: "Hogeschool Rotterdam",
    logo: "/images/companies/hogeschool-rotterdam.png",
  },
];

export default function EducationSection() {
  return <Timeline id="education" title="Opleiding" items={education} />;
}
