import Image from "next/image";
import ParallaxFrame from "./ParallaxFrame";
import RevealOnScroll from "./RevealOnScroll";
import RevealWords from "./RevealWords";
import SocialLinks from "./SocialLinks";
import Spec from "./Spec";

export default function AboutSection() {
  return (
    <section className="grid grid-cols-1 items-center gap-x-16 gap-y-8 pt-6 pb-12 md:gap-y-10 md:pt-8 md:pb-16 lg:grid-cols-12 lg:gap-x-4 lg:pt-12 lg:pb-24">
      <div className="flex flex-col gap-6 md:gap-8 lg:col-span-7 lg:pr-12">
        <RevealWords
          as="h1"
          className="text-2xl font-medium tracking-[-0.04em] text-balance md:text-4xl"
        >
          Ik help merken om ideeën uit te werken tot verzorgde websites en
          applicaties
        </RevealWords>
        <div className="flex max-w-[56ch] flex-col gap-4 text-base md:text-lg text-pretty text-foreground/60">
          <RevealWords as="p" delay={200} stagger={10}>
            Overdag bouw ik web- en mobiele apps als Creative Frontend Developer
            bij TodayTomorrow. Daarnaast doe ik freelance projecten via JK
            AGENCY.
          </RevealWords>
          <RevealWords as="p" delay={200} stagger={10}>
            Ik let op de details: soepele interacties, een doordachte layout en
            code die lang meegaat. Van een marketingsite voor een lokale bar tot
            een compleet platform voor een groeiend merk: alles moet kloppen,
            van de eerste pixel tot de laatste regel code.
          </RevealWords>
        </div>
        <RevealOnScroll fade delay={500}>
          <dl className="flex gap-x-10 text-base">
            <Spec label="Socials">
              <SocialLinks />
            </Spec>
            <Spec label="Gevestigd in">Rotterdam</Spec>
          </dl>
        </RevealOnScroll>
      </div>
      <ParallaxFrame className="aspect-square w-full lg:col-span-5">
        <Image
          className="object-cover object-[50%_35%]"
          src="/images/portrait-2.jpeg"
          alt="Jonah Kalkman"
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          preload
        />
      </ParallaxFrame>
    </section>
  );
}
