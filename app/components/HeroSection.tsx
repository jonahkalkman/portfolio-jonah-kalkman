import Image from "next/image";
import Link from "next/link";
import SocialLinks from "./SocialLinks";

export default function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center md:gap-10 gap-5 py-0 md:py-20 justify-between pb-10">
      <div className="flex flex-col gap-4 w-full md:w-1/2">
        <h2 className="text-2xl md:text-4xl font-dm-sans font-bold">
          I&apos;m a creative developer based in Rotterdam, Netherlands.
        </h2>
        <div className="flex flex-col gap-3 w-full md:w-[80%]">
          <p className="text-base md:text-lg font-dm-sans">
            Creative Frontend developer at{" "}
            <Link
              href="https://todaytomorrow.nl"
              className="text-foreground hover:opacity-50 transition-opacity duration-300 underline"
            >
              TodayTomorrow
            </Link>
            . A creative digital agency based in Rotterdam, Netherlands.
          </p>
          <p className="text-base md:text-lg font-dm-sans">
            As a freelance developer with JK AGENCY, I help brands bring their
            visions to life by crafting innovative solutions that bridge the gap
            between design and functionality.
          </p>
          <p className="text-base md:text-lg font-dm-sans">
            Currently working with React (Next.js) and TypeScript for web
            applications, React Native for native iOS and Android apps.
            Frequently trying out new frontend frameworks to stay up to date
            with the latest techniques.
          </p>
        </div>
        <div className="flex flex-row items-center gap-4">
          <h2 className="text-base md:text-xl font-dm-sans">Find me on</h2>
          <SocialLinks />
        </div>
      </div>
      <div className="flex flex-col gap-4 w-full md:w-1/2 items-end justify-center order-first md:order-last">
        <Image
          className="transition-all duration-500 hover:blur-sm aspect-[4/4.5] object-cover object-top"
          src="/images/portrait.webp"
          alt="Jonah Kalkman"
          width={500}
          height={500}
        />
      </div>
    </section>
  );
}
