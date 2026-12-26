import ArrowLink from "../ui/ArrowLink";
import Button from "../ui/Button";
import { localePath, type Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export default function NotFoundSection({ locale }: { locale: Locale }) {
  const { hero, notFound: t } = getDictionary(locale);

  return (
    <section className="flex flex-1 flex-col items-start justify-center gap-6 py-16">
      <h1 className="type-display -ml-[0.03em] text-4xl md:text-6xl">
        {t.title}
      </h1>
      <p className="max-w-[44ch] text-lg tracking-tight text-pretty md:text-xl">
        {t.description}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button href={localePath(locale, "/")}>{t.home}</Button>
        <ArrowLink href={localePath(locale, "/work")} className="md:text-lg">
          {hero.work}
        </ArrowLink>
      </div>
    </section>
  );
}
