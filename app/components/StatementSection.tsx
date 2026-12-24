import Link from "next/link";
import ArrowLink from "./ArrowLink";
import RevealOnScroll from "./RevealOnScroll";
import RevealText from "./RevealText";
import SectionLabel from "./SectionLabel";

export default function StatementSection() {
  return (
    <section className="grid grid-cols-1 gap-x-4 gap-y-6 pb-16 lg:grid-cols-12 lg:pb-32">
      <RevealOnScroll fade className="lg:col-span-3 lg:pt-2">
        <SectionLabel>Over mij</SectionLabel>
      </RevealOnScroll>
      <div className="flex flex-col items-start gap-8 lg:col-span-9">
        <RevealOnScroll as="p" className="text-2xl font-medium tracking-[-0.04em] text-pretty md:text-5xl">
          <RevealText>
            Als freelance developer help ik merken hun visie tot
            leven te brengen met innovatieve oplossingen die ontwerp en
            functionaliteit samenbrengen.
          </RevealText>
        </RevealOnScroll>
        <div className="flex max-w-[60ch] flex-col gap-4 text-base md:text-lg text-pretty text-foreground/60">
          <RevealOnScroll as="p">
            <RevealText delay={200} stagger={10}>
              Ik ben senior developer en werk als creative frontend developer bij{" "}
              <Link
                href="https://todaytomorrow.nl"
                className="text-foreground underline decoration-1 underline-offset-4 hover:text-accent"
              >
                TodayTomorrow
              </Link>
              , een creatief digitaal bureau in Rotterdam.
            </RevealText>
          </RevealOnScroll>
          <RevealOnScroll as="p">
            <RevealText delay={200} stagger={10}>
              Ik werk momenteel met React (Next.js) en TypeScript voor
              webapplicaties en React Native voor native iOS- en Android-apps. Ik
              experimenteer regelmatig met nieuwe frontend frameworks om op de
              hoogte te blijven van de nieuwste technieken.
            </RevealText>
          </RevealOnScroll>
        </div>
        <RevealOnScroll fade delay={300}>
          <ArrowLink href="/about" className="md:text-lg">
            Meer over mij
          </ArrowLink>
        </RevealOnScroll>
      </div>
    </section>
  );
}
