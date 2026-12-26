import Image from "next/image";
import AboutBlock from "./AboutBlock";
import RevealOnScroll from "../motion/RevealOnScroll";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

// Newest first. `key` is the name of the job in the language files.
const jobs = [
  { key: "todaytomorrow", logo: "/images/companies/todaytomorrow.jpg" },
  { key: "jk-agency", logo: "/images/companies/jk-agency.jpg" },
  { key: "b-made", logo: "/images/companies/b-made.jpg" },
  { key: "keylane", logo: "/images/companies/keylane.png" },
  { key: "dept", logo: "/images/companies/dept.jpg" },
] as const;

export default function ResumeTimeline({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).resume;

  return (
    <AboutBlock title={t.title}>
      <ol role="list" className="mt-4 flex flex-col lg:mt-6">
        {jobs.map(({ key, logo }) => {
          const job = t.jobs[key];

          return (
            <li
              key={key}
              className="border-b border-dashed border-foreground/15 py-6 md:py-8 last:border-b-0 last:pb-0"
            >
              <RevealOnScroll fade className="flex items-start gap-4 md:gap-6">
                <Image
                  src={logo}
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
          );
        })}
      </ol>
    </AboutBlock>
  );
}
