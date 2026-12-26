import Link from "next/link";
import ArrowLink from "./ArrowLink";
import RevealOnScroll from "./RevealOnScroll";
import RevealWords from "./RevealWords";

export default function StatementSection() {
  return (
    <section className="grid grid-cols-1 gap-x-4 gap-y-6 pb-16 lg:grid-cols-12 lg:pb-32">
      <RevealOnScroll
        as="p"
        fade
        className="text-base text-foreground/60 md:text-sm lg:col-span-3 lg:pt-2"
      >
        Over mij
      </RevealOnScroll>
      <div className="flex flex-col items-start gap-8 lg:col-span-9">
        <RevealWords
          as="p"
          className="text-2xl font-medium tracking-[-0.04em] text-pretty md:text-5xl"
        >
          Als freelance developer help ik merken hun visie tot leven te brengen
          met innovatieve oplossingen die ontwerp en functionaliteit
          samenbrengen.
        </RevealWords>
        <div className="flex max-w-[60ch] flex-col gap-4 text-base text-pretty text-foreground/60 md:text-lg">
          <RevealWords as="p" delay={200} stagger={10}>
            Ik ben senior developer en werk als creative frontend developer bij{" "}
            <Link
              href="https://todaytomorrow.nl"
              className="text-foreground underline decoration-1 underline-offset-4 hover:text-accent"
            >
              TodayTomorrow
            </Link>
            , een creatief digitaal bureau in Rotterdam.
          </RevealWords>
          <RevealWords as="p" delay={200} stagger={10}>
            Ik werk momenteel met React (Next.js) en TypeScript voor
            webapplicaties en React Native voor native iOS- en Android-apps. Ik
            experimenteer regelmatig met nieuwe frontend frameworks om op de
            hoogte te blijven van de nieuwste technieken.
          </RevealWords>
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
