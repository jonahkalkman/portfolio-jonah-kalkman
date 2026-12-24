import Image from "next/image";
import Button from "./Button";
import RevealOnScroll from "./RevealOnScroll";
import RevealText from "./RevealText";
import { EMAIL } from "../lib/contact";

export default function WorkTogetherSection() {
  return (
    <section className="mt-4 ml-[calc(50%-50vw)] w-screen bg-accent text-white md:mt-16 lg:mt-24">
      <div className="container mx-auto grid grid-cols-1 items-start gap-x-4 gap-y-8 px-4 py-12 md:px-10 md:py-16 lg:grid-cols-12 lg:py-20">
        {/* The top margin lines the photo up with the top of the letters. */}
        <Image
          src="/images/portrait.webp"
          alt="Jonah Kalkman"
          width={1633}
          height={2061}
          sizes="(min-width: 1024px) 17vw, 8rem"
          className="aspect-square h-auto w-32 object-cover object-top lg:col-span-2 lg:mt-[calc(min(5vw,5rem)*0.1)] lg:w-full"
        />
        <div className="flex flex-col items-start gap-6 lg:col-span-10 lg:pl-8">
          <RevealOnScroll as="h2" className="type-display max-w-[8em] text-3xl md:text-6xl lg:text-[min(5vw,5rem)]">
            <RevealText stagger={50}>
              Laten we samen iets bouwen
            </RevealText>
          </RevealOnScroll>
          <RevealOnScroll as="p" className="max-w-[40ch] text-lg md:text-xl tracking-tight text-pretty">
            <RevealText delay={250}>
              Ik ben altijd op zoek naar nieuwe kansen om met merken en klanten te
              werken. Heb je een project in gedachten? Neem gerust contact met me
              op.
            </RevealText>
          </RevealOnScroll>
          <RevealOnScroll fade delay={500}>
            <Button href={`mailto:${EMAIL}`} inverse>
              Plan een gesprek
            </Button>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
