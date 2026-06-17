import Link from "next/link";
import { ArrowRightIcon, MailIcon } from "lucide-react";
import { linkHoverLine } from "../lib/linkStyles";

export default function WorkTogetherSection() {
  return (
    <section className="flex flex-col gap-6 py-20">
      <div className="flex flex-col items-start gap-6">
        <h2 className="text-4xl md:text-6xl font-dm-sans font-bold">
          Let&apos;s work together
        </h2>
        <p className="text-base md:text-lg font-dm-sans w-full md:w-1/2">
          I&apos;m always looking for new opportunities to work with brands and
          clients. If you have a project in mind, feel free to contact me.
        </p>
      </div>
      {/* email */}
      <div className="flex flex-row items-center gap-2 justify-start">
        <span className="text-base md:text-lg font-dm-sans">Mail me at</span>
        <Link
          href="mailto:jonah@jkagency.nl"
          className="text-base md:text-lg font-dm-sans hover:opacity-50 transition-opacity duration-300 underline"
        >
          jonah@jkagency.nl
        </Link>
      </div>
      <Link
        href="mailto:jonah@jkagency.nl"
        className="text-base md:text-lg font-dm-sans hover:opacity-50 transition-opacity duration-300 flex flex-row items-center gap-2"
      >
        <span className={linkHoverLine}>Get in touch</span>
        <ArrowRightIcon className="w-4 h-4" />
      </Link>
    </section>
  );
}
