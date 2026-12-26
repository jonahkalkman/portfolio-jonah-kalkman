import AboutBlock from "./AboutBlock";
import RevealOnScroll from "../motion/RevealOnScroll";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export default function ToolsSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).tools;

  return (
    <AboutBlock
      // Not a fragment, which would slide in as a single word.
      title={[
        `${t.title} `,
        <span key="tools" className="text-foreground/60">
          {t.titleMuted}
        </span>,
      ]}
    >
      <dl className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {t.items.map((tool, i) => (
          <RevealOnScroll
            key={tool.name}
            fade
            delay={(i % 4) * 75}
            className="bg-surface px-4 py-3 lg:px-5 lg:py-4"
          >
            <dt className="text-base md:text-lg font-medium">{tool.name}</dt>
            <dd className="text-base text-foreground/60">{tool.use}</dd>
          </RevealOnScroll>
        ))}
      </dl>
    </AboutBlock>
  );
}
