import Link from "next/link";
import ArrowLink from "../ui/ArrowLink";
import RevealOnScroll from "../motion/RevealOnScroll";
import RevealWords from "../motion/RevealWords";
import { localePath, type Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export default function StatementSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).statement;
  const [beforeCompany, afterCompany] = t.employer.split("{company}");

  return (
    <section className="grid grid-cols-1 gap-x-4 gap-y-6 pb-16 lg:grid-cols-12 lg:pb-32">
      <RevealOnScroll
        as="p"
        fade
        className="text-base text-foreground/60 md:text-sm lg:col-span-3 lg:pt-2"
      >
        {t.label}
      </RevealOnScroll>
      <div className="flex flex-col items-start gap-8 lg:col-span-9">
        <RevealWords
          as="p"
          className="text-2xl font-medium tracking-[-0.04em] text-pretty md:text-5xl"
        >
          {t.title}
        </RevealWords>
        <div className="flex max-w-[60ch] flex-col gap-4 text-base text-pretty text-foreground/60 md:text-lg">
          <RevealWords as="p" delay={200} stagger={10}>
            {beforeCompany}
            <Link
              href="https://todaytomorrow.nl"
              className="text-foreground underline decoration-1 underline-offset-4 hover:text-accent"
            >
              {t.company}
            </Link>
            {afterCompany}
          </RevealWords>
          <RevealWords as="p" delay={200} stagger={10}>
            {t.stack}
          </RevealWords>
        </div>
        <RevealOnScroll fade delay={300}>
          <ArrowLink href={localePath(locale, "/about")} className="md:text-lg">
            {t.link}
          </ArrowLink>
        </RevealOnScroll>
      </div>
    </section>
  );
}
