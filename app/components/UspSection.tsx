import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

export default function UspSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).usps;

  return (
    <dl className="grid grid-cols-1 gap-x-4 gap-y-8 pb-16 sm:grid-cols-2 lg:grid-cols-4 lg:pb-32">
      {t.map((usp) => (
        <div
          key={usp.title}
          className="flex flex-col gap-2 border-t border-foreground/15 pt-4"
        >
          <dt className="text-base font-medium">{usp.title}</dt>
          <dd className="max-w-[36ch] text-base text-pretty text-foreground/60 md:text-sm">
            {usp.description}
          </dd>
        </div>
      ))}
    </dl>
  );
}
