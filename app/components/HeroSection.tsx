import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import ArrowLink from "./ArrowLink";
import Button from "./Button";
import ParallaxFrame from "./ParallaxFrame";
import RevealText from "./RevealText";
import SectionLabel from "./SectionLabel";
import { EMAIL, SOCIALS } from "../lib/contact";

const d = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

const techstack = [
  "React",
  "Next.js",
  "TypeScript",
  "React Native",
  "Flutter",
];

export default function HeroSection() {
  return (
    <section className="grid grid-cols-1 gap-x-4 gap-y-8 pb-16 md:gap-y-10 md:pt-8 md:pb-24 lg:grid-cols-12 lg:pt-12 lg:pb-36">
      <div className="flex flex-col justify-center gap-8 md:gap-10 lg:col-span-7">
        <div className="flex flex-col gap-4 md:gap-6">
          {/* The negative margin lines the letters up with the grid. */}
          <h2 className="type-display -ml-[0.03em] text-4xl md:text-6xl lg:text-[min(5vw,5rem,10svh)]">
            <RevealText stagger={50}>
              Creative developer die design laat werken
            </RevealText>
          </h2>
          <p className="max-w-[min(44ch,85%)] text-lg md:text-xl tracking-tight text-pretty">
            <RevealText delay={250}>
              Ik bouw snelle websites en apps voor merken en bureaus, van het
              eerste idee tot de livegang. Met oog voor design, soepele
              interacties en code die lang meegaat.
            </RevealText>
          </p>
        </div>
        <div
          style={d(500)}
          className="hero-reveal flex flex-wrap items-center gap-x-4 gap-y-4 md:gap-x-6"
        >
          <Button href={`mailto:${EMAIL}`}>Plan een gesprek</Button>
          <ArrowLink href="/work" className="md:text-lg">Bekijk mijn werk</ArrowLink>
        </div>
        <dl
          style={d(650)}
          className="hero-reveal flex flex-col gap-x-10 gap-y-4 text-base md:flex-row"
        >
          <div className="flex shrink-0 flex-col gap-1">
            <dt className="text-foreground/60">Socials</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-3">
                {SOCIALS.map((social) => (
                  <li key={social.href}>
                    <Link
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-1 underline-offset-4 hover:text-accent"
                    >
                      {social.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-foreground/60">Techstack</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-3">
                {techstack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>

      <ParallaxFrame
        whole
        className="max-md:order-first lg:col-span-5 lg:self-start"
      >
        <Link
          href="/about"
          aria-label="Meer over mij"
          className="group relative block"
        >
          {/* Not clipped on purpose: the blur flows out past the photo's edges.
              Darkening is part of the filter, so it gets the same soft edge. */}
          <Image
            data-hero-image
            className="aspect-square h-auto md:aspect-3/4 w-full object-cover object-[58%_50%] transition-[filter] duration-700 ease-in-out will-change-[filter] group-hover:blur-md group-hover:brightness-90 group-focus-visible:blur-md group-focus-visible:brightness-90 lg:aspect-square"
            src="/images/hero-desk.webp"
            alt="Jonah Kalkman aan het werk achter een computer"
            width={1633}
            height={963}
            sizes="(min-width: 1024px) 75vw, 225vw"
            priority
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center text-lg font-medium text-white opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {/* Same look and hover as ArrowLink. */}
            <span className="group/arrow inline-flex items-center gap-1.5 p-3 transition-opacity duration-300 hover:opacity-50">
              Meer over mij
              <ArrowRightIcon className="size-4 shrink-0 transition-transform duration-300 group-hover/arrow:translate-x-1" />
            </span>
          </span>
        </Link>
      </ParallaxFrame>
    </section>
  );
}
