import CurrentLocale from "../components/CurrentLocale";
import NotFoundSection from "../components/NotFoundSection";
import PageShell from "../components/PageShell";
import type { Locale } from "../i18n/config";

const page = (locale: Locale) => (
  <PageShell locale={locale} mainClassName="flex flex-col">
    <NotFoundSection locale={locale} />
  </PageShell>
);

/** Next.js doesn't tell this page its language, so the client picks it. */
export default function NotFound() {
  return <CurrentLocale nl={page("nl")} en={page("en")} />;
}
