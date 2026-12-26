import Image from "next/image";
import ParallaxFrame from "../motion/ParallaxFrame";
import RevealOnScroll from "../motion/RevealOnScroll";
import RevealWords from "../motion/RevealWords";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export default function ServicesSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).services;

  return (
    <section id="services" className="py-16 lg:py-32">
      <div className="grid grid-cols-1 gap-x-4 gap-y-6 lg:grid-cols-12">
        <RevealWords
          as="h2"
          stagger={50}
          className="type-display text-3xl md:text-7xl lg:col-span-9 xl:text-8xl"
        >
          {t.title}
        </RevealWords>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-x-4 gap-y-8 md:mt-10 md:gap-y-10 lg:mt-20 lg:grid-cols-12">
        <ParallaxFrame className="aspect-3/2 w-full lg:col-span-7 lg:self-stretch">
          <Image
            src="/images/services-desk.webp"
            alt={t.imageAlt}
            fill
            sizes="(min-width: 1024px) 75vw, 125vw"
            className="object-cover"
          />
        </ParallaxFrame>
        <div className="flex flex-col justify-center lg:col-span-5 lg:pl-6">
          {t.items.map((service) => (
            <article
              key={service.title}
              className="flex flex-col gap-3 border-t border-foreground/15 py-6 md:py-8 first:border-t-0 first:pt-0 last:pb-0"
            >
              <RevealWords
                as="h3"
                stagger={50}
                className="text-2xl font-medium tracking-[-0.04em] md:text-5xl lg:text-4xl xl:text-5xl"
              >
                {service.title}
              </RevealWords>
              <RevealOnScroll
                as="p"
                fade
                delay={150}
                className="max-w-[48ch] text-base text-pretty text-foreground/60"
              >
                {service.description}
              </RevealOnScroll>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
