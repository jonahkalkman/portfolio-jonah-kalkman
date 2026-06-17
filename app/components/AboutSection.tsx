import Image from "next/image";
import Link from "next/link";
import SocialLinks from "./SocialLinks";

const skills = [
  {
    title: "Frontend",
    description:
      "React, Next.js, and TypeScript for modern, accessible web applications.",
  },
  {
    title: "Mobile",
    description:
      "React Native for native iOS and Android apps from a shared codebase.",
  },
  {
    title: "Design & UI",
    description:
      "Pixel-perfect interfaces that translate brand identity into responsive experiences.",
  },
  {
    title: "Collaboration",
    description:
      "Working with agencies and brands to ship products from concept to launch.",
  },
];

export default function AboutSection() {
  return (
    <>
      <section className="flex flex-col md:flex-row items-center gap-10 md:py-20 py-0 justify-between">
        <div className="flex flex-col gap-4 w-full md:w-1/2">
          <h2 className="text-4xl font-dm-sans font-bold">About me</h2>
          <div className="flex flex-col gap-3 w-full md:w-[80%]">
            <p className="text-base md:text-lg font-dm-sans">
              I&apos;m a creative developer based in Rotterdam, Netherlands. I
              build digital products that sit at the intersection of design,
              technology, and craft.
            </p>
            <p className="text-base md:text-lg font-dm-sans">
              By day, I&apos;m a Creative Frontend developer at{" "}
              <Link
                href="https://todaytomorrow.nl"
                className="text-foreground hover:opacity-50 transition-opacity duration-300 underline"
              >
                TodayTomorrow
              </Link>
              , a creative digital agency in Rotterdam. By night (and in
              between), I take on freelance projects through JK AGENCY — helping
              brands turn ideas into polished websites and applications.
            </p>
            <p className="text-base md:text-lg font-dm-sans">
              I care about the details: smooth interactions, thoughtful layout,
              and code that&apos;s built to last. Whether it&apos;s a marketing
              site for a local bar or a full platform for a growing brand, I aim
              to deliver work that feels intentional from the first pixel to the
              last line of code.
            </p>
            <p className="text-base md:text-lg font-dm-sans">
              When I&apos;m not building, I&apos;m exploring new frontend tools
              and frameworks to stay sharp and bring fresh ideas to every
              project.
            </p>
          </div>
          <div className="flex flex-row items-center gap-4">
            <h3 className="text-base md:text-xl font-dm-sans">Find me on</h3>
            <SocialLinks />
          </div>
        </div>
        <div className="flex flex-col gap-4 w-full md:w-1/2 items-end justify-center order-first md:order-last">
          <Image
            className="transition-all duration-500 hover:blur-sm aspect-square object-cover"
            src="/images/portrait-2.jpeg"
            alt="Jonah Kalkman"
            width={500}
            height={500}
          />
        </div>
      </section>
    </>
  );
}
