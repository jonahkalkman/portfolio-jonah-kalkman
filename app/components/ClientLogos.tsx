import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "./RevealOnScroll";

type Logo = {
  src: string;
  alt: string;
  href: string;
};

const logos: readonly Logo[] = [
  {
    src: "/images/tpw-logo.png",
    alt: "The Perfect Wedding",
    href: "https://www.theperfectwedding.nl/",
  },
  {
    src: "/images/nnn-logo.png",
    alt: "Nom Nom Nom",
    href: "https://www.nomnomnom.nl/",
  },
  {
    src: "/images/cwm-logo.png",
    alt: "Café De Wilde Mossel",
    href: "https://www.cafedewildemossel.nl/",
  },
  {
    src: "/images/ncm-logo.png",
    alt: "Nationaal Coöperatie Museum",
    href: "https://cooperatie-museum.nl/",
  },
  {
    src: "/images/bar-logo.png",
    alt: "Bar Alaska",
    href: "https://www.baralaska.nl/",
  },
  {
    src: "/images/eb-logo.png",
    alt: "Eurobrouwers",
    href: "https://www.eurobrouwers.nl/",
  },
  {
    src: "/images/marseille-logo.svg",
    alt: "Café Marseille",
    href: "https://cafemarseille.nl/",
  },
  {
    src: "/images/smaakzin-logo.png",
    alt: "Smaakzin",
    href: "https://smaakzin.nl/",
  },
  {
    src: "/images/orthoclear-logo.svg",
    alt: "Ortho Clear",
    href: "https://nl.ortho-clear.com/",
  },
  {
    src: "/images/planetpod-logo.png",
    alt: "Planetpod",
    href: "https://www.planetpod.energy/",
  },
  {
    src: "/images/framer-commerce-logo.svg",
    alt: "Framer Commerce",
    href: "https://framercommerce.com/",
  },
];

// Four copies: the track scrolls by half its width (two copies), which is
// wider than any screen, so the loop never shows a gap.
const marqueeLogos = [...logos, ...logos, ...logos, ...logos];

export default function ClientLogos() {
  return (
    <section className="mb-16 ml-[calc(50%-50vw)] flex w-screen flex-col gap-6 bg-surface py-10 md:mb-24 md:gap-8 md:py-14 lg:mb-36">
      <RevealOnScroll
        as="p"
        fade
        className="px-4 text-center text-base font-normal text-balance"
      >
        Meer dan 50+ projecten met klanten zoals
      </RevealOnScroll>
      <div className="relative flex items-center overflow-hidden py-2 motion-reduce:overflow-x-auto">
        <div className="client-logos-marquee-track">
          {marqueeLogos.map((logo, index) => {
            // The copies are only there to fill the loop.
            const isCopy = index >= logos.length;

            return (
              <Link
                className="hover:blur-xs transition-all duration-500 group shrink-0 pr-12 md:pr-20 flex justify-center"
                href={logo.href}
                key={`${logo.src}-${index}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden={isCopy}
                tabIndex={isCopy ? -1 : undefined}
              >
                <Image
                  className="w-24 md:w-28 h-10 md:h-12 object-contain grayscale opacity-60 group-hover:scale-105 transition-all duration-500"
                  src={logo.src}
                  alt={isCopy ? "" : logo.alt}
                  width={200}
                  height={100}
                />
              </Link>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-24 bg-linear-to-r from-surface to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-24 bg-linear-to-l from-surface to-transparent" />
      </div>
    </section>
  );
}
