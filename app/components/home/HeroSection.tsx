import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import ArrowLink from "../ui/ArrowLink";
import ContactButton from "../ui/ContactButton";
import ParallaxFrame from "../motion/ParallaxFrame";
import RevealText from "../motion/RevealText";
import { heroImage, heroImageCrop } from "../../lib/heroImage";
import { revealDelay } from "../../lib/revealDelay";
import { localePath, type Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export default function HeroSection({ locale }: { locale: Locale }) {
  const { hero: t, menu } = getDictionary(locale);

  return (
    <section className="grid grid-cols-1 gap-x-4 gap-y-8 pb-16 md:gap-y-10 md:pt-8 md:pb-24 lg:grid-cols-12 lg:pt-12 lg:pb-36">
      <div className="flex flex-col justify-center gap-8 md:gap-10 lg:col-span-7">
        <div className="flex flex-col gap-4 md:gap-6">
          {/* The negative margin lines the letters up with the grid. */}
          <h1 className="type-display -ml-[0.03em] text-4xl md:text-6xl lg:text-[min(5vw,5rem,10svh)]">
            <RevealText stagger={50}>{t.title}</RevealText>
          </h1>
          <p className="max-w-[min(44ch,85%)] text-lg md:text-xl tracking-tight text-pretty">
            <RevealText delay={250}>{t.description}</RevealText>
          </p>
        </div>
        <div
          style={revealDelay(500)}
          className="hero-reveal flex flex-wrap items-center gap-x-4 gap-y-4 md:gap-x-6"
        >
          <ContactButton label={menu.contact} />
          <ArrowLink href={localePath(locale, "/work")} className="md:text-lg">
            {t.work}
          </ArrowLink>
        </div>
      </div>

      <ParallaxFrame
        whole
        className="max-md:order-first lg:col-span-5 lg:self-start"
      >
        <Link
          href={localePath(locale, "/about")}
          aria-label={t.about}
          className="group relative block"
        >
          {/* Not clipped on purpose: the blur flows out past the photo's edges.
              Darkening is part of the filter, so it gets the same soft edge. */}
          <Image
            data-hero-image
            {...heroImage}
            className={`${heroImageCrop} transition-[filter] duration-700 ease-in-out will-change-[filter] group-hover:blur-md group-hover:brightness-90 group-focus-visible:blur-md group-focus-visible:brightness-90`}
            alt={t.imageAlt}
            preload
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center text-lg font-medium text-white opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {/* Same look and hover as ArrowLink. */}
            <span className="group/arrow inline-flex items-center gap-1.5 p-3 transition-opacity duration-300 hover:opacity-50">
              {t.about}
              <ArrowRightIcon className="size-4 shrink-0 transition-transform duration-300 group-hover/arrow:translate-x-1" />
            </span>
          </span>
        </Link>
      </ParallaxFrame>
    </section>
  );
}
