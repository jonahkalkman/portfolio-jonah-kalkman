import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";
import RevealText from "./RevealText";

export type TimelineItem = {
  period: string;
  title: string;
  organization: string;
  logo?: string;
  location?: string;
  description?: string;
};

/** A titled list of jobs or studies, newest first. */
export default function Timeline({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: TimelineItem[];
}) {
  return (
    <section
      id={id}
      className="border-t border-foreground/15 py-12 md:py-16 lg:py-24"
    >
      <RevealOnScroll
        as="h2"
        className="text-2xl font-medium tracking-[-0.04em] md:text-4xl"
      >
        <RevealText stagger={50}>{title}</RevealText>
      </RevealOnScroll>
      <ol role="list" className="mt-4 flex flex-col lg:mt-6">
        {items.map((item) => (
          <li
            key={`${item.organization}-${item.title}`}
            className="border-b border-dashed border-foreground/15 py-6 md:py-8 last:border-b-0 last:pb-0"
          >
            <RevealOnScroll fade className="flex items-start gap-4 md:gap-6">
              {item.logo ? (
                <Image
                  src={item.logo}
                  alt=""
                  width={96}
                  height={96}
                  className="size-10 shrink-0 object-cover md:size-12"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center bg-foreground/5 text-lg font-medium md:size-12"
                >
                  {item.organization.charAt(0)}
                </span>
              )}
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-medium tracking-tight text-balance md:text-2xl">
                  {item.title} @ {item.organization}
                </h3>
                <p className="text-base text-foreground/60">
                  {item.period}
                  {item.location ? ` · ${item.location}` : null}
                </p>
                {item.description && (
                  <p className="mt-2 max-w-[64ch] text-base md:text-lg text-pretty text-foreground/60">
                    {item.description}
                  </p>
                )}
              </div>
            </RevealOnScroll>
          </li>
        ))}
      </ol>
    </section>
  );
}
