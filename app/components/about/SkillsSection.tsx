import {
  CodeIcon,
  HandshakeIcon,
  PenToolIcon,
  SmartphoneIcon,
} from "lucide-react";
import AboutBlock from "./AboutBlock";
import RevealOnScroll from "../motion/RevealOnScroll";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

// `key` is the name of the skill in the language files.
const skills = [
  { key: "frontend", icon: CodeIcon },
  { key: "mobile", icon: SmartphoneIcon },
  { key: "design", icon: PenToolIcon },
  { key: "collaboration", icon: HandshakeIcon },
] as const;

export default function SkillsSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).skills;

  return (
    <AboutBlock title={t.title}>
      <dl className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
        {skills.map(({ key, icon: Icon }, i) => (
          <RevealOnScroll
            key={key}
            fade
            delay={(i % 2) * 100}
            className="flex flex-col gap-3 bg-surface p-6 lg:p-8 lg:pb-12"
          >
            <dt className="flex items-center gap-3 text-lg md:text-2xl font-medium tracking-tight">
              <Icon aria-hidden="true" className="size-6 shrink-0 text-accent" />
              {t.items[key].title}
            </dt>
            <dd className="max-w-[48ch] text-base md:text-lg text-pretty text-foreground/60">
              {t.items[key].description}
            </dd>
          </RevealOnScroll>
        ))}
      </dl>
    </AboutBlock>
  );
}
