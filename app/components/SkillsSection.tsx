import {
  CodeIcon,
  HandshakeIcon,
  PenToolIcon,
  SmartphoneIcon,
} from "lucide-react";
import AboutBlock from "./AboutBlock";
import RevealOnScroll from "./RevealOnScroll";

const skills = [
  {
    title: "Frontend",
    icon: CodeIcon,
    description:
      "React, Next.js en TypeScript voor moderne, toegankelijke webapplicaties.",
  },
  {
    title: "Mobiel",
    icon: SmartphoneIcon,
    description:
      "React Native voor native iOS- en Android-apps vanuit één codebase.",
  },
  {
    title: "Design & UI",
    icon: PenToolIcon,
    description:
      "Pixel-perfecte interfaces die een merkidentiteit vertalen naar responsieve ervaringen.",
  },
  {
    title: "Samenwerken",
    icon: HandshakeIcon,
    description:
      "Samen met bureaus en merken producten bouwen, van concept tot lancering.",
  },
];

export default function SkillsSection() {
  return (
    <AboutBlock title="Wat ik meebreng">
      <dl className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
        {skills.map(({ title, icon: Icon, description }, i) => (
          <RevealOnScroll
            key={title}
            fade
            delay={(i % 2) * 100}
            className="flex flex-col gap-3 bg-foreground/4 p-6 lg:p-8 lg:pb-12"
          >
            <dt className="flex items-center gap-3 text-lg md:text-2xl font-medium tracking-tight">
              <Icon aria-hidden="true" className="size-6 shrink-0 text-accent" />
              {title}
            </dt>
            <dd className="max-w-[48ch] text-base md:text-lg text-pretty text-foreground/60">
              {description}
            </dd>
          </RevealOnScroll>
        ))}
      </dl>
    </AboutBlock>
  );
}
