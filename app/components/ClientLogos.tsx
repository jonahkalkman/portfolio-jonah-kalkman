import Image from "next/image";
import Link from "next/link";

const logos = [
  {
    src: "/images/tpw-logo.png",
    darkSrc: "/images/tpw-white.png",
    alt: "The Perfect Wedding",
    href: "https://www.theperfectwedding.nl/",
  },
  {
    src: "/images/nnn-logo.png",
    darkSrc: "/images/nnn-white.png",
    alt: "Nom Nom Nom",
    href: "https://www.nomnomnom.nl/",
  },
  {
    src: "/images/cwm-logo.png",
    darkSrc: "/images/cwm-white.png",
    alt: "Café De Wilde Mossel",
    href: "https://www.cafedewildemossel.nl/",
  },
  {
    src: "/images/ncm-logo.png",
    darkSrc: "/images/ncm-white.png",
    alt: "Nationaal Cooperatie Museum",
    href: "https://cooperatie-museum.nl/",
  },
  {
    src: "/images/bar-logo.png",
    darkSrc: "/images/bar-white.png",
    alt: "Bar Alaska",
    href: "https://www.baralaska.nl/",
  },
  {
    src: "/images/eb-logo.png",
    darkSrc: "/images/eb-white.png",
    alt: "Eurobrouwers",
    href: "https://www.eurobrouwers.nl/",
  },
] as const;

export default function ClientLogos() {
  return (
    <div className="py-20">
      <div className="client-logos-marquee relative flex w-full min-h-16 items-center overflow-hidden md:hidden">
        <div className="client-logos-marquee-track">
          {[...logos, ...logos].map((logo, index) => (
            <Link
              className="hover:blur-xs transition-all duration-500 group shrink-0 w-24 flex justify-center"
              href={logo.href}
              key={`${logo.src}-${index}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-hidden={index >= logos.length}
              tabIndex={index >= logos.length ? -1 : undefined}
            >
              <Image
                className="w-full h-16 object-contain group-hover:scale-105 transition-all duration-500 block dark:hidden"
                src={logo.src}
                alt={logo.alt}
                width={100}
                height={100}
              />
              <Image
                className="w-full h-16 object-contain group-hover:scale-105 transition-all duration-500 hidden dark:block"
                src={logo.darkSrc}
                alt={logo.alt}
                width={100}
                height={100}
              />
            </Link>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-linear-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-background to-transparent" />
      </div>

      <div className="hidden md:flex flex-wrap flex-row items-center gap-20 justify-center">
        {logos.map((logo) => (
          <Link
            className="hover:blur-xs transition-all duration-500 group"
            href={logo.href}
            key={logo.src}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="aspect-square object-contain h-20 group-hover:scale-105 transition-all duration-500 block dark:hidden"
              src={logo.src}
              alt={logo.alt}
              width={100}
              height={100}
            />
            <Image
              className="aspect-square object-contain h-20 group-hover:scale-105 transition-all duration-500 hidden dark:block"
              src={logo.darkSrc}
              alt={logo.alt}
              width={100}
              height={100}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
